import { MessageSquare } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { smsCampaigns } from '@/data/marketing';
import type { SMSCampaign } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Draft: 'bg-muted text-muted-foreground',
  Sent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Scheduled: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
};

export function SMSCampaignsPage() {
  const columns: Column<SMSCampaign>[] = [
    { key: 'name', header: 'Campaign', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'message', header: 'Message', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground truncate max-w-[200px] block">{r.message}</span> },
    { key: 'recipients', header: 'Recipients', render: (r) => <span className="text-sm">{r.recipients.toLocaleString()}</span> },
    { key: 'delivered', header: 'Delivered', hideOnMobile: true, render: (r) => <span className="text-sm text-success">{r.delivered.toLocaleString()}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
    { key: 'date', header: 'Date', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
  ];
  return (
    <ModulePageTemplate title="SMS Campaigns" description={`${smsCampaigns.length} SMS campaigns`} addLabel="New SMS Campaign" addFields={[{ name: 'name', label: 'Name', placeholder: 'Flash Sale Alert' }, { name: 'message', label: 'Message', placeholder: 'Flash sale! 24h only...' }]}>
      <DataTable data={smsCampaigns} columns={columns} searchKeys={['name']} searchPlaceholder="Search SMS campaigns..." emptyIcon={<MessageSquare className="h-7 w-7 text-muted-foreground" />} />
    </ModulePageTemplate>
  );
}
