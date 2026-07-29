import { useState } from 'react';
import { LifeBuoy, User, Calendar } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { tickets } from '@/data/helpdesk';
import type { Ticket } from '@/types/erp';
import { cn } from '@/lib/utils';

const priorityColors: Record<string, string> = {
  Urgent: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  High: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Medium: 'bg-primary/10 text-primary',
  Low: 'bg-muted text-muted-foreground',
};
const statusColors: Record<string, string> = {
  New: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  'In Progress': 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Resolved: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Closed: 'bg-muted text-muted-foreground',
};

export function TicketsPage() {
  const [selected, setSelected] = useState<Ticket | null>(null);
  const columns: Column<Ticket>[] = [
    { key: 'number', header: 'Ticket #', render: (r) => <span className="text-sm font-medium">{r.number}</span> },
    { key: 'subject', header: 'Subject', render: (r) => <span className="text-sm font-medium">{r.subject}</span> },
    { key: 'customer', header: 'Customer', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.customer}</span> },
    { key: 'priority', header: 'Priority', render: (r) => <Badge variant="outline" className={cn('text-xs', priorityColors[r.priority])}>{r.priority}</Badge> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
    { key: 'assignee', header: 'Assignee', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.assignee}</span> },
  ];
  return (
    <ModulePageTemplate title="Support Tickets" description={`${tickets.length} tickets`} addLabel="New Ticket" addFields={[{ name: 'subject', label: 'Subject', placeholder: 'Login issue' }, { name: 'customer', label: 'Customer', placeholder: 'Acme Corp' }]}>
      <DataTable data={tickets} columns={columns} searchKeys={['number', 'subject', 'customer']} searchPlaceholder="Search tickets..." filterOptions={[{ label: 'All Status', value: 'status', options: ['New', 'In Progress', 'Resolved', 'Closed'].map(s => ({ label: s, value: s })) }, { label: 'All Priority', value: 'priority', options: ['Low', 'Medium', 'High', 'Urgent'].map(s => ({ label: s, value: s })) }]} onRowClick={setSelected} emptyIcon={<LifeBuoy className="h-7 w-7 text-muted-foreground" />} />
      <DetailDrawer open={!!selected} onOpenChange={(o) => !o && setSelected(null)} title={selected?.number ?? ''} subtitle={selected?.subject} badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined} fields={selected ? [{ label: 'Customer', value: selected.customer, icon: <User className="h-4 w-4" /> }, { label: 'Priority', value: selected.priority }, { label: 'Assignee', value: selected.assignee }, { label: 'SLA', value: selected.sla }, { label: 'Created', value: new Date(selected.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }), icon: <Calendar className="h-4 w-4" /> }] : []} />
    </ModulePageTemplate>
  );
}
