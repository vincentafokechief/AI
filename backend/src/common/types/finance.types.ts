export interface IncomeRecord {
  id: string;
  userId: string;
  amount: number;
  source: string;
  occurredAt: Date;
  createdAt: Date;
}

export interface ExpenseRecord {
  id: string;
  userId: string;
  amount: number;
  category: string;
  note?: string;
  occurredAt: Date;
  createdAt: Date;
}

export interface MonthlySummary {
  month: string;
  totalIncome: number;
  totalExpenses: number;
  netIncome: number;
}
