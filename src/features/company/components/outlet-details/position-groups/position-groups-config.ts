export type TableColumn = {
  id: string;
  label: string;
  className?: string;
};

export const TABLE_COLUMNS: TableColumn[] = [
  { id: 'name', label: 'Name' },
  { id: 'phone', label: 'Phone' },
  { id: 'birthDate', label: 'Birth Date' },
  { id: 'zip', label: 'ZIP' },
  { id: 'instantPayments', label: 'Instant Payments' },
  { id: 'status', label: 'Status' },
  { id: 'actions', label: '', className: 'w-16' },
];
