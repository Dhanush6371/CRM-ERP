import { useState } from 'react';
import { CalendarCheck, User, Calendar, Clock } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { attendanceRecords } from '@/data/hr';
import type { AttendanceRecord } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Present: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Late: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Absent: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  Remote: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
};

export function AttendancePage() {
  const [selected] = useState<AttendanceRecord | null>(null);

  const columns: Column<AttendanceRecord>[] = [
    { key: 'employee', header: 'Employee', render: (r) => <span className="text-sm font-medium">{r.employee}</span> },
    { key: 'date', header: 'Date', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'checkIn', header: 'Check In', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.checkIn}</span> },
    { key: 'checkOut', header: 'Check Out', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.checkOut}</span> },
    { key: 'hours', header: 'Hours', render: (r) => <span className="text-sm font-bold">{r.hours}h</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Attendance"
      description={`${attendanceRecords.length} attendance records`}
      addLabel="New Record"
      addFields={[
        { name: 'employee', label: 'Employee', placeholder: 'Alex Morgan' },
        { name: 'date', label: 'Date', placeholder: '2024-12-31', type: 'date' },
        { name: 'checkIn', label: 'Check In', placeholder: '09:00', type: 'time' },
        { name: 'checkOut', label: 'Check Out', placeholder: '17:00', type: 'time' },
      ]}
    >
      <DataTable
        data={attendanceRecords}
        columns={columns}
        searchKeys={['employee', 'status']}
        searchPlaceholder="Search attendance..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Present', 'Late', 'Absent', 'Remote'].map(s => ({ label: s, value: s })) }]}
        emptyIcon={<CalendarCheck className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No attendance records found"
      />
    </ModulePageTemplate>
  );
}
