import { CalendarClock, Package, Calendar } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { productionPlans } from '@/data/manufacturing';
import type { ProductionPlan } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Planned: 'bg-muted text-muted-foreground',
  Confirmed: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  'In Progress': 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Done: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
};

export function ProductionPlanningPage() {
  const columns: Column<ProductionPlan>[] = [
    { key: 'product', header: 'Product', render: (r) => <span className="text-sm font-medium">{r.product}</span> },
    { key: 'quantity', header: 'Qty', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.quantity}</span> },
    { key: 'startDate', header: 'Start', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'endDate', header: 'End', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Production Planning"
      description={`${productionPlans.length} production plans`}
      addLabel="New Plan"
      addFields={[
        { name: 'product', label: 'Product', placeholder: 'Widget A' },
        { name: 'quantity', label: 'Quantity', placeholder: '500', type: 'number' },
        { name: 'startDate', label: 'Start Date', type: 'date' },
        { name: 'endDate', label: 'End Date', type: 'date' },
      ]}
    >
      <DataTable
        data={productionPlans}
        columns={columns}
        searchKeys={['product', 'status']}
        searchPlaceholder="Search production plans..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Planned', 'Confirmed', 'In Progress', 'Done'].map(s => ({ label: s, value: s })) }]}
        emptyIcon={<CalendarClock className="h-7 w-7 text-muted-foreground" />}
      />
    </ModulePageTemplate>
  );
}
