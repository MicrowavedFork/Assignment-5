import { Injectable } from '@angular/core';
import { Transaction } from '../transactions/transactionModel';
import { TransactionFilter } from './transactionFilterMod';

@Injectable({ providedIn: 'root' })
export class TransactionFilterService {

  applyFilters(
    transactions: Transaction[],
    filters: TransactionFilter
  ): Transaction[] {

    return transactions.filter(t => {

if (filters.startDate) {
  const txDate = new Date(t.date);
  const start = new Date(filters.startDate);
  if (txDate < start) {
    return false;
  }
}

if (filters.endDate) {
  const txDate = new Date(t.date);
  const end = new Date(filters.endDate);
  if (txDate > end) {
    return false;
  }
}

      if (filters.categoryId && t.categoryId !== filters.categoryId) {
        return false;
      }

      if (filters.minAmount && t.amount < filters.minAmount) {
        return false;
      }

      if (filters.maxAmount && t.amount > filters.maxAmount) {
        return false;
      }

      return true;
    });
  }
}