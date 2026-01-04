import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TaxController } from './tax.controller';
import { TaxEngineService } from './tax-engine.service';
import { ProfileModule } from '../profile/profile.module';
import { FinanceModule } from '../finance/finance.module';

@Module({
  imports: [ConfigModule, ProfileModule, FinanceModule],
  controllers: [TaxController],
  providers: [TaxEngineService],
  exports: [TaxEngineService],
})
export class TaxModule {}
