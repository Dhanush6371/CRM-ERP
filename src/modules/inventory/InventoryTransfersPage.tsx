import { useState } from 'react';
import { ArrowLeftRight, ArrowRight, Calendar, Package } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { transfers } from '@/data/inventory';
import type { Transfer } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Draft: 'bg-muted text-muted-foreground',
  Waiting: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Ready: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Done: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
};

export function InventoryTransfersPage() {
  const [selected, setSelected] = useState<Transfer | null>(null);

  const columns: Column<Transfer>[] = [
    { key: 'number', header: 'Transfer #', render: (r) => <span className="text-sm font-medium">{r.number}</span> },
    { key: 'from', header: 'From', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.from}</span> },
    {
      key: 'to',
      header: 'To',
      hideOnMobile: true,
      render: (r) => (
        <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
          <ArrowRight className="h-3 w-3" />
          {r.to}
        </span>
      ),
    },
    { key: 'product', header: 'Product', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.product}</span> },
    { key: 'quantity', header: 'Qty', hideOnTablet: true, render: (r) => <span className="text-sm font-medium">{r.quantity}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
    { key: 'date', header: 'Date', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
  ];

  return (
    <ModulePageTemplate
      title="Stock Transfers"
      description={`${transfers.length} stock transfers`}
      addLabel="New Transfer"
      addFields={[
        { name: 'from', label: 'From Warehouse', placeholder: 'New York Warehouse' },
        { name: 'to', label: 'To Warehouse', placeholder: 'Los Angeles Warehouse' },
        { name: 'product', label: 'Product', placeholder: 'Laptop Pro 15' },
        { name: 'quantity', label: 'Quantity', placeholder: '50', type: 'number' },
      ]}
    >
      <DataTable
        data={transfers}
        columns={columns}
        searchKeys={['number', 'from', 'to', 'product']}
        searchPlaceholder="Search transfers..."
        filterOptions={[
          { label: 'All Status', value: 'status', options: ['Draft', 'Waiting', 'Ready', 'Done'].map(s => ({ label: s, value: s })) },
        ]}
        onRowClick={setSelected}
        emptyIcon={<ArrowLeftRight className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.number ?? ''}
        subtitle={selected?.product}
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Quantity', value: String(selected.quantity) } : undefined}
        fields={selected ? [
          { label: 'From', value: selected.from, icon: <ArrowRight className="h-4 w-4" /> },
          { label: 'To', value: selected.to },
          { label: 'Product', value: selected.product, icon: <Package className="h-4 w-4" /> },
          { label: 'Date', value: new Date(selected.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
