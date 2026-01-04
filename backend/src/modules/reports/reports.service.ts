import { Injectable } from '@nestjs/common';
import { FinanceService } from '../finance/finance.service';
import { TaxEngineService } from '../tax/tax-engine.service';
import { ProfileService } from '../profile/profile.service';

@Injectable()
export class ReportsService {
  constructor(
    private readonly financeService: FinanceService,
    private readonly taxEngine: TaxEngineService,
    private readonly profileService: ProfileService,
  ) {}

  generateTaxSummary(userId: string) {
    const profile =
      this.profileService.getProfile(userId) ?? this.profileService.seedProfile();
    const incomes = this.financeService.getIncome(userId);
    const expenses = this.financeService.getExpenses(userId);
    const estimate = this.taxEngine.compute({ profile, incomes, expenses });

    const pdfStub = [
      'ComplyNG Tax Summary',
      `User: ${userId}`,
      `Estimated Total: ₦${estimate.total.toFixed(2)}`,
      `Compliance: ${estimate.complianceStatus}`,
      `Deadline: ${estimate.nextDeadline}`,
    ].join('\n');

    return {
      estimate,
      pdf: Buffer.from(pdfStub).toString('base64'),
    };
  }
}
