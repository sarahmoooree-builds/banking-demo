import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService } from '../services/account.service';
import { TransactionService } from '../services/transaction.service';
import { Account } from '../models/account.model';

@Component({
  selector: 'app-transfer',
  templateUrl: './transfer.component.html',
  styleUrls: ['./transfer.component.css']
})
export class TransferComponent implements OnInit {
  transferForm!: FormGroup;
  accounts: Account[] = [];
  step: 'form' | 'confirm' | 'success' = 'form';
  transferDetails: { fromAccount: Account; toAccount: Account; amount: number } | null = null;

  constructor(
    private fb: FormBuilder,
    private accountService: AccountService,
    private transactionService: TransactionService
  ) {}

  ngOnInit(): void {
    this.transferForm = this.fb.group({
      fromAccountId: ['', [Validators.required]],
      toAccountId: ['', [Validators.required]],
      amount: ['', [Validators.required, Validators.min(0.01)]],
      memo: ['']
    });

    this.accountService.getAccounts().subscribe(accounts => {
      this.accounts = accounts.filter(a => a.accountType !== 'credit');
    });
  }

  getAvailableToAccounts(): Account[] {
    const fromId = this.transferForm.get('fromAccountId')?.value;
    return this.accounts.filter(a => a.id !== +fromId);
  }

  onReview(): void {
    if (this.transferForm.invalid) {
      this.transferForm.markAllAsTouched();
      return;
    }

    const { fromAccountId, toAccountId, amount } = this.transferForm.value;
    const fromAccount = this.accounts.find(a => a.id === +fromAccountId);
    const toAccount = this.accounts.find(a => a.id === +toAccountId);

    if (fromAccount && toAccount) {
      this.transferDetails = { fromAccount, toAccount, amount: +amount };
      this.step = 'confirm';
    }
  }

  onConfirm(): void {
    if (!this.transferDetails) return;

    const { fromAccount, toAccount, amount } = this.transferDetails;
    const memo = this.transferForm.get('memo')?.value || '';

    this.accountService.updateBalance(fromAccount.id, -amount);
    this.accountService.updateBalance(toAccount.id, amount);

    this.transactionService.addTransaction({
      accountId: fromAccount.id,
      date: new Date(),
      description: `Transfer to ${toAccount.name}${memo ? ' - ' + memo : ''}`,
      amount: -amount,
      category: 'Transfer',
      type: 'debit',
      balance: fromAccount.balance
    });

    this.transactionService.addTransaction({
      accountId: toAccount.id,
      date: new Date(),
      description: `Transfer from ${fromAccount.name}${memo ? ' - ' + memo : ''}`,
      amount: amount,
      category: 'Transfer',
      type: 'credit',
      balance: toAccount.balance
    });

    this.step = 'success';
  }

  onBack(): void {
    this.step = 'form';
  }

  onNewTransfer(): void {
    this.transferForm.reset();
    this.transferDetails = null;
    this.step = 'form';
  }
}
