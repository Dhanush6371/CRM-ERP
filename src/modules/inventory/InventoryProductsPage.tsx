import { useState } from 'react';
import { Package, Tag } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { products } from '@/data/sales';
import type { Product } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Available: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'Low Stock': 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  'Out of Stock': 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function InventoryProductsPage() {
  const [selected, setSelected] = useState<Product | null>(null);

  const columns: Column<Product>[] = [
    { key: 'name', header: 'Product', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'sku', header: 'SKU', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.sku}</span> },
    { key: 'category', header: 'Category', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.category}</span> },
    { key: 'price', header: 'Price', render: (r) => <span className="text-sm font-bold">${r.price}</span> },
    { key: 'stock', header: 'Stock', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.stock} {r.unit}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Products"
      description={`${products.length} products in catalog`}
      addLabel="New Product"
      addFields={[
        { name: 'name', label: 'Product Name', placeholder: 'Laptop Pro 15' },
        { name: 'sku', label: 'SKU', placeholder: 'SKU-00001' },
        { name: 'price', label: 'Price ($)', placeholder: '999', type: 'number' },
        { name: 'unit', label: 'Unit', placeholder: 'pcs' },
      ]}
    >
      <DataTable
        data={products}
        columns={columns}
        searchKeys={['name', 'sku', 'category']}
        searchPlaceholder="Search products..."
        filterOptions={[
          { label: 'All Categories', value: 'category', options: Array.from(new Set(products.map(p => p.category))).map(c => ({ label: c, value: c })) },
          { label: 'All Status', value: 'status', options: ['Available', 'Low Stock', 'Out of Stock'].map(s => ({ label: s, value: s })) },
        ]}
        onRowClick={setSelected}
        emptyIcon={<Package className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected?.sku}
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Price', value: `$${selected.price}` } : undefined}
        fields={selected ? [
          { label: 'SKU', value: selected.sku, icon: <Tag className="h-4 w-4" /> },
          { label: 'Category', value: selected.category },
          { label: 'Cost', value: `$${selected.cost}` },
          { label: 'Stock', value: `${selected.stock} ${selected.unit}` },
          { label: 'Margin', value: `${(((selected.price - selected.cost) / selected.price) * 100).toFixed(0)}%` },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
