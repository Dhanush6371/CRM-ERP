import { useState } from 'react';
import { ShoppingCart, Calendar, User } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { quotations } from '@/data/sales';
import type { Quotation } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Draft: 'bg-muted text-muted-foreground',
  Sent: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Accepted: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Expired: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Refused: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function QuotationsPage() {
  const [selected, setSelected] = useState<Quotation | null>(null);

  const columns: Column<Quotation>[] = [
    { key: 'number', header: 'Number', render: (r) => <span className="text-sm font-medium">{r.number}</span> },
    { key: 'customer', header: 'Customer', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.customer}</span> },
    { key: 'date', header: 'Date', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'validUntil', header: 'Valid Until', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.validUntil).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'total', header: 'Total', render: (r) => <span className="text-sm font-bold">${(r.total / 1000).toFixed(0)}k</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Quotations"
      description={`${quotations.length} quotations`}
      addLabel="New Quotation"
      addFields={[
        { name: 'customer', label: 'Customer', placeholder: 'Acme Corp' },
        { name: 'validUntil', label: 'Valid Until', type: 'date' },
      ]}
    >
      <DataTable
        data={quotations}
        columns={columns}
        searchKeys={['number', 'customer']}
        searchPlaceholder="Search quotations..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Draft', 'Sent', 'Accepted', 'Expired', 'Refused'].map(s => ({ label: s, value: s })) }]}
        onRowClick={setSelected}
        emptyIcon={<ShoppingCart className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.number ?? ''}
        subtitle={selected?.customer}
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Total Amount', value: `$${selected.total.toLocaleString()}` } : undefined}
        fields={selected ? [
          { label: 'Customer', value: selected.customer, icon: <User className="h-4 w-4" /> },
          { label: 'Date', value: new Date(selected.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'Valid Until', value: new Date(selected.validUntil).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
