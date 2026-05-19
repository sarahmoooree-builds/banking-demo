import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TransactionService } from '../services/transaction.service';
import { AccountService } from '../services/account.service';
import { Transaction } from '../models/transaction.model';
import { Account } from '../models/account.model';

@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.css']
})
export class TransactionsComponent implements OnInit {
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  accounts: Account[] = [];
  categories: string[] = [];
  filterForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private transactionService: TransactionService,
    private accountService: AccountService
  ) {}

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      searchQuery: [''],
      accountId: ['all'],
      category: ['all'],
      startDate: [''],
      endDate: ['']
    });

    this.transactionService.getTransactions().subscribe(txs => {
      this.transactions = txs;
      this.filteredTransactions = txs;
    });

    this.accountService.getAccounts().subscribe(accounts => {
      this.accounts = accounts;
    });

    this.categories = this.transactionService.getCategories();

    this.filterForm.valueChanges.subscribe(() => this.applyFilters());
  }

  applyFilters(): void {
    const { searchQuery, accountId, category, startDate, endDate } = this.filterForm.value;
    let result = [...this.transactions];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(t => t.description.toLowerCase().includes(query));
    }
    if (accountId !== 'all') {
      result = result.filter(t => t.accountId === +accountId);
    }
    if (category !== 'all') {
      result = result.filter(t => t.category === category);
    }
    if (startDate) {
      result = result.filter(t => new Date(t.date) >= new Date(startDate));
    }
    if (endDate) {
      result = result.filter(t => new Date(t.date) <= new Date(endDate));
    }

    this.filteredTransactions = result;
  }

  clearFilters(): void {
    this.filterForm.reset({
      searchQuery: '',
      accountId: 'all',
      category: 'all',
      startDate: '',
      endDate: ''
    });
  }

  getAccountName(accountId: number): string {
    const account = this.accounts.find(a => a.id === accountId);
    return account ? account.name : 'Unknown';
  }
}
