import { useState, type FormEvent } from 'react';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/useAppStore';
import { transferFunds } from '../model/walletSlice';
import { formatNumberInput, parseFormattedNumber } from '@/shared/lib/formatCurrency';
import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { LoadingDots } from '@/shared/ui/LoadingDots';

type RecipientType = 'EMAIL' | 'ACCOUNT_NUMBER';

const MIN_TRANSFER = 50;

export function TransferForm() {
  const [recipientType, setRecipientType] = useState<RecipientType>('ACCOUNT_NUMBER');
  const [recipient, setRecipient] = useState('');
  const [display, setDisplay] = useState('');
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((s) => s.wallet);

  const amount = parseFormattedNumber(display);
  const isValidAmount = amount >= MIN_TRANSFER;

  const handleAmountChange = (value: string) => {
    setDisplay(formatNumberInput(value));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidAmount) return;

    dispatch(
      transferFunds({
        recipientType,
        ...(recipientType === 'EMAIL'
          ? { recipientEmail: recipient }
          : { recipientAccountNumber: recipient }),
        amount,
      }),
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <ErrorMessage message={error} />}

      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Send to
        </label>
        <div className="flex rounded-lg border border-gray-300 dark:border-gray-600 overflow-hidden">
          <button
            type="button"
            onClick={() => { setRecipientType('ACCOUNT_NUMBER'); setRecipient(''); }}
            className={`flex-1 px-3 py-2.5 text-sm font-medium transition-colors ${
              recipientType === 'ACCOUNT_NUMBER'
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            Account Number
          </button>
          <button
            type="button"
            onClick={() => { setRecipientType('EMAIL'); setRecipient(''); }}
            className={`flex-1 px-3 py-2.5 text-sm font-medium transition-colors ${
              recipientType === 'EMAIL'
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            Email
          </button>
        </div>
      </div>

      <Input
        label={recipientType === 'EMAIL' ? 'Recipient Email' : 'Account Number'}
        type={recipientType === 'EMAIL' ? 'email' : 'text'}
        placeholder={recipientType === 'EMAIL' ? 'user@example.com' : '0000000000'}
        value={recipient}
        onChange={(e) => setRecipient(e.target.value)}
        maxLength={recipientType === 'ACCOUNT_NUMBER' ? 10 : undefined}
        required
      />

      <Input
        label="Amount (min. ₦50)"
        type="text"
        inputMode="decimal"
        placeholder="0.00"
        value={display}
        onChange={(e) => handleAmountChange(e.target.value)}
        required
      />

      <Button type="submit" loading={loading} disabled={!isValidAmount} fullWidth>
        {loading ? <LoadingDots text="Transferring" /> : 'Transfer'}
      </Button>
    </form>
  );
}
