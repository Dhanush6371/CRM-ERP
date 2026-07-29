import { useState } from 'react';
import { Megaphone, Calendar, DollarSign } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { campaigns } from '@/data/marketing';
import type { Campaign } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Draft: 'bg-muted text-muted-foreground',
  Running: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Paused: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Completed: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
};
const channelColors: Record<string, string> = {
  Email: 'bg-primary/10 text-primary',
  Social: 'bg-chart-4/10 text-chart-4',
  SMS: 'bg-success/10 text-success',
  Web: 'bg-warning/10 text-warning',
};

export function CampaignsPage() {
  const [selected, setSelected] = useState<Campaign | null>(null);
  const columns: Column<Campaign>[] = [
    { key: 'name', header: 'Campaign', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'channel', header: 'Channel', render: (r) => <Badge variant="outline" className={cn('text-xs', channelColors[r.channel])}>{r.channel}</Badge> },
    { key: 'budget', header: 'Budget', hideOnMobile: true, render: (r) => <span className="text-sm font-bold">${(r.budget / 1000).toFixed(0)}k</span> },
    { key: 'reach', header: 'Reach', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.reach.toLocaleString()}</span> },
    { key: 'conversions', header: 'Conversions', hideOnMobile: true, render: (r) => <span className="text-sm font-medium text-success">{r.conversions.toLocaleString()}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];
  return (
    <ModulePageTemplate title="Campaigns" description={`${campaigns.length} marketing campaigns`} addLabel="New Campaign" addFields={[{ name: 'name', label: 'Campaign Name', placeholder: 'Summer Sale' }, { name: 'budget', label: 'Budget ($)', type: 'number', placeholder: '50000' }]}>
      <DataTable data={campaigns} columns={columns} searchKeys={['name']} searchPlaceholder="Search campaigns..." filterOptions={[{ label: 'All Status', value: 'status', options: ['Draft', 'Running', 'Paused', 'Completed'].map(s => ({ label: s, value: s })) }, { label: 'All Channels', value: 'channel', options: ['Email', 'Social', 'SMS', 'Web'].map(s => ({ label: s, value: s })) }]} onRowClick={setSelected} emptyIcon={<Megaphone className="h-7 w-7 text-muted-foreground" />} />
      <DetailDrawer open={!!selected} onOpenChange={(o) => !o && setSelected(null)} title={selected?.name ?? ''} badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined} highlightField={selected ? { label: 'Budget', value: `$${selected.budget.toLocaleString()}` } : undefined} fields={selected ? [{ label: 'Channel', value: selected.channel }, { label: 'Spent', value: `$${selected.spent.toLocaleString()}`, icon: <DollarSign className="h-4 w-4" /> }, { label: 'Reach', value: selected.reach.toLocaleString() }, { label: 'Conversions', value: selected.conversions.toLocaleString() }, { label: 'Start Date', value: new Date(selected.startDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }), icon: <Calendar className="h-4 w-4" /> }] : []} />
    </ModulePageTemplate>
  );
}
