import { Body, Controller, Get, Post } from '@nestjs/common';
import { FinanceService } from './finance.service';
import { IncomeDto } from './dto/income.dto';
import { ExpenseDto } from './dto/expense.dto';

@Controller()
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Post('income')
  addIncome(@Body() payload: IncomeDto) {
    const userId = 'demo-user';
    return this.financeService.addIncome(userId, payload);
  }

  @Post('expense')
  addExpense(@Body() payload: ExpenseDto) {
    const userId = 'demo-user';
    return this.financeService.addExpense(userId, payload);
  }

  @Get('finance/monthly-summary')
  monthlySummary() {
    const userId = 'demo-user';
    return this.financeService.getMonthlySummary(userId);
  }
}
