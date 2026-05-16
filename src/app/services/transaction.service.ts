import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Transaction } from '../models/transaction.model';
import { MOCK_TRANSACTIONS } from '../data/mock-data';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private transactions: Transaction[] = [...MOCK_TRANSACTIONS];

  getTransactions(): Observable<Transaction[]> {
    return of(this.transactions.sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    )).pipe(delay(300));
  }

  getTransactionsByAccount(accountId: number): Observable<Transaction[]> {
    const filtered = this.transactions
      .filter(t => t.accountId === accountId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return of(filtered).pipe(delay(300));
  }

  getTransactionsByDateRange(startDate: Date, endDate: Date): Observable<Transaction[]> {
    const filtered = this.transactions
      .filter(t => {
        const txDate = new Date(t.date);
        return txDate >= startDate && txDate <= endDate;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return of(filtered).pipe(delay(300));
  }

  getTransactionsByCategory(category: string): Observable<Transaction[]> {
    const filtered = this.transactions
      .filter(t => t.category === category)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return of(filtered).pipe(delay(300));
  }

  addTransaction(transaction: Omit<Transaction, 'id'>): void {
    const newTransaction: Transaction = {
      ...transaction,
      id: this.transactions.length + 1
    };
    this.transactions.push(newTransaction);
  }

  getCategories(): string[] {
    return [...new Set(this.transactions.map(t => t.category))].sort();
  }
}
