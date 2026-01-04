import { Controller, Get } from '@nestjs/common';
import { TaxEngineService } from './tax-engine.service';
import { ProfileService } from '../profile/profile.service';
import { FinanceService } from '../finance/finance.service';

@Controller('tax')
export class TaxController {
  constructor(
    private readonly taxEngine: TaxEngineService,
    private readonly profileService: ProfileService,
    private readonly financeService: FinanceService,
  ) {}

  @Get('estimate')
  estimate() {
    const userId = 'demo-user';
    const profile =
      this.profileService.getProfile(userId) ?? this.profileService.seedProfile();
    const incomes = this.financeService.getIncome(userId);
    const expenses = this.financeService.getExpenses(userId);
    return this.taxEngine.compute({ profile, incomes, expenses });
  }
}
