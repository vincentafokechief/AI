import { Controller, Get } from '@nestjs/common';
import { ReportsService } from './reports.service';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('tax-summary')
  taxSummary() {
    const userId = 'demo-user';
    return this.reportsService.generateTaxSummary(userId);
  }
}
