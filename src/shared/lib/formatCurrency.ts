export function formatCurrency(amount: string | number): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return '₦0.00';
  const formatted = num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `₦${formatted}`;
}

export function formatNumberInput(value: string): string {
  const cleaned = value.replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  const whole = parts[0];
  const decimal = parts.length > 1 ? '.' + parts[1].slice(0, 2) : '';
  const withCommas = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return withCommas + decimal;
}

export function parseFormattedNumber(value: string): number {
  return parseFloat(value.replace(/,/g, '')) || 0;
}
