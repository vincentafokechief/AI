import { Module } from '@nestjs/common';
import { ReportsController } from './reports.controller';
import { ReportsService } from './reports.service';
import { FinanceModule } from '../finance/finance.module';
import { TaxModule } from '../tax/tax.module';
import { ProfileModule } from '../profile/profile.module';

@Module({
  imports: [FinanceModule, TaxModule, ProfileModule],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
