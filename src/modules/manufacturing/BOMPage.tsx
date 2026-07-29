import { ClipboardList } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { billOfMaterials } from '@/data/manufacturing';
import type { BillOfMaterials } from '@/types/erp';
import { cn } from '@/lib/utils';

const unitColors: Record<string, string> = {
  pcs: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  set: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  box: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
};

export function BOMPage() {
  const columns: Column<BillOfMaterials>[] = [
    { key: 'product', header: 'Product', render: (r) => <span className="text-sm font-medium">{r.product}</span> },
    { key: 'components', header: 'Components', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.components} items</span> },
    { key: 'totalCost', header: 'Total Cost', render: (r) => <span className="text-sm font-bold">${r.totalCost.toLocaleString()}</span> },
    { key: 'unit', header: 'Unit', hideOnTablet: true, render: (r) => <Badge variant="outline" className={cn('text-xs', unitColors[r.unit])}>{r.unit}</Badge> },
    { key: 'version', header: 'Version', render: (r) => <span className="text-sm text-muted-foreground">{r.version}</span> },
  ];

  return (
    <ModulePageTemplate
      title="Bill of Materials"
      description={`${billOfMaterials.length} bills of materials`}
      addLabel="New BOM"
      addFields={[
        { name: 'product', label: 'Product', placeholder: 'Widget A' },
        { name: 'components', label: 'Components', placeholder: '5', type: 'number' },
        { name: 'totalCost', label: 'Total Cost', placeholder: '500', type: 'number' },
        { name: 'unit', label: 'Unit', placeholder: 'pcs' },
      ]}
    >
      <DataTable
        data={billOfMaterials}
        columns={columns}
        searchKeys={['product', 'version']}
        searchPlaceholder="Search BOMs..."
        emptyIcon={<ClipboardList className="h-7 w-7 text-muted-foreground" />}
      />
    </ModulePageTemplate>
  );
}
