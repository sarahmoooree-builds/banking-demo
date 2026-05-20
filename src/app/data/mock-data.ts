import { User } from '../models/user.model';
import { Account } from '../models/account.model';
import { Transaction } from '../models/transaction.model';
import { ZelleRecipient } from '../models/zelle.model';

export const MOCK_USER: User = {
  id: 1,
  username: 'jsmith',
  firstName: 'John',
  lastName: 'Smith',
  email: 'john.smith@example.com',
  lastLogin: new Date('2024-01-15T09:30:00')
};

export const MOCK_ACCOUNTS: Account[] = [
  {
    id: 1,
    accountNumber: '****4521',
    accountType: 'checking',
    name: 'Primary Checking',
    balance: 12458.32,
    availableBalance: 12208.32,
    currency: 'USD'
  },
  {
    id: 2,
    accountNumber: '****7890',
    accountType: 'savings',
    name: 'High Yield Savings',
    balance: 45230.00,
    availableBalance: 45230.00,
    currency: 'USD'
  },
  {
    id: 3,
    accountNumber: '****3345',
    accountType: 'credit',
    name: 'Platinum Credit Card',
    balance: -1523.47,
    availableBalance: 8476.53,
    currency: 'USD'
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 1, accountId: 1, date: new Date('2024-01-15'),
    description: 'Direct Deposit - Employer', amount: 3250.00,
    category: 'Income', type: 'credit', balance: 12458.32
  },
  {
    id: 2, accountId: 1, date: new Date('2024-01-14'),
    description: 'Whole Foods Market', amount: -87.43,
    category: 'Groceries', type: 'debit', balance: 9208.32
  },
  {
    id: 3, accountId: 1, date: new Date('2024-01-13'),
    description: 'Netflix Subscription', amount: -15.99,
    category: 'Entertainment', type: 'debit', balance: 9295.75
  },
  {
    id: 4, accountId: 1, date: new Date('2024-01-12'),
    description: 'Shell Gas Station', amount: -52.30,
    category: 'Transportation', type: 'debit', balance: 9311.74
  },
  {
    id: 5, accountId: 1, date: new Date('2024-01-11'),
    description: 'Amazon.com Purchase', amount: -124.99,
    category: 'Shopping', type: 'debit', balance: 9364.04
  },
  {
    id: 6, accountId: 1, date: new Date('2024-01-10'),
    description: 'Transfer from Savings', amount: 500.00,
    category: 'Transfer', type: 'credit', balance: 9489.03
  },
  {
    id: 7, accountId: 1, date: new Date('2024-01-09'),
    description: 'Electric Company', amount: -142.50,
    category: 'Utilities', type: 'debit', balance: 8989.03
  },
  {
    id: 8, accountId: 1, date: new Date('2024-01-08'),
    description: 'Starbucks Coffee', amount: -6.75,
    category: 'Dining', type: 'debit', balance: 9131.53
  },
  {
    id: 9, accountId: 2, date: new Date('2024-01-15'),
    description: 'Interest Payment', amount: 18.75,
    category: 'Interest', type: 'credit', balance: 45230.00
  },
  {
    id: 10, accountId: 2, date: new Date('2024-01-10'),
    description: 'Transfer to Checking', amount: -500.00,
    category: 'Transfer', type: 'debit', balance: 45211.25
  },
  {
    id: 11, accountId: 3, date: new Date('2024-01-14'),
    description: 'Best Buy Electronics', amount: -349.99,
    category: 'Shopping', type: 'debit', balance: -1523.47
  },
  {
    id: 12, accountId: 3, date: new Date('2024-01-12'),
    description: 'Credit Card Payment', amount: 500.00,
    category: 'Payment', type: 'credit', balance: -1173.48
  },
  {
    id: 13, accountId: 1, date: new Date('2024-01-07'),
    description: 'Rent Payment', amount: -1800.00,
    category: 'Housing', type: 'debit', balance: 9138.28
  },
  {
    id: 14, accountId: 1, date: new Date('2024-01-05'),
    description: 'CVS Pharmacy', amount: -23.45,
    category: 'Health', type: 'debit', balance: 10938.28
  },
  {
    id: 15, accountId: 1, date: new Date('2024-01-03'),
    description: 'Uber Ride', amount: -18.50,
    category: 'Transportation', type: 'debit', balance: 10961.73
  },
  {
    id: 16, accountId: 1, date: new Date('2024-01-14'),
    description: 'Zelle to Sarah Johnson', amount: -150.00,
    category: 'Zelle', type: 'debit', balance: 12308.32, transferType: 'zelle'
  },
  {
    id: 17, accountId: 1, date: new Date('2024-01-09'),
    description: 'Zelle from Mike Chen', amount: 75.00,
    category: 'Zelle', type: 'credit', balance: 9064.03, transferType: 'zelle'
  }
];

export const MOCK_ZELLE_RECIPIENTS: ZelleRecipient[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    bankName: 'Chase Bank'
  },
  {
    id: 2,
    name: 'Mike Chen',
    phone: '555-0142',
    bankName: 'Bank of America'
  },
  {
    id: 3,
    name: 'Emily Davis',
    email: 'emily.d@email.com',
    phone: '555-0198',
    bankName: 'Wells Fargo'
  },
  {
    id: 4,
    name: 'James Wilson',
    email: 'jwilson@email.com',
    bankName: 'Citibank'
  }
];
