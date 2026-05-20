export interface Transaction {
  id: number;
  accountId: number;
  date: Date;
  description: string;
  amount: number;
  category: string;
  type: 'debit' | 'credit';
  balance: number;
  transferType?: 'internal' | 'zelle';
}
