import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Account } from '../models/account.model';
import { MOCK_ACCOUNTS } from '../data/mock-data';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private accounts: Account[] = [...MOCK_ACCOUNTS];

  getAccounts(): Observable<Account[]> {
    return of(this.accounts).pipe(delay(300));
  }

  getAccountById(id: number): Observable<Account | undefined> {
    return of(this.accounts.find(a => a.id === id)).pipe(delay(200));
  }

  getTotalBalance(): Observable<number> {
    const total = this.accounts.reduce((sum, acc) => sum + acc.balance, 0);
    return of(total).pipe(delay(200));
  }

  updateBalance(accountId: number, amount: number): void {
    const account = this.accounts.find(a => a.id === accountId);
    if (account) {
      account.balance += amount;
      account.availableBalance += amount;
    }
  }
}
