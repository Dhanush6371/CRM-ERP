import { useState } from 'react';
import { FileText, Building2, Calendar, CalendarClock, DollarSign } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { rfqs } from '@/data/purchasing';
import type { RFQ } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Draft: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
  Sent: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Received: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Accepted: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Refused: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function RFQsPage() {
  const [selected, setSelected] = useState<RFQ | null>(null);

  const columns: Column<RFQ>[] = [
    { key: 'number', header: 'RFQ Number', render: (r) => <span className="text-sm font-medium">{r.number}</span> },
    { key: 'vendor', header: 'Vendor', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.vendor}</span> },
    { key: 'date', header: 'Date', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'deadline', header: 'Deadline', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'total', header: 'Total', render: (r) => <span className="text-sm font-bold">${(r.total / 1000).toFixed(1)}k</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Request for Quotations"
      description={`${rfqs.length} quotations`}
      addLabel="New RFQ"
      addFields={[
        { name: 'number', label: 'RFQ Number', placeholder: 'RFQ-2024-0001' },
        { name: 'vendor', label: 'Vendor', placeholder: 'Acme Corp' },
        { name: 'deadline', label: 'Deadline', placeholder: '2024-12-31', type: 'date' },
        { name: 'total', label: 'Total ($)', placeholder: '50000', type: 'number' },
      ]}
    >
      <DataTable
        data={rfqs}
        columns={columns}
        searchKeys={['number', 'vendor']}
        searchPlaceholder="Search RFQs..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Draft', 'Sent', 'Received', 'Accepted', 'Refused'].map(s => ({ label: s, value: s })) }]}
        onRowClick={setSelected}
        emptyIcon={<FileText className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No RFQs found"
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
          { label: 'Date', value: new Date(selected.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'Deadline', value: new Date(selected.deadline).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <CalendarClock className="h-4 w-4" /> },
          { label: 'Total', value: `$${selected.total.toLocaleString()}`, icon: <DollarSign className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
