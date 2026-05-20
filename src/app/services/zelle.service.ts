import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ZelleRecipient } from '../models/zelle.model';
import { TransactionService } from './transaction.service';
import { AccountService } from './account.service';
import { MOCK_ZELLE_RECIPIENTS } from '../data/mock-data';

@Injectable({
  providedIn: 'root'
})
export class ZelleService {
  private recipients: ZelleRecipient[] = [...MOCK_ZELLE_RECIPIENTS];

  constructor(
    private transactionService: TransactionService,
    private accountService: AccountService
  ) {}

  getRecipients(): Observable<ZelleRecipient[]> {
    return of(this.recipients).pipe(delay(300));
  }

  getRecipientById(id: number): ZelleRecipient | undefined {
    return this.recipients.find(r => r.id === id);
  }

  addRecipient(recipient: Omit<ZelleRecipient, 'id'>): Observable<ZelleRecipient> {
    const newRecipient: ZelleRecipient = {
      ...recipient,
      id: this.recipients.length + 1
    };
    this.recipients.push(newRecipient);
    return of(newRecipient).pipe(delay(300));
  }

  deleteRecipient(id: number): Observable<boolean> {
    const index = this.recipients.findIndex(r => r.id === id);
    if (index > -1) {
      this.recipients.splice(index, 1);
      return of(true).pipe(delay(300));
    }
    return of(false).pipe(delay(300));
  }

  sendTransfer(
    fromAccountId: number,
    recipient: ZelleRecipient,
    amount: number,
    memo: string
  ): void {
    this.accountService.updateBalance(fromAccountId, -amount);

    const contact = recipient.email || recipient.phone || '';
    const description = `Zelle to ${recipient.name}${memo ? ' - ' + memo : ''}`;

    this.transactionService.addTransaction({
      accountId: fromAccountId,
      date: new Date(),
      description,
      amount: -amount,
      category: 'Zelle',
      type: 'debit',
      balance: 0,
      transferType: 'zelle'
    });
  }
}
