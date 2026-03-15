import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Layout } from '@/widgets/layout';
import { LoginPage } from '@/pages/login';
import { RegisterPage } from '@/pages/register';
import { DashboardPage } from '@/pages/dashboard';
import { DepositPage } from '@/pages/deposit';
import { TransferPage } from '@/pages/transfer';
import { TransactionsPage } from '@/pages/transactions';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Navigate to="/dashboard" replace /> },
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/deposit', element: <DepositPage /> },
      { path: '/transfer', element: <TransferPage /> },
      { path: '/transactions', element: <TransactionsPage /> },
    ],
  },
]);
