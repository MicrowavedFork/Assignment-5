
import { Injectable } from '@angular/core';
import {
  collection,
  doc,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';
import { db } from '../core/firebase.config';
import { Transaction } from './transactionModel';


@Injectable({providedIn: 'root'})
export class TransactionService {

    private transactionCollection(uid: string){
        return collection(db, 'users', uid, 'transactions');
    }
    async createTransaction(uid: string, transaction: Transaction): Promise<void> {
        await addDoc(this.transactionCollection(uid), transaction);
    }
    async loadTransactions(uid: string): Promise<Transaction[]> {
        const snapshot = await getDocs(this.transactionCollection(uid));
        return snapshot.docs.map(docSnap =>({
            id: docSnap.id,
            ...(docSnap.data() as Transaction)
        }));
    }
    async loadTransaction(uid: string, transactionId: string): Promise<Transaction | null> {
        const snap = await getDoc(doc(db, 'users', uid, 'transactions', transactionId));
        return snap.exists()
            ? {id: snap.id, ...(snap.data() as Transaction) }
            : null;
    }
    updateTransaction(
        uid: string,
        transactionId: string,
        data: Partial<Transaction>
    ): Promise<void> {
        return updateDoc(
            doc(db, 'users', uid, 'transactions', transactionId),
            data
        );
    }
    deleteTransaction(uid: string,transactionId: string): Promise<void> {
        return deleteDoc(
            doc(db, 'users', uid, 'transaction', transactionId)
        );
    }
    
}
