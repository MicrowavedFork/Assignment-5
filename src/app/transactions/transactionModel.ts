export interface Transaction {
    id?: string,
    amount: number;
    categoryId: string;
    date: string;
    notes?: string;
    type: 'income' | 'expense';
    createdAt: number;
}
