import { LifeBuoy } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { slas } from '@/data/helpdesk';
import type { SLA } from '@/types/erp';

export function SLAPage() {
  const columns: Column<SLA>[] = [
    { key: 'name', header: 'Policy', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'priority', header: 'Priority', render: (r) => <span className="text-sm">{r.priority}</span> },
    { key: 'responseTime', header: 'Response Time', render: (r) => <span className="text-sm font-medium">{r.responseTime}</span> },
    { key: 'resolutionTime', header: 'Resolution Time', render: (r) => <span className="text-sm font-medium">{r.resolutionTime}</span> },
    { key: 'tickets', header: 'Tickets', hideOnMobile: true, render: (r) => <span className="text-sm">{r.tickets}</span> },
    { key: 'compliance', header: 'Compliance', render: (r) => (
      <div className="flex items-center gap-2 min-w-[80px]">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div className={`h-full rounded-full ${r.compliance >= 90 ? 'bg-success' : r.compliance >= 75 ? 'bg-warning' : 'bg-destructive'}`} style={{ width: `${r.compliance}%` }} />
        </div>
        <span className="text-xs font-medium">{r.compliance}%</span>
      </div>
    )},
  ];
  return (
    <ModulePageTemplate title="SLA Policies" description={`${slas.length} service level agreements`} addLabel="New SLA" addFields={[{ name: 'name', label: 'Name', placeholder: 'Standard Support' }, { name: 'responseTime', label: 'Response Time', placeholder: '4h' }]}>
      <DataTable data={slas} columns={columns} searchKeys={['name']} searchPlaceholder="Search SLA policies..." emptyIcon={<LifeBuoy className="h-7 w-7 text-muted-foreground" />} />
    </ModulePageTemplate>
  );
}
