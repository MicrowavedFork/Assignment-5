import { Component, effect } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { CategoryService } from './categoryService';
import { Category } from './categoryModel';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  standalone: true,
  selector: 'app-category-list',
  imports: [
  CommonModule,
  MatListModule,
  MatIconModule,
  MatButtonModule,
  MatCardModule,
  RouterModule,
],
  template: `

<div class="page">
  <div class="header">
    <h2 class="page-title">
      <mat-icon>list</mat-icon>
      Categories
    </h2>

    <button
      mat-stroked-button
      color="primary"
      type="button"
      (click)="addCategory()">
      <mat-icon>add</mat-icon>
      Add Category
    </button>
  </div>


<mat-card>
  <mat-list>
    <mat-list-item *ngFor="let c of categories" (click)="editCategory(c.id!)" class="clickable">

      <!-- Single primary row -->
      <div matLine class="cat-row">
        <mat-icon class="cat-icon">
          {{ c.icon }}
        </mat-icon>

        <span class="cat-name">
          {{ c.name }}
        </span>
      </div>

      <!-- Secondary row -->
      <div matLine>
        <span
          class="cat-type"
          [class.expense]="c.type === 'expense'"
          [class.income]="c.type === 'income'">
          {{ c.type }}
        </span>
      </div>

    </mat-list-item>
  </mat-list>
</mat-card>
</div>

`,

styles: `
/* Primary row (icon + name) */
/* Row alignment */
.cat-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 2px;
}

/* Icon */
.cat-icon {
  font-size: 20px;
  color: #666;
}

/* Name */
.cat-name {
  font-weight: 500;
  font-size: 1rem;
}

/* Secondary line */
.cat-sub {
  margin-left: 32px; /* aligns under text */
  margin-top: 4px;
}

/* Badge */
.cat-type {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.65rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-weight: 600;
  background-color: #e0e0e0;
  color: #444;
}

.cat-type.expense {
  background-color: #fdecea;
  color: #c62828;
}

.cat-type.income {
  background-color: #e8f5e9;
  color: #2e7d32;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px; /* space before the card */
}

.page-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-weight: 600;
}

.clickable {
  cursor: pointer;
}


`,
})
export class CategoryList {
  categories: Category[] = [];

  constructor(
    private auth: AuthService,
    private categoryService: CategoryService,
    private router: Router
  ) {
    effect(() => {
      const user = this.auth.user();
      if (user) {
        this.getCategories(user.uid);
      }
    });
  }

  async getCategories(uid: string) {
    this.categories = await this.categoryService.loadCategories(uid);
  }

  addCategory() {
    this.router.navigateByUrl('/categories/new');
  }

  editCategory(id: string) {
    this.router.navigateByUrl(`/categories/${id}/edit`);
  }
}
``