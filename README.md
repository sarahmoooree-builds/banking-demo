# SecureBank - Angular 15 Banking Demo

A functional retail banking application built with Angular 15, designed to demonstrate key features of a digital banking app. This project serves as a migration demonstration baseline for upgrading to Angular 18.

## Features

- **Login Page** - Mock authentication with session management
- **Dashboard** - Financial overview with account balances and recent transactions
- **Accounts Overview** - Checking, savings, and credit card accounts with masked account numbers
- **Transaction History** - Filterable transaction list with date range, account, and category filters
- **Fund Transfers** - Multi-step transfer flow with confirmation and success states
- **Route Guards** - Protected routes that redirect unauthenticated users to login
- **Responsive Design** - Mobile and desktop friendly banking UI

## Tech Stack

- **Angular 15.2** (migrated from Angular 14; target for migration demo to Angular 18)
- **TypeScript 4.9**
- **Reactive Forms** (typed)
- **Angular Router** with guards
- **HttpClientModule** (ready for API integration)
- **CSS** (no external UI library)

## Getting Started

### Prerequisites

- Node.js 18.x
- npm 8.x+

### Installation

```bash
npm install
```

### Running the App

```bash
ng serve
```

Navigate to `http://localhost:4200/`.

### Build

```bash
ng build
```

Build artifacts are stored in the `dist/` directory.

### Running Tests

```bash
ng test
```

## Demo Credentials

| Field    | Value      |
|----------|------------|
| Username | `jsmith`   |
| Password | `password` |

## Project Structure

```
src/app/
├── accounts/          # Accounts overview component
├── dashboard/         # Main dashboard component
├── data/              # Mock data constants
├── guards/            # Route guards (AuthGuard)
├── login/             # Login page component
├── models/            # TypeScript interfaces
├── navbar/            # Navigation bar component
├── services/          # Business logic services
│   ├── auth.service.ts
│   ├── account.service.ts
│   └── transaction.service.ts
├── transactions/      # Transaction history component
├── transfer/          # Fund transfer component
├── app-routing.module.ts
├── app.component.ts
└── app.module.ts
```

## Angular 15 Features Used

- **NgModule-based architecture** (classic Angular pattern)
- **Typed Reactive Forms** (`FormBuilder`, `FormGroup`, `Validators`)
- **Route Guards** (`CanActivate` interface)
- **HttpClientModule** for service layer
- **RxJS Observables** with `BehaviorSubject` for state management
- **Angular Pipes** (`currency`, `date`, `titlecase`)

## Migration Notes

This application has been migrated from Angular 14 to Angular 15 and is ready for further migration to Angular 18. Key areas to address during migration:

1. **Standalone Components** - Convert NgModule declarations to standalone components
2. **Typed Forms** - Already using typed forms, minimal changes needed
3. **Router** - Update to functional route guards (`CanActivateFn`)
4. **Signals** - Opportunity to replace `BehaviorSubject` with Angular Signals
5. **Control Flow** - Replace `*ngIf` and `*ngFor` with `@if` and `@for` blocks
6. **HttpClient** - Update to the new `provideHttpClient()` pattern
