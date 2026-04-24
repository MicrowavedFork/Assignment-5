export interface BudgetAlert {
  categoryId: string;
  categoryName: string;
  budgetLimit: number;
  spent: number;
  percentageUsed: number;
  status: 'ok' | 'warning' | 'exceeded';
}