import { Component, effect } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { TransactionService } from '../transactions/transactionService';
import { CategoryService } from '../categories/categoryService';
import { CategoryBudgetService } from './budgetService';
import { BudgetAnalyticsService } from './BAService';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import {MatChipsModule} from '@angular/material/chips';

@Component({
  standalone: true,
  selector: 'app-budget',
imports: [
  CommonModule,
  MatListModule,
  MatChipsModule
],
  template: `
  <mat-list>
  <mat-list-item *ngFor="let alert of alerts">
    <div mat-line>{{ alert.categoryName }}</div>
    <div mat-line>
      {{ alert.spent | currency }} /
      {{ alert.budgetLimit | currency }}
    </div>

    <mat-chip
      [color]="alert.status === 'exceeded' ? 'warn' : 'primary'">
      {{ alert.status }}
    </mat-chip>
  </mat-list-item>
</mat-list>

  `,
  styles: `
  
mat-list-item {
  justify-content: space-between;
  align-items: center;
}

mat-chip {
  text-transform: uppercase;
  font-size: 11px;
  font-weight: 500;
}

  `,
})
export class BudgetComponent {

  alerts: any[] = [];

  constructor(
    private auth: AuthService,
    private transactionService: TransactionService,
    private categoriesService: CategoryService,
    private budgetService: CategoryBudgetService,
    private analytics: BudgetAnalyticsService
  ) {
    effect(() => {
      const user = this.auth.user();
      if (user) {
        this.load(user.uid);
      }
    });
  }

  async load(uid: string) {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();

    const transactions = await this.transactionService.loadTransactions(uid);
    const categories = await this.categoriesService.loadCategories(uid);
    const budgets = await this.budgetService.getBudgetsForMonth(uid, month, year);

    this.alerts = this.analytics.evaluateBudgets(
      budgets,
      transactions,
      categories
    );
  }
}