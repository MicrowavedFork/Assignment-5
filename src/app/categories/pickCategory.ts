import { Component, effect, Input, Output, EventEmitter } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { CategoryService } from './categoryService';
import { Category } from './categoryModel';

@Component({
  standalone: true,
  selector: 'app-category-picker',
  template: ``,
})
export class PickCategory {
  @Input() type!: 'income' | 'expense';
  @Output() selected = new EventEmitter<Category>();

  categories: Category[] = [];

  constructor(
    private auth: AuthService,
    private categoryService: CategoryService
  ) {
    effect(() => {
      const user = this.auth.user();
      if (user) {
        this.load(user.uid);
      }
    });
  }

  async load(uid: string) {
    const allCategory = await this.categoryService.loadCategories(uid);
    this.categories = allCategory.filter(
     category => category.type === this.type
    );
  }

  select(category: Category) {
    this.selected.emit(category);
  }
}
``