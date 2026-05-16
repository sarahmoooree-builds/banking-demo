export interface Account {
  id: number;
  accountNumber: string;
  accountType: 'checking' | 'savings' | 'credit';
  name: string;
  balance: number;
  availableBalance: number;
  currency: string;
}
