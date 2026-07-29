import { Mail } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { emailCampaigns } from '@/data/marketing';
import type { EmailCampaign } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Draft: 'bg-muted text-muted-foreground',
  Scheduled: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Sent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Running: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
};

export function EmailMarketingPage() {
  const columns: Column<EmailCampaign>[] = [
    { key: 'name', header: 'Campaign', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'subject', header: 'Subject', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.subject}</span> },
    { key: 'recipients', header: 'Recipients', render: (r) => <span className="text-sm">{r.recipients.toLocaleString()}</span> },
    { key: 'opened', header: 'Opened', hideOnMobile: true, render: (r) => <span className="text-sm text-success">{r.opened.toLocaleString()} ({((r.opened / r.recipients) * 100).toFixed(0)}%)</span> },
    { key: 'clicked', header: 'Clicked', hideOnMobile: true, render: (r) => <span className="text-sm text-primary">{r.clicked.toLocaleString()}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];
  return (
    <ModulePageTemplate title="Email Marketing" description={`${emailCampaigns.length} email campaigns`} addLabel="New Email Campaign" addFields={[{ name: 'name', label: 'Name', placeholder: 'Weekly Newsletter' }, { name: 'subject', label: 'Subject', placeholder: 'Exclusive offer inside!' }]}>
      <DataTable data={emailCampaigns} columns={columns} searchKeys={['name', 'subject']} searchPlaceholder="Search email campaigns..." filterOptions={[{ label: 'All Status', value: 'status', options: ['Draft', 'Scheduled', 'Sent', 'Running'].map(s => ({ label: s, value: s })) }]} emptyIcon={<Mail className="h-7 w-7 text-muted-foreground" />} />
    </ModulePageTemplate>
  );
}
