import { Activity } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { auditLogs } from '@/data/admin';
import type { AuditLog } from '@/types/erp';

export function AuditLogsPage() {
  const columns: Column<AuditLog>[] = [
    { key: 'user', header: 'User', render: (r) => <span className="text-sm font-medium">{r.user}</span> },
    { key: 'action', header: 'Action', render: (r) => <span className="text-sm">{r.action}</span> },
    { key: 'module', header: 'Module', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.module}</span> },
    { key: 'ip', header: 'IP Address', hideOnTablet: true, render: (r) => <span className="text-xs font-mono text-muted-foreground">{r.ip}</span> },
    { key: 'details', header: 'Details', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.details}</span> },
    { key: 'timestamp', header: 'Time', render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span> },
  ];
  return (
    <ModulePageTemplate title="Audit Logs" description={`${auditLogs.length} log entries`} addLabel="Export Logs" addFields={[]}>
      <DataTable data={auditLogs} columns={columns} searchKeys={['user', 'action', 'module']} searchPlaceholder="Search audit logs..." emptyIcon={<Activity className="h-7 w-7 text-muted-foreground" />} />
    </ModulePageTemplate>
  );
}
