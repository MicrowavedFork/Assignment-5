import { Injectable } from '@angular/core';
import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';
import { db } from '../core/firebase.config';
import { Category } from './categoryModel';

@Injectable({ providedIn: 'root' })
export class CategoryService {

  private categoriesCollection(uid: string) {
    return collection(db, 'users', uid, 'categories');
  }

  async loadCategories(uid: string): Promise<Category[]> {
    const snap = await getDocs(this.categoriesCollection(uid));
    return snap.docs.map(docSnap => ({
      id: docSnap.id,
      ...(docSnap.data() as Category)
    }));
  }

  async createCategory(uid: string, category: Category): Promise<void> {
    await addDoc(this.categoriesCollection(uid), category);
  }

  updateCategory(
    uid: string,
    categoryId: string,
    data: Partial<Category>
  ): Promise<void> {
    return updateDoc(
      doc(db, 'users', uid, 'categories', categoryId),
      data
    );
  }

  deleteCategory(uid: string, categoryId: string): Promise<void> {
    return deleteDoc(
      doc(db, 'users', uid, 'categories', categoryId)
    );
  }
}
