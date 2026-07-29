import { useState } from 'react';
import { Package, Building2, Calendar, Boxes } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { receipts } from '@/data/purchasing';
import type { Receipt } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Pending: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Partial: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Done: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
};

export function ReceiptsPage() {
  const [selected, setSelected] = useState<Receipt | null>(null);

  const columns: Column<Receipt>[] = [
    { key: 'number', header: 'Receipt #', render: (r) => <span className="text-sm font-medium">{r.number}</span> },
    { key: 'vendor', header: 'Vendor', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.vendor}</span> },
    { key: 'date', header: 'Date', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'items', header: 'Items', render: (r) => <span className="text-sm text-muted-foreground">{r.items}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Receipts"
      description={`${receipts.length} receipts`}
      addLabel="New Receipt"
      addFields={[
        { name: 'number', label: 'Receipt #', placeholder: 'RCPT-2024-0001' },
        { name: 'vendor', label: 'Vendor', placeholder: 'Acme Corp' },
        { name: 'date', label: 'Date', placeholder: '2024-12-31', type: 'date' },
        { name: 'items', label: 'Items', placeholder: '5', type: 'number' },
      ]}
    >
      <DataTable
        data={receipts}
        columns={columns}
        searchKeys={['number', 'vendor']}
        searchPlaceholder="Search receipts..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Pending', 'Partial', 'Done'].map(s => ({ label: s, value: s })) }]}
        onRowClick={setSelected}
        emptyIcon={<Package className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No receipts found"
      />
    </ModulePageTemplate>
  );
}
