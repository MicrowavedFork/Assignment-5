import { Injectable } from '@angular/core';
import { Transaction } from '../transactions/transactionModel';
import { Category } from '../categories/categoryModel';
import { Spending } from './analyticsModel';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {

getMonthlySummary(
  transactions: Transaction[],
  month: number,
  year: number
) {
  let totalIncome = 0;
  let totalExpense = 0;

  for (const tx of transactions) {
    const date = new Date(tx.date);

    if (date.getMonth() !== month || date.getFullYear() !== year) {
      continue;
    }

    if (tx.type === 'income') {
      totalIncome += Number(tx.amount);
    } else if (tx.type === 'expense') {
      totalExpense += Math.abs(Number(tx.amount));
    }
  }

  return {
    totalIncome,
    totalExpense
  };
}


  getCategorySpending(
    transactions: Transaction[],
    categories: Category[]
  ) {
    const map = new Map<string, Spending>();

    categories.forEach(c => {
      map.set(c.id!, {
        categoryId: c.id!,
        categoryName: c.name,
        color: c.color,
        total: 0
      });
    });

    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        const entry = map.get(t.categoryId!);
        if (entry) {
          entry.total += t.amount;
        }
      });

    return Array.from(map.values()).filter(c => c.total > 0);
  }

  getBudgetComparison(income: number, actualExpense: number) {
    return {
      income,
      actualExpense,
      remaining: income - actualExpense
    };
  }
}
