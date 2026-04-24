import { Injectable } from '@angular/core';
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  doc
} from 'firebase/firestore';
import { db } from '../core/firebase.config';
import { CategoryBudget } from './budgetModel';

@Injectable({ providedIn: 'root' })
export class CategoryBudgetService {

  private budgetsRef(uid: string) {
    return collection(db, 'users', uid, 'budgets');
  }

  async getBudgetsForMonth(
    uid: string,
    month: number,
    year: number
  ): Promise<CategoryBudget[]> {
    const q = query(
      this.budgetsRef(uid),
      where('month', '==', month),
      where('year', '==', year)
    );

    const snap = await getDocs(q);
    return snap.docs.map(d => ({
      id: d.id,
      ...(d.data() as CategoryBudget)
    }));
  }

  async setBudget(
    uid: string,
    budget: CategoryBudget
  ): Promise<void> {
    await addDoc(this.budgetsRef(uid), budget);
  }

  updateBudget(
    uid: string,
    id: string,
    limit: number
  ): Promise<void> {
    return updateDoc(
      doc(db, 'users', uid, 'budgets', id),
      { limit }
    );
  }
}