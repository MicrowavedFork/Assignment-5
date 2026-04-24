import { Injectable } from '@angular/core';
import { CategoryBudget } from './budgetModel';
import { Transaction } from '../transactions/transactionModel';
import { Category } from '../categories/categoryModel';
import { BudgetAlert } from './alertModel';


@Injectable({ providedIn: 'root' })
export class BudgetAnalyticsService {

  evaluateBudgets(
    budgets: CategoryBudget[],
    transactions: Transaction[],
    categories: Category[]
  ): BudgetAlert[] {

    return budgets.map(budget => {
      const spent = transactions
        .filter(t =>
          t.categoryId === budget.categoryId &&
          t.type === 'expense'
        )
        .reduce((sum, t) => sum + t.amount, 0);

      const percentage = spent / budget.limit;
      let status: 'ok' | 'warning' | 'exceeded' = 'ok';

      if (percentage >= 1) status = 'exceeded';
      else if (percentage >= 0.8) status = 'warning';

      const category = categories.find(c => c.id === budget.categoryId);

      return {
        categoryId: budget.categoryId,
        categoryName: category?.name ?? 'Unknown',
        budgetLimit: budget.limit,
        spent,
        percentageUsed: Math.round(percentage * 100),
        status
      };
    });
  }
}