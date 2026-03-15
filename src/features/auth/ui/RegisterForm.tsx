import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppStore';
import { registerUser, clearAuthError } from '../model/authSlice';
import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { LoadingDots } from '@/shared/ui/LoadingDots';
import { RegisterSuccessModal } from './RegisterSuccessModal';

export function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [accountNumber, setAccountNumber] = useState('');
  const [validationError, setValidationError] = useState('');

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((s) => s.auth);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError('');
    dispatch(clearAuthError());

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match');
      return;
    }
    if (password.length < 8) {
      setValidationError('Password must be at least 8 characters');
      return;
    }

    const result = await dispatch(registerUser({ email, password }));
    if (registerUser.fulfilled.match(result)) {
      setAccountNumber(result.payload.accountNumber);
      setShowSuccess(true);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-5">
        {(error || validationError) && (
          <ErrorMessage message={validationError || error || ''} />
        )}
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="At least 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
        />
        <Input
          label="Confirm Password"
          type="password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <Button type="submit" loading={loading} fullWidth>
          {loading ? <LoadingDots text="Creating Account" /> : 'Create Account'}
        </Button>
        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400">
            Sign In
          </Link>
        </p>
      </form>

      <RegisterSuccessModal
        isOpen={showSuccess}
        accountNumber={accountNumber}
        onContinue={() => navigate('/dashboard')}
      />
    </>
  );
}
