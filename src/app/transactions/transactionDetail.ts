import { Component, effect } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

import { AuthService } from '../auth/auth.service';
import { TransactionService } from './transactionService';
import { CategoryService } from '../categories/categoryService';

import { Transaction } from './transactionModel';
import { Category } from '../categories/categoryModel';

@Component({
  standalone: true,
  selector: 'app-transaction-detail',
    imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatListModule,
    MatIconModule
  ],
  template: `
<div class="page">
  <mat-card>
    <mat-card-title>Transaction Details</mat-card-title>

    <mat-card-content>
      <p><strong>Amount:</strong> {{ transaction?.amount | currency }}</p>
      <p><strong>Category:</strong> {{ transaction?.categoryId }}</p>
      <p><strong>Date:</strong> {{ transaction?.date | date }}</p>
      <p *ngIf="transaction?.notes">
        <strong>Notes:</strong> {{ transaction?.notes }}
      </p>
    </mat-card-content>

    <mat-card-actions>
      <button mat-button routerLink="/transactions">
        Back
      </button>
      <button mat-stroked-buttoncolor="primary" (click)="edit()">Edit</button>
    </mat-card-actions>
  </mat-card>
</div>
  `,

  styles: `

mat-card {
  max-width: 600px;
  margin: auto;
}

p {
  margin: 12px 0;
}


  `,

})
export class TransactionDetailComponent {

  transaction: Transaction | null = null;
  category: Category | null = null;

  transactionId: string | null = null;

  constructor(
    private auth: AuthService,
    private transactionsService: TransactionService,
    private categoriesService: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.transactionId = this.route.snapshot.paramMap.get('id');

    effect(() => {
      const user = this.auth.user();
      if (user && this.transactionId) {
        this.load(user.uid, this.transactionId);
      }
    });
  }

  async load(uid: string, id: string) {
    const tx = await this.transactionsService.loadTransaction(uid, id);
    this.transaction = tx;

    if (tx) {
      const categories = await this.categoriesService.loadCategories(uid);
      this.category = categories.find(c => c.id === tx.categoryId) ?? null;
    }
  }

  edit() {
    this.router.navigateByUrl(`/transactions/${this.transactionId}/edit`);
  }

  back() {
    this.router.navigateByUrl('/transactions');
  }
}
