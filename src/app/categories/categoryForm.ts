import { Component, effect } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { CategoryService } from './categoryService';
import { Category } from './categoryModel';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatOption, MatSelect, MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDivider } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';


@Component({
  standalone: true,
  selector: 'app-category-form',

  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
    MatDivider,
  ]
,
  template: `
<div class="page">
  <mat-card>
    <mat-card-title>
      {{ isEdit ? 'Edit Category' : 'New Category' }}
    </mat-card-title>

    <mat-divider></mat-divider>

    <mat-card-content>
      <!-- Name -->
      <mat-form-field appearance="outline">
        <mat-label>Name</mat-label>
        <mat-icon matPrefix>label</mat-icon>
        <input matInput [(ngModel)]="category.name" />
      </mat-form-field>

      <!-- Type -->
      <mat-form-field appearance="outline">
        <mat-label>Type</mat-label>
        <mat-icon matPrefix>swap_vert</mat-icon>
        <mat-select [(ngModel)]="category.type">
          <mat-option value="expense">Expense</mat-option>
          <mat-option value="income">Income</mat-option>
        </mat-select>
      </mat-form-field>

      <!-- Icon -->
      <mat-form-field appearance="outline">
        <mat-label>Icon</mat-label>
        <mat-icon matPrefix></mat-icon>
        <input matInput [(ngModel)]="category.icon" />
      </mat-form-field>
    </mat-card-content>

    <mat-divider></mat-divider>

    <mat-card-actions>
      <button
        mat-button
        type="button"
        routerLink="/categories">
        Cancel
      </button>

      <button
        mat-raised-button
        color="primary"
        (click)="save()">
        Save
      </button>
    </mat-card-actions>
  </mat-card>
</div>
  `,
  styles:  `
 mat-card {
  max-width: 420px;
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
export class CategoryFormComponent {

  category: Category = {
    name: '',
    type: 'expense',
    color: '#000000',
    icon: '',
    isDefault: false,
    createdAt: Date.now()
  };

  private categoryId: string | null = null;

  constructor(
    private auth: AuthService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.categoryId = this.route.snapshot.paramMap.get('id');
    
  }
  get isEdit(): boolean {
  return !!this.categoryId;
}

  async save() {
    const user = this.auth.user();
    if (!user) return;

    if (this.categoryId) {
      await this.categoryService.updateCategory(
        user.uid,
        this.categoryId,
        this.category
      );
    } else {
      await this.categoryService.createCategory(
        user.uid,
        this.category
      );
    }

    this.router.navigateByUrl('/categories');
  }
}
``