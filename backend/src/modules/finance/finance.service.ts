import { Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { ExpenseRecord, IncomeRecord, MonthlySummary } from '../../common/types/finance.types';
import { IncomeDto } from './dto/income.dto';
import { ExpenseDto } from './dto/expense.dto';
import { format } from 'date-fns';

@Injectable()
export class FinanceService {
  private incomes = new Map<string, IncomeRecord[]>();
  private expenses = new Map<string, ExpenseRecord[]>();

  addIncome(userId: string, payload: IncomeDto): IncomeRecord {
    const record: IncomeRecord = {
      id: uuid(),
      userId,
      amount: payload.amount,
      source: payload.source,
      occurredAt: new Date(payload.occurredAt),
      createdAt: new Date(),
    };
    const collection = this.incomes.get(userId) ?? [];
    collection.push(record);
    this.incomes.set(userId, collection);
    return record;
  }

  addExpense(userId: string, payload: ExpenseDto): ExpenseRecord {
    const record: ExpenseRecord = {
      id: uuid(),
      userId,
      amount: payload.amount,
      category: payload.category,
      note: payload.note,
      occurredAt: new Date(payload.occurredAt),
      createdAt: new Date(),
    };
    const collection = this.expenses.get(userId) ?? [];
    collection.push(record);
    this.expenses.set(userId, collection);
    return record;
  }

  getIncome(userId: string): IncomeRecord[] {
    return this.incomes.get(userId) ?? [];
  }

  getExpenses(userId: string): ExpenseRecord[] {
    return this.expenses.get(userId) ?? [];
  }

  getMonthlySummary(userId: string): MonthlySummary[] {
    const incomeByMonth = new Map<string, number>();
    const expenseByMonth = new Map<string, number>();
    for (const income of this.getIncome(userId)) {
      const month = format(income.occurredAt, 'yyyy-MM');
      incomeByMonth.set(month, (incomeByMonth.get(month) ?? 0) + income.amount);
    }
    for (const expense of this.getExpenses(userId)) {
      const month = format(expense.occurredAt, 'yyyy-MM');
      expenseByMonth.set(month, (expenseByMonth.get(month) ?? 0) + expense.amount);
    }
    const months = new Set<string>([...incomeByMonth.keys(), ...expenseByMonth.keys()]);
    return [...months].sort().map((month) => {
      const totalIncome = incomeByMonth.get(month) ?? 0;
      const totalExpenses = expenseByMonth.get(month) ?? 0;
      return {
        month,
        totalIncome,
        totalExpenses,
        netIncome: totalIncome - totalExpenses,
      };
    });
  }
}
