import { Component, effect } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { TransactionService } from './transactionService';
import { Transaction } from './transactionModel';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  standalone: true,
  selector: 'app-transaction-list',
  imports: [
  CommonModule,
  MatListModule,
  MatButtonModule,
  MatCardModule,
  MatIconModule,
  RouterModule,
],
template: `
<div class="page">
  <div class="header-row">
    <h2>Transactions</h2>
    <button
      mat-raised-button
      color="primary"
      routerLink="/transactions/new">
      Add Transaction
    </button>
  </div>

<mat-card>
  <mat-list>
    <mat-list-item *ngFor="let t of transactions" (click)="t.id && editTransaction(t.id)" class="clickable">

      <!-- Primary line -->
      <div matLine class="tx-row">
        <mat-icon class="tx-icon">
          {{ t.amount >= 0 ? 'call_received' : 'call_made' }}
        </mat-icon>

        <span class="tx-amount">
          {{ t.amount | currency }}
        </span>
      </div>

      <!-- Secondary line -->
      <div matLine class="tx-sub">
        {{ t.date | date }}
      </div>

    </mat-list-item>
  </mat-list>
</mat-card>
</div>

`,
  styles: `
  
.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.tx-left {
  display: flex;
  flex-direction: column;
}

.tx-amount {
  font-weight: 600;
}

.tx-meta {
  font-size: 0.85em;
  color: #777;
}

mat-list-item {
  border-bottom: 1px solid rgba(0,0,0,0.06);
}
:host ::ng-deep .mat-mdc-list-item {
  padding-top: 8px !important;
  padding-bottom: 8px !important;
  min-height: auto !important;
}

:host ::ng-deep .mdc-list-item__content {
  align-items: flex-start;
}

.clickable {
  cursor: pointer;
}


  `,
})
export class TransactionList {
  transactions: Transaction[] = [];

  constructor(
    private auth: AuthService,
    private transactionService: TransactionService,
    private router: Router
  ) {
    effect(() => {
      const user = this.auth.user();
      if (user) {
        this.getTransactions(user.uid);
      }
    });
  }

  async getTransactions(uid: string) {
    this.transactions = await this.transactionService.loadTransactions(uid);
  }

  addTransaction() {
    this.router.navigateByUrl('/transactions/new');
  }

  editTransaction(transactionId: string) {
    this.router.navigateByUrl(`/transactions/${transactionId}/edit`);
  }

  async deleteTransaction(transactionId: string) {
    const user = this.auth.user();
    if (!user) return;

    await this.transactionService.deleteTransaction(user.uid, transactionId);
    await this.getTransactions(user.uid);
  }
}
