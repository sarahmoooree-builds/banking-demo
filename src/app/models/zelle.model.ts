import { Transaction } from './transaction.model';

export interface ZelleRecipient {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  bankName: string;
}

export interface ZelleTransfer extends Transaction {
  recipientId: number;
  recipientName: string;
  recipientContact: string;
  transferMethod: 'email' | 'phone';
}
