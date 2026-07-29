import { LayoutTemplate } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { forms } from '@/data/website';
import type { FormBuilder } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Active: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Inactive: 'bg-muted text-muted-foreground',
};

export function FormsPage() {
  const columns: Column<FormBuilder>[] = [
    { key: 'name', header: 'Form', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'submissions', header: 'Submissions', render: (r) => <span className="text-sm font-bold">{r.submissions}</span> },
    { key: 'fields', header: 'Fields', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.fields} fields</span> },
    { key: 'updatedAt', header: 'Updated', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];
  return (
    <ModulePageTemplate title="Forms" description={`${forms.length} forms`} addLabel="New Form" addFields={[{ name: 'name', label: 'Form Name', placeholder: 'Contact Form' }]}>
      <DataTable data={forms} columns={columns} searchKeys={['name']} searchPlaceholder="Search forms..." emptyIcon={<LayoutTemplate className="h-7 w-7 text-muted-foreground" />} />
    </ModulePageTemplate>
  );
}
