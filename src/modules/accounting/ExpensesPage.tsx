import { Wallet, Calendar, User, Tag } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { expenses } from '@/data/accounting';
import type { Expense } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Draft: 'bg-muted text-muted-foreground',
  Submitted: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Approved: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Refused: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function ExpensesPage() {
  const columns: Column<Expense>[] = [
    { key: 'description', header: 'Description', render: (r) => <span className="text-sm font-medium">{r.description}</span> },
    { key: 'employee', header: 'Employee', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.employee}</span> },
    { key: 'date', header: 'Date', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'amount', header: 'Amount', render: (r) => <span className="text-sm font-bold">${r.amount.toLocaleString()}</span> },
    { key: 'category', header: 'Category', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.category}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Expenses"
      description={`${expenses.length} expenses`}
      addLabel="New Expense"
      addFields={[
        { name: 'description', label: 'Description', placeholder: 'Travel expense' },
        { name: 'employee', label: 'Employee', placeholder: 'Alex Morgan' },
        { name: 'amount', label: 'Amount', placeholder: '250', type: 'number' },
        { name: 'category', label: 'Category', placeholder: 'Travel' },
      ]}
    >
      <DataTable
        data={expenses}
        columns={columns}
        searchKeys={['description', 'employee', 'category']}
        searchPlaceholder="Search expenses..."
        filterOptions={[
          { label: 'All Status', value: 'status', options: ['Draft', 'Submitted', 'Approved', 'Refused'].map(s => ({ label: s, value: s })) },
          { label: 'All Categories', value: 'category', options: ['Travel', 'Office', 'Meals', 'Software', 'Equipment', 'Events'].map(s => ({ label: s, value: s })) },
        ]}
        emptyIcon={<Wallet className="h-7 w-7 text-muted-foreground" />}
      />
    </ModulePageTemplate>
  );
}
