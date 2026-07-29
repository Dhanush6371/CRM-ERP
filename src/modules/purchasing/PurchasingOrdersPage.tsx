import { useState } from 'react';
import { ShoppingCart, Building2, Calendar, CalendarClock, DollarSign } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { purchaseOrders } from '@/data/purchasing';
import type { PurchaseOrder } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Draft: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
  Sent: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Confirmed: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  Received: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Cancelled: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function PurchasingOrdersPage() {
  const [selected, setSelected] = useState<PurchaseOrder | null>(null);

  const columns: Column<PurchaseOrder>[] = [
    { key: 'number', header: 'PO Number', render: (r) => <span className="text-sm font-medium">{r.number}</span> },
    { key: 'vendor', header: 'Vendor', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.vendor}</span> },
    { key: 'date', header: 'Date', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'expected', header: 'Expected', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.expected).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'total', header: 'Total', render: (r) => <span className="text-sm font-bold">${(r.total / 1000).toFixed(1)}k</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Purchase Orders"
      description={`${purchaseOrders.length} purchase orders`}
      addLabel="New Purchase Order"
      addFields={[
        { name: 'number', label: 'PO Number', placeholder: 'PO-2024-0001' },
        { name: 'vendor', label: 'Vendor', placeholder: 'Acme Corp' },
        { name: 'expected', label: 'Expected Date', placeholder: '2024-12-31', type: 'date' },
        { name: 'total', label: 'Total ($)', placeholder: '50000', type: 'number' },
      ]}
    >
      <DataTable
        data={purchaseOrders}
        columns={columns}
        searchKeys={['number', 'vendor']}
        searchPlaceholder="Search purchase orders..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Draft', 'Sent', 'Confirmed', 'Received', 'Cancelled'].map(s => ({ label: s, value: s })) }]}
        onRowClick={setSelected}
        emptyIcon={<ShoppingCart className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No purchase orders found"
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.number ?? ''}
        subtitle={selected?.vendor}
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Total', value: `$${selected.total.toLocaleString()}` } : undefined}
        fields={selected ? [
          { label: 'Vendor', value: selected.vendor, icon: <Building2 className="h-4 w-4" /> },
          { label: 'Order Date', value: new Date(selected.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'Expected Date', value: new Date(selected.expected).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <CalendarClock className="h-4 w-4" /> },
          { label: 'Total', value: `$${selected.total.toLocaleString()}`, icon: <DollarSign className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
