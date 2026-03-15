interface TransactionFiltersProps {
  filter: 'ALL' | 'CREDIT' | 'DEBIT';
  onFilterChange: (filter: 'ALL' | 'CREDIT' | 'DEBIT') => void;
}

const filters: Array<{ label: string; value: 'ALL' | 'CREDIT' | 'DEBIT' }> = [
  { label: 'All', value: 'ALL' },
  { label: 'Credit', value: 'CREDIT' },
  { label: 'Debit', value: 'DEBIT' },
];

export function TransactionFilters({ filter, onFilterChange }: TransactionFiltersProps) {
  return (
    <div className="flex gap-2">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            filter === f.value
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
