import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '@/shared/hooks/useAppStore';
import { Navbar } from './Navbar';

export function Layout() {
  const { isAuthenticated } = useAppSelector((s) => s.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
