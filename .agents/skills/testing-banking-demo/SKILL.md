---
name: testing-banking-demo
description: Test the Angular 14 banking demo app end-to-end. Use when verifying UI changes to accounts, transactions, transfers, or dashboard.
---

# Testing the Banking Demo App

## Local Dev Setup

```bash
npm install
ng serve --host 0.0.0.0 --port 4200
```

The Angular CLI may prompt about analytics on first run — answer `N`.

App runs at `http://localhost:4200/`.

## Login

- Username: `jsmith`
- Password: `password`
- Login page: `/login`
- After login, redirects to `/dashboard`

## Devin Secrets Needed

None — the app uses mock data and mock authentication.

## Navigation

- **Dashboard**: `/dashboard` — financial overview
- **Accounts**: `/accounts` — account list
- **Transactions**: `/transactions` — filterable transaction history
- **Transfer**: `/transfer` — fund transfer flow

All routes except `/login` are protected by `AuthGuard`.

## Mock Data

- 3 accounts: Primary Checking, High Yield Savings, Platinum Credit Card
- 15 transactions with various descriptions, categories, and dates (January 2024)
- Data is defined in `src/app/data/mock-data.ts`

## Transaction Page Filters

- **Search**: Text input filters by description (case-insensitive `includes()` match)
- **Account**: Dropdown filters by account
- **Category**: Dropdown filters by category
- **Date range**: From/To date inputs
- **Clear**: Resets all filters including search
- Filters compose together — applying multiple narrows results

## Testing Tips

- The transaction count badge (top right of page) updates in real-time as filters are applied — use it to verify filter behavior
- When testing search, use specific terms like "Netflix" (1 match) or "Transfer" (2 matches) for predictable assertions
- The empty state message "No transactions found matching your filters." appears when filters produce 0 results
- Node.js 16.x is required for Angular 14 compatibility
