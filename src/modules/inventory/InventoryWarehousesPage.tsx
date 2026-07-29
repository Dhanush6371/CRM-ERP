import { useState } from 'react';
import { Warehouse, MapPin, User, Boxes } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { warehouses } from '@/data/inventory';
import type { Warehouse as WarehouseType } from '@/types/erp';
import { cn } from '@/lib/utils';

export function InventoryWarehousesPage() {
  const [selected, setSelected] = useState<WarehouseType | null>(null);

  const columns: Column<WarehouseType>[] = [
    { key: 'name', header: 'Warehouse', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'code', header: 'Code', hideOnMobile: true, render: (r) => <Badge variant="outline" className="text-xs">{r.code}</Badge> },
    { key: 'location', header: 'Location', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.location}</span> },
    {
      key: 'capacity',
      header: 'Capacity',
      hideOnTablet: true,
      render: (r) => {
        const pct = Math.min(100, Math.round((r.used / r.capacity) * 100));
        const color = pct > 85 ? 'bg-rose-500' : pct > 60 ? 'bg-amber-500' : 'bg-emerald-500';
        return (
          <div className="flex items-center gap-2">
            <div className="h-2 w-24 rounded-full bg-muted">
              <div className={cn('h-2 rounded-full', color)} style={{ width: `${pct}%` }} />
            </div>
            <span className="text-xs text-muted-foreground">{pct}%</span>
          </div>
        );
      },
    },
    { key: 'used', header: 'Used', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.used.toLocaleString()} / {r.capacity.toLocaleString()}</span> },
    { key: 'manager', header: 'Manager', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.manager}</span> },
  ];

  return (
    <ModulePageTemplate
      title="Warehouses"
      description={`${warehouses.length} warehouses`}
      addLabel="New Warehouse"
      addFields={[
        { name: 'name', label: 'Warehouse Name', placeholder: 'New York Warehouse' },
        { name: 'code', label: 'Code', placeholder: 'WH09' },
        { name: 'location', label: 'Location', placeholder: 'New York, NY' },
        { name: 'capacity', label: 'Capacity', placeholder: '20000', type: 'number' },
        { name: 'manager', label: 'Manager', placeholder: 'John Doe' },
      ]}
    >
      <DataTable
        data={warehouses}
        columns={columns}
        searchKeys={['name', 'code', 'location', 'manager']}
        searchPlaceholder="Search warehouses..."
        onRowClick={setSelected}
        emptyIcon={<Warehouse className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected?.code}
        highlightField={selected ? { label: 'Capacity Utilization', value: `${Math.round((selected.used / selected.capacity) * 100)}%` } : undefined}
        fields={selected ? [
          { label: 'Code', value: selected.code },
          { label: 'Location', value: selected.location, icon: <MapPin className="h-4 w-4" /> },
          { label: 'Manager', value: selected.manager, icon: <User className="h-4 w-4" /> },
          { label: 'Used', value: `${selected.used.toLocaleString()} units`, icon: <Boxes className="h-4 w-4" /> },
          { label: 'Total Capacity', value: `${selected.capacity.toLocaleString()} units` },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
