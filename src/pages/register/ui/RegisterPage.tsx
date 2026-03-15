import { Navigate } from 'react-router-dom';
import { useAppSelector } from '@/shared/hooks/useAppStore';
import { RegisterForm } from '@/features/auth';

export function RegisterPage() {
  const { isAuthenticated } = useAppSelector((s) => s.auth);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary-50 to-white px-4 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white font-bold text-lg">
            SB
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Source Bank
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Create your account
          </p>
        </div>
        <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
