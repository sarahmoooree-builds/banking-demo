import { Component, OnInit } from '@angular/core';
import { AccountService } from '../services/account.service';
import { Account } from '../models/account.model';

@Component({
  selector: 'app-accounts',
  templateUrl: './accounts.component.html',
  styleUrls: ['./accounts.component.css']
})
export class AccountsComponent implements OnInit {
  accounts: Account[] = [];
  totalBalance = 0;

  constructor(private accountService: AccountService) {}

  ngOnInit(): void {
    this.accountService.getAccounts().subscribe(accounts => {
      this.accounts = accounts;
    });
    this.accountService.getTotalBalance().subscribe(total => {
      this.totalBalance = total;
    });
  }

  getTypeIcon(type: string): string {
    switch (type) {
      case 'checking': return '🏦';
      case 'savings': return '💰';
      case 'credit': return '💳';
      default: return '📄';
    }
  }

  getTypeColor(type: string): string {
    switch (type) {
      case 'checking': return '#1a56db';
      case 'savings': return '#059669';
      case 'credit': return '#d97706';
      default: return '#6b7280';
    }
  }
}
