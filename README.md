# Source Bank UI

A modern wallet system frontend built with React 19, TypeScript, and Tailwind CSS. Users can register, log in, view their wallet balance, deposit funds, transfer money to other users, and view transaction history.

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 + TypeScript | UI framework |
| Vite | Build tool |
| Tailwind CSS v4 | Utility-first styling |
| Redux Toolkit + React Redux | Global state management |
| React Router DOM v7 | Client-side routing |
| Axios | HTTP client with JWT interceptors |

## Architecture: Feature-Sliced Design (FSD)

This project follows the [Feature-Sliced Design](https://feature-sliced.design) methodology. Code is organized into **layers**, where each layer can only import from layers **below** it. Slices within the same layer cannot import from each other.

### Layers (top to bottom)

| Layer | What goes here | Can import from |
|-------|---------------|-----------------|
| `app/` | Routing, store, providers, global styles | All layers below |
| `pages/` | Full page components that compose widgets and features | widgets, features, shared |
| `widgets/` | Large self-contained UI blocks (Layout, Navbar) | features, shared |
| `features/` | Self-contained business features (auth, wallet, transactions, theme) | shared |
| `shared/` | Reusable code with no business logic (Button, Input, axios, utils) | Nothing (bottom layer) |

### Segments (inside each slice)

- `ui/` — React components
- `api/` — API calls
- `model/` — Redux slices, types, business logic
- `lib/` — Helper utilities

### Folder Structure

```
source-bank-ui/
  index.html
  vite.config.ts
  tsconfig.json
  .env

  src/
    main.tsx                          # Entry point
    index.css                         # Tailwind directives + theme

    app/
      App.tsx                         # Root component
      store.ts                        # Redux store
      router.tsx                      # Route definitions
      providers.tsx                   # Redux + Router providers

    pages/
      login/ui/LoginPage.tsx
      register/ui/RegisterPage.tsx
      dashboard/ui/DashboardPage.tsx
      deposit/ui/DepositPage.tsx
      transfer/ui/TransferPage.tsx
      transactions/ui/TransactionsPage.tsx

    widgets/
      layout/
        ui/Layout.tsx                 # Protected route + Navbar + Outlet
        ui/Navbar.tsx                 # Responsive top navigation

    features/
      auth/
        api/authApi.ts
        model/authSlice.ts
        model/types.ts
        ui/LoginForm.tsx
        ui/RegisterForm.tsx
        ui/RegisterSuccessModal.tsx

      wallet/
        api/walletApi.ts
        model/walletSlice.ts
        model/types.ts
        ui/BalanceCard.tsx
        ui/QuickActions.tsx
        ui/DepositForm.tsx
        ui/TransferForm.tsx
        ui/TransactionResult.tsx

      transaction/
        api/transactionApi.ts
        model/transactionSlice.ts
        model/types.ts
        ui/TransactionItem.tsx
        ui/TransactionList.tsx
        ui/TransactionFilters.tsx
        ui/Pagination.tsx

      theme/
        model/themeSlice.ts

    shared/
      api/axiosInstance.ts
      ui/Button.tsx
      ui/Input.tsx
      ui/Modal.tsx
      ui/Spinner.tsx
      ui/ErrorMessage.tsx
      lib/formatCurrency.ts
      lib/formatDate.ts
      lib/storage.ts
      types/api.ts
      hooks/useAppStore.ts
```

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **Backend API** — local: `http://localhost:3001` | production: `https://source-bank-api.onrender.com`

## Getting Started

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd source-bank-ui
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the project root:

   ```
   # Local development
   VITE_API_BASE_URL=http://localhost:3001

   # Production
   # VITE_API_BASE_URL=https://source-bank-api.onrender.com
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

   The app will be available at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |

## API Endpoints

The frontend communicates with a NestJS backend. All responses follow the format: `{ success, message, data?, errors? }`.

| Endpoint | Method | Auth | Purpose |
|----------|--------|------|---------|
| `/auth/register` | POST | No | Register with email + password |
| `/auth/login` | POST | No | Login, returns JWT token |
| `/wallet` | GET | Yes | Get balance + account number |
| `/wallet/deposit` | POST | Yes | Deposit funds (min 0.01) |
| `/wallet/transfer` | POST | Yes | Transfer by email or account number (min 50) |
| `/transactions` | GET | Yes | List transactions with filters + pagination |

## Features

- **Authentication** — Register and login with email/password. JWT stored in localStorage for session persistence.
- **Wallet Dashboard** — View balance and 10-digit account number on a gradient card.
- **Deposit** — Deposit funds with live-formatted number input.
- **Transfer** — Send money by email or account number with minimum amount validation.
- **Transaction History** — View all transactions with credit/debit filters and pagination.
- **Dark Mode** — Toggle between light and dark themes. Light mode is the default. Preference is saved to localStorage.
- **Responsive Design** — Mobile-friendly layout with collapsible hamburger menu navigation.

## Design System

- **Primary color**: Blue (`#2563eb` / primary-600)
- **Light mode**: White backgrounds, gray text, blue accents
- **Dark mode**: Gray-900 backgrounds, white text, blue-500 accents
- **Balance card**: Blue gradient (`from-primary-700 to-primary-500`)

## Path Aliases

The project uses `@/` as an alias for `./src/`:

```ts
import { Button } from '@/shared/ui/Button';
import { formatCurrency } from '@/shared/lib/formatCurrency';
```

Configured in both `tsconfig.json` and `vite.config.ts`.
