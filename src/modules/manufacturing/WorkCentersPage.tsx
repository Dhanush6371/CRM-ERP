import { useState } from 'react';
import { Settings, Gauge, DollarSign, Activity } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { workCenters } from '@/data/manufacturing';
import type { WorkCenter } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Available: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Busy: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Down: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function WorkCentersPage() {
  const [selected, setSelected] = useState<WorkCenter | null>(null);

  const columns: Column<WorkCenter>[] = [
    { key: 'name', header: 'Name', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'capacity', header: 'Capacity', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.capacity}/hr</span> },
    { key: 'efficiency', header: 'Efficiency', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.efficiency}%</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
    { key: 'costPerHour', header: 'Cost/Hr', render: (r) => <span className="text-sm font-bold">${r.costPerHour.toLocaleString()}</span> },
  ];

  return (
    <ModulePageTemplate
      title="Work Centers"
      description={`${workCenters.length} work centers`}
      addLabel="New Work Center"
      addFields={[
        { name: 'name', label: 'Name', placeholder: 'Assembly Line A' },
        { name: 'capacity', label: 'Capacity', placeholder: '500', type: 'number' },
        { name: 'costPerHour', label: 'Cost/Hour', placeholder: '150', type: 'number' },
      ]}
    >
      <DataTable
        data={workCenters}
        columns={columns}
        searchKeys={['name', 'status']}
        searchPlaceholder="Search work centers..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Available', 'Busy', 'Down'].map(s => ({ label: s, value: s })) }]}
        onRowClick={setSelected}
        emptyIcon={<Settings className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.name ?? ''}
        subtitle="Work Center"
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Cost per Hour', value: `$${selected.costPerHour.toLocaleString()}` } : undefined}
        fields={selected ? [
          { label: 'Capacity', value: `${selected.capacity} units/hr`, icon: <Activity className="h-4 w-4" /> },
          { label: 'Efficiency', value: `${selected.efficiency}%`, icon: <Gauge className="h-4 w-4" /> },
          { label: 'Cost per Hour', value: `$${selected.costPerHour.toLocaleString()}`, icon: <DollarSign className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
