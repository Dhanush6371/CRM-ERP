import { useState } from 'react';
import { Boxes, Package, Warehouse as WarehouseIcon } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { stockItems } from '@/data/inventory';
import type { StockItem } from '@/types/erp';
import { cn } from '@/lib/utils';

export function InventoryStockPage() {
  const [selected, setSelected] = useState<StockItem | null>(null);

  const columns: Column<StockItem>[] = [
    { key: 'product', header: 'Product', render: (r) => <span className="text-sm font-medium">{r.product}</span> },
    { key: 'sku', header: 'SKU', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.sku}</span> },
    { key: 'warehouse', header: 'Warehouse', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.warehouse}</span> },
    { key: 'quantity', header: 'Quantity', render: (r) => <span className="text-sm font-medium">{r.quantity} {r.unit}</span> },
    { key: 'reserved', header: 'Reserved', hideOnMobile: true, render: (r) => <span className="text-sm text-amber-600 dark:text-amber-400">{r.reserved} {r.unit}</span> },
    {
      key: 'available',
      header: 'Available',
      render: (r) => {
        const low = r.available < 50;
        return <span className={cn('text-sm font-bold', low && 'text-rose-600 dark:text-rose-400')}>{r.available} {r.unit}</span>;
      },
    },
  ];

  return (
    <ModulePageTemplate
      title="Stock Levels"
      description={`${stockItems.length} stock items across warehouses`}
      addLabel="New Stock Item"
      addFields={[
        { name: 'product', label: 'Product', placeholder: 'Laptop Pro 15' },
        { name: 'sku', label: 'SKU', placeholder: 'SKU-00001' },
        { name: 'warehouse', label: 'Warehouse', placeholder: 'New York Warehouse' },
        { name: 'quantity', label: 'Quantity', placeholder: '100', type: 'number' },
      ]}
    >
      <DataTable
        data={stockItems}
        columns={columns}
        searchKeys={['product', 'sku', 'warehouse']}
        searchPlaceholder="Search stock items..."
        filterOptions={[
          { label: 'All Warehouses', value: 'warehouse', options: Array.from(new Set(stockItems.map(s => s.warehouse))).map(w => ({ label: w, value: w })) },
        ]}
        onRowClick={setSelected}
        emptyIcon={<Boxes className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.product ?? ''}
        subtitle={selected?.sku}
        highlightField={selected ? { label: 'Available', value: `${selected.available} ${selected.unit}` } : undefined}
        fields={selected ? [
          { label: 'SKU', value: selected.sku, icon: <Package className="h-4 w-4" /> },
          { label: 'Warehouse', value: selected.warehouse, icon: <WarehouseIcon className="h-4 w-4" /> },
          { label: 'Total Quantity', value: `${selected.quantity} ${selected.unit}` },
          { label: 'Reserved', value: `${selected.reserved} ${selected.unit}` },
          { label: 'Available', value: `${selected.available} ${selected.unit}` },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
