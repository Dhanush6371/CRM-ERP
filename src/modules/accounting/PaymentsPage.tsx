import { CreditCard, Calendar, Building2, ArrowLeftRight } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { payments } from '@/data/accounting';
import type { Payment } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Pending: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Validated: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Cancelled: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

const typeColors: Record<string, string> = {
  Inbound: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Outbound: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
};

export function PaymentsPage() {
  const columns: Column<Payment>[] = [
    { key: 'number', header: 'Payment #', render: (r) => <span className="text-sm font-medium">{r.number}</span> },
    { key: 'partner', header: 'Partner', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.partner}</span> },
    { key: 'date', header: 'Date', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'amount', header: 'Amount', render: (r) => <span className="text-sm font-bold">${r.amount.toLocaleString()}</span> },
    { key: 'method', header: 'Method', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.method}</span> },
    { key: 'type', header: 'Type', hideOnMobile: true, render: (r) => <Badge variant="outline" className={cn('text-xs', typeColors[r.type])}>{r.type}</Badge> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Payments"
      description={`${payments.length} payments`}
      addLabel="New Payment"
      addFields={[
        { name: 'partner', label: 'Partner', placeholder: 'Acme Corp' },
        { name: 'amount', label: 'Amount', placeholder: '1500', type: 'number' },
        { name: 'method', label: 'Method', placeholder: 'Bank Transfer' },
      ]}
    >
      <DataTable
        data={payments}
        columns={columns}
        searchKeys={['number', 'partner', 'method']}
        searchPlaceholder="Search payments..."
        filterOptions={[
          { label: 'All Status', value: 'status', options: ['Pending', 'Validated', 'Cancelled'].map(s => ({ label: s, value: s })) },
          { label: 'All Types', value: 'type', options: ['Inbound', 'Outbound'].map(s => ({ label: s, value: s })) },
        ]}
        emptyIcon={<CreditCard className="h-7 w-7 text-muted-foreground" />}
      />
    </ModulePageTemplate>
  );
}
