import { useState } from 'react';
import { Folder, FolderTree, Package } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { inventoryCategories } from '@/data/inventory';
import type { Category } from '@/types/erp';
import { cn } from '@/lib/utils';

const parentColors: Record<string, string> = {
  None: 'bg-muted text-muted-foreground',
};

export function InventoryCategoriesPage() {
  const [selected, setSelected] = useState<Category | null>(null);

  const columns: Column<Category>[] = [
    { key: 'name', header: 'Category', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'parent', header: 'Parent', hideOnMobile: true, render: (r) => <Badge variant="outline" className={cn('text-xs', parentColors[r.parent] ?? 'bg-blue-500/10 text-blue-600 dark:text-blue-400')}>{r.parent}</Badge> },
    { key: 'products', header: 'Products', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.products}</span> },
    { key: 'description', header: 'Description', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.description}</span> },
  ];

  return (
    <ModulePageTemplate
      title="Categories"
      description={`${inventoryCategories.length} product categories`}
      addLabel="New Category"
      addFields={[
        { name: 'name', label: 'Category Name', placeholder: 'Electronics' },
        { name: 'parent', label: 'Parent Category', placeholder: 'None' },
        { name: 'description', label: 'Description', placeholder: 'Category description' },
      ]}
    >
      <DataTable
        data={inventoryCategories}
        columns={columns}
        searchKeys={['name', 'parent', 'description']}
        searchPlaceholder="Search categories..."
        filterOptions={[
          { label: 'All Parents', value: 'parent', options: Array.from(new Set(inventoryCategories.map(c => c.parent))).map(p => ({ label: p, value: p })) },
        ]}
        onRowClick={setSelected}
        emptyIcon={<Folder className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected?.description}
        badge={selected ? { text: selected.parent, className: parentColors[selected.parent] ?? 'bg-blue-500/10 text-blue-600 dark:text-blue-400' } : undefined}
        highlightField={selected ? { label: 'Products', value: String(selected.products) } : undefined}
        fields={selected ? [
          { label: 'Parent Category', value: selected.parent, icon: <FolderTree className="h-4 w-4" /> },
          { label: 'Description', value: selected.description },
          { label: 'Product Count', value: String(selected.products), icon: <Package className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
