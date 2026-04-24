import { Component, effect } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { TransactionService } from './transactionService';
import { Transaction } from './transactionModel';
import { CommonModule} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule} from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { PickCategory } from '../categories/pickCategory';
import { CategoryService } from '../categories/categoryService';
import {Category} from '../categories/categoryModel';
import { MatDivider } from '@angular/material/divider';

@Component({
  standalone: true,
  selector: 'app-transaction-form',
  
imports: [
  CommonModule,
  FormsModule,
  MatCardModule,
  MatFormFieldModule,
  MatInputModule,
  MatSelectModule,
  MatButtonModule,
  MatDivider,
  RouterModule,
],
  template: `
<div class="page">
  <mat-card>
    <mat-card-title>
      {{ isEdit ? 'Edit Transaction' : 'New Transaction' }}
    </mat-card-title>

    <mat-divider></mat-divider>

    <mat-card-content>
      
      <mat-form-field appearance="outline">
        <mat-label>Amount</mat-label>
        <mat-icon matPrefix></mat-icon>
        <input matInput type="number" [(ngModel)]="transaction.amount" />
      </mat-form-field>

      
<mat-form-field appearance="outline">
  <mat-label>Type</mat-label>
  <mat-select
    [(ngModel)]="transaction.type"
    name="type">
    <mat-option value="income">Income</mat-option>
    <mat-option value="expense">Expense</mat-option>
  </mat-select>
</mat-form-field>


      
      <mat-form-field appearance="outline">
        <mat-label>Category</mat-label>
        <mat-select [(ngModel)]="transaction.categoryId" name="categoryId">
          <mat-option *ngFor="let c of categories" [value]="c.id">
            {{ c.name }}
          </mat-option>
        </mat-select>
      </mat-form-field>

      
      <mat-form-field appearance="outline">
        <mat-label>Date</mat-label>
        <mat-icon matPrefix></mat-icon>
        <input matInput type="date" [(ngModel)]="transaction.date" />
      </mat-form-field>

      
      <mat-form-field appearance="outline">
        <mat-label>Notes</mat-label>
        <textarea
          matInput
          rows="3"
          [(ngModel)]="transaction.notes">
        </textarea>
      </mat-form-field>
    </mat-card-content>

    <mat-divider></mat-divider>

    <mat-card-actions>
      <button mat-button routerLink="/transactions">
        Cancel
      </button>

      <button mat-raised-button color="primary" (click)="save()">
        Save
      </button>
    </mat-card-actions>
  </mat-card>
</div>

  `,
  styles: `
mat-card {
  max-width: 500px;
  margin: 32px auto;
  padding-bottom: 8px;
}

mat-card-title {
  font-weight: 600;
  margin-bottom: 8px;
}

mat-card-content {
  display: flex;
  flex-direction: column;
}

mat-form-field {
  width: 100%;
  margin-top: 16px;
}

mat-card-actions {
  display: flex;
  justify-content: space-between;
  padding: 16px;
}

mat-divider {
  margin-top: 16px;
}


  `,
})
export class TransactionForm {
  transaction: Transaction = {
    amount: 0,
    categoryId: '',
    date: new Date().toISOString().substring(0, 10),
    notes: '',
    type: 'expense',
    createdAt: Date.now()
  };

  transactionId: string | null = null;
  categories: Category[] = [];

  constructor(
    private auth: AuthService,
    private transactionService: TransactionService,
    private route: ActivatedRoute,
    private categoryService: CategoryService,
    private router: Router
  ) {
    this.transactionId = this.route.snapshot.paramMap.get('id');

    effect(() => {
      const user = this.auth.user();
      
      this.categoryService
      .loadCategories(user!.uid)
      .then(cats => this.categories = cats);

      if (user && this.transactionId) {
        this.loadTransaction(user.uid, this.transactionId);
      }
    });
  }
  
get isEdit(): boolean {
  return !!this.transactionId;
}


  async loadTransaction(uid: string, id: string) {
    const existing = await this.transactionService.loadTransaction(uid, id);
    if (existing) {
      this.transaction = existing;
    }
  }

async save() {
  const user = this.auth.user();
  if (!user) return;

  // ✅ NORMALIZE DATA BEFORE SAVE
  const tx: Transaction = {
    ...this.transaction,
    amount: Number(this.transaction.amount),
    date: new Date(this.transaction.date).toISOString()
  };

  if (this.transactionId) {
    await this.transactionService.updateTransaction(
      user.uid,
      this.transactionId,
      tx
    );
  } else {
    await this.transactionService.createTransaction(
      user.uid,
      tx
    );
  }

  this.router.navigateByUrl('/transactions');
}

}