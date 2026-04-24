export interface CategoryBudget {
  id?: string;
  categoryId: string;
  month: number;
  year: number;
  limit: number;
  createdAt: number;
}