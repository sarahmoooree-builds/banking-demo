import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { AccountService } from '../services/account.service';
import { TransactionService } from '../services/transaction.service';
import { User } from '../models/user.model';
import { Account } from '../models/account.model';
import { Transaction } from '../models/transaction.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  accounts: Account[] = [];
  recentTransactions: Transaction[] = [];
  totalBalance = 0;

  constructor(
    private authService: AuthService,
    private accountService: AccountService,
    private transactionService: TransactionService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();

    this.accountService.getAccounts().subscribe(accounts => {
      this.accounts = accounts;
    });

    this.accountService.getTotalBalance().subscribe(total => {
      this.totalBalance = total;
    });

    this.transactionService.getTransactions().subscribe(transactions => {
      this.recentTransactions = transactions.slice(0, 5);
    });
  }

  getAccountIcon(type: string): string {
    switch (type) {
      case 'checking': return '&#128179;';
      case 'savings': return '&#127974;';
      case 'credit': return '&#128179;';
      default: return '&#128176;';
    }
  }
}
