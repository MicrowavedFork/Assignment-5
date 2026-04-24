export interface MonthlySummary {
  month: number;
  year: number;
  totalIncome: number;
  totalExpense: number;
}

export interface Spending {
  categoryId: string;
  categoryName: string;
  color: string;
  total: number;
}

export interface Budget {
  budgetGoal: number;
  actualExpense: number;
  remaining: number;
}
