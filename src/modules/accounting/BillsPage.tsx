import { useState } from 'react';
import { Receipt, Calendar, Building2, DollarSign } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { bills } from '@/data/accounting';
import type { Bill } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Draft: 'bg-muted text-muted-foreground',
  Posted: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Paid: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Overdue: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function BillsPage() {
  const [selected, setSelected] = useState<Bill | null>(null);

  const columns: Column<Bill>[] = [
    { key: 'number', header: 'Bill #', render: (r) => <span className="text-sm font-medium">{r.number}</span> },
    { key: 'vendor', header: 'Vendor', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.vendor}</span> },
    { key: 'date', header: 'Date', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'dueDate', header: 'Due', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'amount', header: 'Amount', render: (r) => <span className="text-sm font-bold">${r.amount.toLocaleString()}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Bills"
      description={`${bills.length} bills`}
      addLabel="New Bill"
      addFields={[
        { name: 'vendor', label: 'Vendor', placeholder: 'Supplier Inc' },
        { name: 'amount', label: 'Amount', placeholder: '2000', type: 'number' },
        { name: 'dueDate', label: 'Due Date', type: 'date' },
      ]}
    >
      <DataTable
        data={bills}
        columns={columns}
        searchKeys={['number', 'vendor', 'status']}
        searchPlaceholder="Search bills..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Draft', 'Posted', 'Paid', 'Overdue'].map(s => ({ label: s, value: s })) }]}
        onRowClick={setSelected}
        emptyIcon={<Receipt className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.number ?? ''}
        subtitle={selected?.vendor}
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Amount Due', value: `$${selected.amount.toLocaleString()}` } : undefined}
        fields={selected ? [
          { label: 'Vendor', value: selected.vendor, icon: <Building2 className="h-4 w-4" /> },
          { label: 'Bill Date', value: new Date(selected.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'Due Date', value: new Date(selected.dueDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'Amount', value: `$${selected.amount.toLocaleString()}`, icon: <DollarSign className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
