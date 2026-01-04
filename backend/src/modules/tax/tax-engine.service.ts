import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { readFileSync } from 'fs';
import { join } from 'path';
import { TaxRuleConfig } from '../../common/interfaces/tax-rule.interface';
import { TaxProfile } from '../../common/types/profile.types';
import { ExpenseRecord, IncomeRecord } from '../../common/types/finance.types';

interface TaxComputationInput {
  profile: TaxProfile;
  incomes: IncomeRecord[];
  expenses: ExpenseRecord[];
}

export interface TaxBreakdown {
  taxCode: string;
  amount: number;
  details: Record<string, unknown>;
}

export interface TaxComputationResult {
  total: number;
  breakdown: TaxBreakdown[];
  complianceStatus: 'compliant' | 'action_needed' | 'overdue';
  nextDeadline: string;
}

@Injectable()
export class TaxEngineService {
  constructor(private readonly configService: ConfigService) {}

  private loadRules(): TaxRuleConfig[] {
    const version = this.configService.get<string>('RULES_VERSION') ?? 'v1';
    const rulesDir = join(process.cwd(), 'rules');
    const files = ['personal_income_tax', 'vat', 'development_levy'];
    return files.map((name) => {
      const filePath = join(rulesDir, `${name}.${version}.json`);
      try {
        const raw = readFileSync(filePath, 'utf-8');
        return JSON.parse(raw) as TaxRuleConfig;
      } catch (error) {
        throw new InternalServerErrorException(`Failed to load tax rule ${name}`);
      }
    });
  }

  compute(input: TaxComputationInput): TaxComputationResult {
    const rules = this.loadRules();
    const breakdown: TaxBreakdown[] = [];
    let total = 0;

    for (const rule of rules) {
      const result = this.applyRule(rule, input);
      breakdown.push(result);
      total += result.amount;
    }

    const complianceStatus = total > 0 ? 'action_needed' : 'compliant';
    const nextDeadline = this.deriveNextDeadline();

    return { total, breakdown, complianceStatus, nextDeadline };
  }

  private applyRule(rule: TaxRuleConfig, input: TaxComputationInput): TaxBreakdown {
    if (this.isExempt(rule, input.profile, input.incomes)) {
      return { taxCode: rule.taxCode, amount: 0, details: { exempted: true } };
    }
    const taxableIncome =
      input.incomes.reduce((sum, inc) => sum + inc.amount, 0) -
      input.expenses.reduce((sum, exp) => sum + exp.amount, 0);

    if (rule.bands?.length) {
      let amount = 0;
      let lastCap = 0;
      for (const band of rule.bands) {
        const bandUpper = band.upTo;
        const chargeable = Math.max(Math.min(taxableIncome, bandUpper) - lastCap, 0);
        amount += chargeable * band.rate;
        lastCap = bandUpper;
        if (taxableIncome <= bandUpper) break;
      }
      return {
        taxCode: rule.taxCode,
        amount,
        details: { taxableIncome, bands: rule.bands },
      };
    }

    if (rule.flatRate) {
      const amount = taxableIncome * rule.flatRate;
      return { taxCode: rule.taxCode, amount, details: { taxableIncome, rate: rule.flatRate } };
    }

    if (rule.levyAmount) {
      return { taxCode: rule.taxCode, amount: rule.levyAmount, details: { flat: true } };
    }

    return { taxCode: rule.taxCode, amount: 0, details: { note: 'No calculation path' } };
  }

  private isExempt(rule: TaxRuleConfig, profile: TaxProfile, incomes: IncomeRecord[]): boolean {
    if (!rule.exemptions) return false;
    const annualRevenue = incomes.reduce((sum, inc) => sum + inc.amount, 0);
    if (rule.exemptions.maxRevenue && annualRevenue <= rule.exemptions.maxRevenue) return true;
    if (rule.exemptions.entityType && rule.exemptions.entityType.includes(profile.entityType))
      return true;
    if (
      rule.exemptions.vatRegistered !== undefined &&
      rule.exemptions.vatRegistered === profile.vatRegistered
    )
      return true;
    if (
      rule.exemptions.businessRegistered !== undefined &&
      rule.exemptions.businessRegistered === profile.businessRegistered
    )
      return true;
    return false;
  }

  private deriveNextDeadline(): string {
    const now = new Date();
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 30);
    return nextMonth.toISOString().split('T')[0];
  }
}
