import { useState } from 'react';
import { Clock, User, Briefcase, Calendar } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { timesheets } from '@/data/projects';
import type { Timesheet } from '@/types/erp';

export function TimesheetsPage() {
  const [selected] = useState<Timesheet | null>(null);

  const columns: Column<Timesheet>[] = [
    { key: 'employee', header: 'Employee', render: (r) => <span className="text-sm font-medium">{r.employee}</span> },
    { key: 'project', header: 'Project', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.project}</span> },
    { key: 'task', header: 'Task', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.task}</span> },
    { key: 'date', header: 'Date', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'hours', header: 'Hours', render: (r) => <span className="text-sm font-bold">{r.hours}h</span> },
    { key: 'description', header: 'Description', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground line-clamp-1">{r.description}</span> },
  ];

  return (
    <ModulePageTemplate
      title="Timesheets"
      description={`${timesheets.length} time entries`}
      addLabel="New Entry"
      addFields={[
        { name: 'employee', label: 'Employee', placeholder: 'Alex Morgan' },
        { name: 'project', label: 'Project', placeholder: 'Website Redesign' },
        { name: 'task', label: 'Task', placeholder: 'Frontend development' },
        { name: 'date', label: 'Date', placeholder: '2024-12-31', type: 'date' },
        { name: 'hours', label: 'Hours', placeholder: '8', type: 'number' },
      ]}
    >
      <DataTable
        data={timesheets}
        columns={columns}
        searchKeys={['employee', 'project', 'task']}
        searchPlaceholder="Search timesheets..."
        emptyIcon={<Clock className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No timesheets found"
      />
    </ModulePageTemplate>
  );
}
