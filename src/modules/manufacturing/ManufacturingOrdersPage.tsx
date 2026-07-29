import { useState } from 'react';
import { Factory, Calendar, Package, Settings } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { manufacturingOrders } from '@/data/manufacturing';
import type { ManufacturingOrder } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Planned: 'bg-muted text-muted-foreground',
  'In Progress': 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Done: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Cancelled: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function ManufacturingOrdersPage() {
  const [selected, setSelected] = useState<ManufacturingOrder | null>(null);

  const columns: Column<ManufacturingOrder>[] = [
    { key: 'number', header: 'Order #', render: (r) => <span className="text-sm font-medium">{r.number}</span> },
    { key: 'product', header: 'Product', render: (r) => <span className="text-sm text-muted-foreground">{r.product}</span> },
    { key: 'quantity', header: 'Qty', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.quantity}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
    { key: 'workCenter', header: 'Work Center', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.workCenter}</span> },
    { key: 'startDate', header: 'Start', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'endDate', header: 'End', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
  ];

  return (
    <ModulePageTemplate
      title="Manufacturing Orders"
      description={`${manufacturingOrders.length} manufacturing orders`}
      addLabel="New Order"
      addFields={[
        { name: 'product', label: 'Product', placeholder: 'Widget A' },
        { name: 'quantity', label: 'Quantity', placeholder: '100', type: 'number' },
        { name: 'workCenter', label: 'Work Center', placeholder: 'Assembly Line A' },
      ]}
    >
      <DataTable
        data={manufacturingOrders}
        columns={columns}
        searchKeys={['number', 'product', 'workCenter']}
        searchPlaceholder="Search manufacturing orders..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Planned', 'In Progress', 'Done', 'Cancelled'].map(s => ({ label: s, value: s })) }]}
        onRowClick={setSelected}
        emptyIcon={<Factory className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.number ?? ''}
        subtitle={selected?.product}
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Quantity', value: `${selected.quantity} units` } : undefined}
        fields={selected ? [
          { label: 'Product', value: selected.product, icon: <Package className="h-4 w-4" /> },
          { label: 'Work Center', value: selected.workCenter, icon: <Settings className="h-4 w-4" /> },
          { label: 'Start Date', value: new Date(selected.startDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'End Date', value: new Date(selected.endDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
