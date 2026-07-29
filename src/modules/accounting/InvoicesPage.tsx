import { useState } from 'react';
import { FileText, Calendar, User, DollarSign } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { invoices } from '@/data/accounting';
import type { Invoice } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Draft: 'bg-muted text-muted-foreground',
  Posted: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Paid: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Overdue: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  Cancelled: 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400',
};

export function InvoicesPage() {
  const [selected, setSelected] = useState<Invoice | null>(null);

  const columns: Column<Invoice>[] = [
    { key: 'number', header: 'Invoice #', render: (r) => <span className="text-sm font-medium">{r.number}</span> },
    { key: 'customer', header: 'Customer', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.customer}</span> },
    { key: 'date', header: 'Date', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'dueDate', header: 'Due', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'amount', header: 'Amount', render: (r) => <span className="text-sm font-bold">${r.amount.toLocaleString()}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Invoices"
      description={`${invoices.length} invoices`}
      addLabel="New Invoice"
      addFields={[
        { name: 'customer', label: 'Customer', placeholder: 'Acme Corp' },
        { name: 'amount', label: 'Amount', placeholder: '5000', type: 'number' },
        { name: 'dueDate', label: 'Due Date', type: 'date' },
      ]}
    >
      <DataTable
        data={invoices}
        columns={columns}
        searchKeys={['number', 'customer', 'status']}
        searchPlaceholder="Search invoices..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Draft', 'Posted', 'Paid', 'Overdue', 'Cancelled'].map(s => ({ label: s, value: s })) }]}
        onRowClick={setSelected}
        emptyIcon={<FileText className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.number ?? ''}
        subtitle={selected?.customer}
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Amount Due', value: `$${selected.amount.toLocaleString()}` } : undefined}
        fields={selected ? [
          { label: 'Customer', value: selected.customer, icon: <User className="h-4 w-4" /> },
          { label: 'Invoice Date', value: new Date(selected.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'Due Date', value: new Date(selected.dueDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'Amount', value: `$${selected.amount.toLocaleString()}`, icon: <DollarSign className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
