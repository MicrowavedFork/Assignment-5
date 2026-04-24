import { Component, effect } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { TransactionService } from '../transactions/transactionService';
import { TransactionFilterService } from './filterService';
import { Transaction } from '../transactions/transactionModel';
import { TransactionFilter } from './transactionFilterMod';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOption, MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Category } from '../categories/categoryModel';
import { CategoryService } from '../categories/categoryService';

@Component({
  standalone: true,
  selector: 'app-transaction-search',
  imports: [
    MatCardModule,
    MatIconModule,
    MatFormFieldModule,
    MatOption,
    MatSelectModule,
    FormsModule,
    CommonModule,
  ],
  template: `
  <div class="page">
  <mat-card>
    <mat-card-title>Filter Transactions</mat-card-title>

    <mat-card-content>
      <mat-form-field>
        <mat-label>Search</mat-label>
        <input matInput [(ngModel)]="filters.query" />
      </mat-form-field>

      <mat-form-field>
        <mat-label>Category</mat-label>
        <mat-select [(ngModel)]="filters.categoryId">
          <mat-option value="">All</mat-option>
          <mat-option *ngFor="let c of categories" [value]="c.id">
            {{ c.name }}
          </mat-option>
        </mat-select>
      </mat-form-field>
    </mat-card-content>

    <mat-card-actions>
      <button mat-raised-button color="primary" (click)="apply()">
        Apply
      </button>
      <button mat-button (click)="clearFilters()">Reset</button>
    </mat-card-actions>
  </mat-card>
</div>
  `,
styles: `
mat-form-field {
  width: 100%;
  margin-bottom: 16px;
}`
})
export class TransactionSearchComponent {

  allTransactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  categories: Category[] =  [];
  filters: TransactionFilter = {};

  constructor(
    private auth: AuthService,
    private transactionService: TransactionService,
    private filterService: TransactionFilterService
  ) {
    effect(() => {
      const user = this.auth.user();
      if (user) {
        this.load(user.uid);
      }
    });
  }

  async load(uid: string) {
    this.allTransactions = await this.transactionService.loadTransactions(uid);
    this.apply();
  }

  apply() {
    this.filteredTransactions = this.filterService.applyFilters(
      this.allTransactions,
      this.filters
    );
  }

  clearFilters() {
    this.filters = {};
    this.filteredTransactions = this.allTransactions;
  }
}