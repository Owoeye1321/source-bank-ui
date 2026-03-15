import { Modal } from '@/shared/ui/Modal';
import { Button } from '@/shared/ui/Button';

interface RegisterSuccessModalProps {
  isOpen: boolean;
  accountNumber: string;
  onContinue: () => void;
}

export function RegisterSuccessModal({ isOpen, accountNumber, onContinue }: RegisterSuccessModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onContinue} title="Registration Successful!">
      <div className="space-y-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
          <svg className="h-8 w-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Your account has been created. Here's your account number:
        </p>
        <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
          <p className="font-mono text-2xl font-bold tracking-wider text-gray-900 dark:text-white">
            {accountNumber}
          </p>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Save this number — you'll need it to receive transfers.
        </p>
        <Button onClick={onContinue} fullWidth>
          Continue to Dashboard
        </Button>
      </div>
    </Modal>
  );
}
