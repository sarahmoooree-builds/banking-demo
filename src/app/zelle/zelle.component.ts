import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService } from '../services/account.service';
import { ZelleService } from '../services/zelle.service';
import { Account } from '../models/account.model';
import { ZelleRecipient } from '../models/zelle.model';

@Component({
  selector: 'app-zelle',
  templateUrl: './zelle.component.html',
  styleUrls: ['./zelle.component.css']
})
export class ZelleComponent implements OnInit {
  zelleForm!: FormGroup;
  newRecipientForm!: FormGroup;
  accounts: Account[] = [];
  recipients: ZelleRecipient[] = [];
  step: 'form' | 'confirm' | 'success' = 'form';
  showNewRecipientForm = false;
  selectedRecipient: ZelleRecipient | null = null;
  transferDetails: {
    fromAccount: Account;
    recipient: ZelleRecipient;
    amount: number;
    memo: string;
  } | null = null;

  constructor(
    private fb: FormBuilder,
    private accountService: AccountService,
    private zelleService: ZelleService
  ) {}

  ngOnInit(): void {
    this.zelleForm = this.fb.group({
      fromAccountId: ['', [Validators.required]],
      recipientId: ['', [Validators.required]],
      amount: ['', [Validators.required, Validators.min(0.01), Validators.max(2500)]],
      memo: ['']
    });

    this.newRecipientForm = this.fb.group({
      name: ['', [Validators.required]],
      contactType: ['email', [Validators.required]],
      email: ['', [Validators.email]],
      phone: [''],
      bankName: ['', [Validators.required]]
    });

    this.accountService.getAccounts().subscribe(accounts => {
      this.accounts = accounts.filter(a => a.accountType !== 'credit');
    });

    this.loadRecipients();
  }

  private loadRecipients(): void {
    this.zelleService.getRecipients().subscribe(recipients => {
      this.recipients = recipients;
    });
  }

  toggleNewRecipientForm(): void {
    this.showNewRecipientForm = !this.showNewRecipientForm;
    if (!this.showNewRecipientForm) {
      this.newRecipientForm.reset({ contactType: 'email' });
    }
  }

  onContactTypeChange(): void {
    const contactType = this.newRecipientForm.get('contactType')?.value;
    if (contactType === 'email') {
      this.newRecipientForm.get('email')?.setValidators([Validators.required, Validators.email]);
      this.newRecipientForm.get('phone')?.clearValidators();
      this.newRecipientForm.get('phone')?.setValue('');
    } else {
      this.newRecipientForm.get('phone')?.setValidators([Validators.required]);
      this.newRecipientForm.get('email')?.clearValidators();
      this.newRecipientForm.get('email')?.setValue('');
    }
    this.newRecipientForm.get('email')?.updateValueAndValidity();
    this.newRecipientForm.get('phone')?.updateValueAndValidity();
  }

  onAddRecipient(): void {
    if (this.newRecipientForm.invalid) {
      this.newRecipientForm.markAllAsTouched();
      return;
    }

    const { name, email, phone, bankName } = this.newRecipientForm.value;
    const recipient: Omit<ZelleRecipient, 'id'> = {
      name,
      bankName,
      ...(email ? { email } : {}),
      ...(phone ? { phone } : {})
    };

    this.zelleService.addRecipient(recipient).subscribe(newRecipient => {
      this.loadRecipients();
      this.zelleForm.patchValue({ recipientId: newRecipient.id });
      this.showNewRecipientForm = false;
      this.newRecipientForm.reset({ contactType: 'email' });
    });
  }

  onDeleteRecipient(id: number, event: Event): void {
    event.stopPropagation();
    this.zelleService.deleteRecipient(id).subscribe(() => {
      this.loadRecipients();
      const currentRecipientId = this.zelleForm.get('recipientId')?.value;
      if (+currentRecipientId === id) {
        this.zelleForm.patchValue({ recipientId: '' });
      }
    });
  }

  getRecipientContact(recipient: ZelleRecipient): string {
    return recipient.email || recipient.phone || '';
  }

  onReview(): void {
    if (this.zelleForm.invalid) {
      this.zelleForm.markAllAsTouched();
      return;
    }

    const { fromAccountId, recipientId, amount, memo } = this.zelleForm.value;
    const fromAccount = this.accounts.find(a => a.id === +fromAccountId);
    const recipient = this.zelleService.getRecipientById(+recipientId);

    if (fromAccount && recipient) {
      this.transferDetails = {
        fromAccount,
        recipient,
        amount: +amount,
        memo: memo || ''
      };
      this.selectedRecipient = recipient;
      this.step = 'confirm';
    }
  }

  onConfirm(): void {
    if (!this.transferDetails) return;

    const { fromAccount, recipient, amount, memo } = this.transferDetails;
    this.zelleService.sendTransfer(fromAccount.id, recipient, amount, memo);
    this.step = 'success';
  }

  onBack(): void {
    this.step = 'form';
  }

  onNewTransfer(): void {
    this.zelleForm.reset();
    this.transferDetails = null;
    this.selectedRecipient = null;
    this.step = 'form';
  }
}
