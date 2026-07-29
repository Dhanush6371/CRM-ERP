import { useState } from 'react';
import { CalendarDays, User, Calendar } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { leaveRequests } from '@/data/hr';
import type { LeaveRequest } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Pending: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Approved: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Refused: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function LeavePage() {
  const [selected] = useState<LeaveRequest | null>(null);

  const columns: Column<LeaveRequest>[] = [
    { key: 'employee', header: 'Employee', render: (r) => <span className="text-sm font-medium">{r.employee}</span> },
    { key: 'type', header: 'Type', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.type}</span> },
    { key: 'startDate', header: 'Start Date', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'endDate', header: 'End Date', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'days', header: 'Days', render: (r) => <span className="text-sm font-bold">{r.days}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Leave Management"
      description={`${leaveRequests.length} leave requests`}
      addLabel="New Leave Request"
      addFields={[
        { name: 'employee', label: 'Employee', placeholder: 'Alex Morgan' },
        { name: 'type', label: 'Leave Type', placeholder: 'Annual' },
        { name: 'startDate', label: 'Start Date', placeholder: '2024-12-31', type: 'date' },
        { name: 'endDate', label: 'End Date', placeholder: '2025-01-05', type: 'date' },
      ]}
    >
      <DataTable
        data={leaveRequests}
        columns={columns}
        searchKeys={['employee', 'type', 'status']}
        searchPlaceholder="Search leave requests..."
        filterOptions={[
          { label: 'All Status', value: 'status', options: ['Pending', 'Approved', 'Refused'].map(s => ({ label: s, value: s })) },
          { label: 'All Types', value: 'type', options: ['Annual', 'Sick', 'Personal', 'Maternity', 'Unpaid'].map(s => ({ label: s, value: s })) },
        ]}
        emptyIcon={<CalendarDays className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No leave requests found"
      />
    </ModulePageTemplate>
  );
}
