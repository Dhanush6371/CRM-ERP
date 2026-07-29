import { useState } from 'react';
import { Briefcase, User, Calendar, DollarSign, TrendingUp } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { projects } from '@/data/projects';
import type { Project } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Planning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  'In Progress': 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  'On Hold': 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  Completed: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Cancelled: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
};

export function ProjectsPage() {
  const [selected, setSelected] = useState<Project | null>(null);

  const columns: Column<Project>[] = [
    { key: 'name', header: 'Project', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'client', header: 'Client', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.client}</span> },
    { key: 'manager', header: 'Manager', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.manager}</span> },
    {
      key: 'progress',
      header: 'Progress',
      render: (r) => (
        <div className="flex items-center gap-2">
          <div className="h-2 w-20 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary" style={{ width: `${r.progress}%` }} />
          </div>
          <span className="text-xs text-muted-foreground">{r.progress}%</span>
        </div>
      ),
    },
    { key: 'budget', header: 'Budget', hideOnTablet: true, render: (r) => <span className="text-sm font-bold">${(r.budget / 1000).toFixed(0)}k</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Projects"
      description={`${projects.length} projects`}
      addLabel="New Project"
      addFields={[
        { name: 'name', label: 'Project Name', placeholder: 'Website Redesign' },
        { name: 'client', label: 'Client', placeholder: 'Acme Corp' },
        { name: 'manager', label: 'Manager', placeholder: 'Alex Morgan' },
        { name: 'budget', label: 'Budget ($)', placeholder: '100000', type: 'number' },
      ]}
    >
      <DataTable
        data={projects}
        columns={columns}
        searchKeys={['name', 'client', 'manager']}
        searchPlaceholder="Search projects..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Planning', 'In Progress', 'On Hold', 'Completed', 'Cancelled'].map(s => ({ label: s, value: s })) }]}
        onRowClick={setSelected}
        emptyIcon={<Briefcase className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No projects found"
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected?.client}
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Budget', value: `$${selected.budget.toLocaleString()}` } : undefined}
        fields={selected ? [
          { label: 'Manager', value: selected.manager, icon: <User className="h-4 w-4" /> },
          { label: 'Progress', value: `${selected.progress}%`, icon: <TrendingUp className="h-4 w-4" /> },
          { label: 'Spent', value: `$${selected.spent.toLocaleString()}`, icon: <DollarSign className="h-4 w-4" /> },
          { label: 'Start Date', value: new Date(selected.startDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'End Date', value: new Date(selected.endDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
