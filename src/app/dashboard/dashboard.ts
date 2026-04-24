import { Component, effect, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../auth/auth.service';
import { TransactionService } from '../transactions/transactionService';
import { AnalyticsService } from './analyticsService';
import {BaseChartDirective} from 'ng2-charts'
import { Transaction } from '../transactions/transactionModel';
import { MatIconModule } from '@angular/material/icon';
import { Chart, ChartType, ChartData } from 'chart.js';
import { ViewChild } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    BaseChartDirective,
  ],
  template: `
<div class="dashboard-container">

  <div class="summary-grid">
    <mat-card class="summary income">
      <mat-card-title>Income
        <mat-icon>trending_up</mat-icon>
        </mat-card-title>
      <div class="value">{{ monthlySummary?.totalIncome | currency }}</div>
    </mat-card>

    <mat-card class="summary expenses">
      <mat-card-title>Expenses
        <mat-icon>trending_down</mat-icon>
      </mat-card-title>
      <div class="value">{{ monthlySummary?.totalExpense | currency }}</div>
    </mat-card>

    <mat-card class="summary remaining">
      <mat-card-title>Remaining
        <mat-icon>account_balance_wallet</mat-icon>
      </mat-card-title>
      <div class="value">{{ remaining | currency }}</div>
    </mat-card>
  </div>

  
<div class="chart-section">
  <mat-card>
    <mat-card-title class="center-text">
      Income vs Expenses
    </mat-card-title>

    <canvas
      baseChart
      [data]="incomeExpenseData"
      [type]="chartType">
    </canvas>
  </mat-card>
</div>

</div>

  `,
  styles: `
    .dashboard-container {
  max-width: 1100px;
  margin: 32px auto;
  padding: 0 24px;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

.summary {
  text-align: center;
  padding: 20px;
  border-top: 5px solid transparent;
}

.summary mat-card-title {
  font-size: 1.1rem;
  font-weight: 500;
}

.summary .value {
  font-size: 2rem;
  font-weight: 700;
  margin-top: 8px;
}

/* Subtle semantic color cues */
.summary.income {
  border-top-color: #2e7d32;
}

.summary.expenses {
  border-top-color: #c62828;
}

.summary.remaining {
  border-top-color: #1565c0;
}
mat-card-title mat-icon {
  vertical-align: middle;
  margin-right: 6px;
}

.chart-section {
  max-width: 500px;
  margin: 0 auto 32px;
}

canvas {
  max-height: 300px;
}


  `
})
export class DashboardComponent {

  @ViewChild(BaseChartDirective)
  chart?: BaseChartDirective;

  chartType: ChartType = 'doughnut';

  incomeExpenseData: ChartData<'doughnut'> = {
    labels: ['Income', 'Expenses'],
    datasets: [
      {
        data: [0,0],
        backgroundColor: ['#2e7d32', '#c62828']
      }
    ]
  };

  transactions: Transaction[] = [];
  monthlySummary: { totalIncome: number; totalExpense: number } | null = null;
  remaining = 0;

  constructor(
    private auth: AuthService,
    private transactionsService: TransactionService,
    private analytics: AnalyticsService
  ) {
    effect(() => {
      const user = this.auth.user();
      if (user) {
        this.loadData(user.uid);
      }
    });
  }

  async loadData(uid: string) {
    this.transactions = await this.transactionsService.loadTransactions(uid);

    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();

    this.monthlySummary = this.analytics.getMonthlySummary(
      this.transactions,
      month,
      year
    );

    this.remaining =
      this.monthlySummary.totalIncome -
      this.monthlySummary.totalExpense;

  
this.incomeExpenseData = {
  labels: ['Income', 'Expenses'],
  datasets: [
    {
      data: [
        this.monthlySummary.totalIncome,
        this.monthlySummary.totalExpense
      ],
      backgroundColor: ['#2e7d32', '#c62828']
    }
  ]
};

    this.chart?.update(); 
  }
}