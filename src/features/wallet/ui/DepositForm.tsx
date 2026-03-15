import { useState, type FormEvent } from 'react';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppStore';
import { depositFunds } from '../model/walletSlice';
import { formatNumberInput, parseFormattedNumber } from '@/shared/lib/formatCurrency';
import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { LoadingDots } from '@/shared/ui/LoadingDots';

const MIN_DEPOSIT = 0.01;

export function DepositForm() {
  const [display, setDisplay] = useState('');
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((s) => s.wallet);

  const amount = parseFormattedNumber(display);
  const isValidAmount = amount >= MIN_DEPOSIT;

  const handleChange = (value: string) => {
    setDisplay(formatNumberInput(value));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidAmount) return;
    dispatch(depositFunds({ amount }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <ErrorMessage message={error} />}
      <Input
        label="Amount"
        type="text"
        inputMode="decimal"
        placeholder="0.00"
        value={display}
        onChange={(e) => handleChange(e.target.value)}
        required
      />
      <Button type="submit" loading={loading} disabled={!isValidAmount} fullWidth>
        {loading ? <LoadingDots text="Processing" /> : 'Deposit Funds'}
      </Button>
    </form>
  );
}
