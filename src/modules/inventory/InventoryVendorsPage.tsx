import { useState } from 'react';
import { Building2, Mail, Phone, Star, ShoppingBag, DollarSign } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { inventoryVendors } from '@/data/inventory';
import type { Vendor } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Active: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Inactive: 'bg-muted text-muted-foreground',
};

export function InventoryVendorsPage() {
  const [selected, setSelected] = useState<Vendor | null>(null);

  const columns: Column<Vendor>[] = [
    {
      key: 'name',
      header: 'Vendor',
      render: (r) => (
        <div className="flex items-center gap-3">
          <img src={r.avatar} alt={r.name} className="h-9 w-9 rounded-full" />
          <span className="text-sm font-medium">{r.name}</span>
        </div>
      ),
    },
    { key: 'email', header: 'Email', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.email}</span> },
    {
      key: 'rating',
      header: 'Rating',
      hideOnMobile: true,
      render: (r) => (
        <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {r.rating}
        </span>
      ),
    },
    { key: 'totalOrders', header: 'Orders', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.totalOrders}</span> },
    { key: 'totalSpent', header: 'Total Spent', hideOnTablet: true, render: (r) => <span className="text-sm font-bold">${(r.totalSpent / 1000).toFixed(0)}k</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Vendors"
      description={`${inventoryVendors.length} vendors`}
      addLabel="New Vendor"
      addFields={[
        { name: 'name', label: 'Vendor Name', placeholder: 'Acme Corp' },
        { name: 'email', label: 'Email', placeholder: 'procurement@acme.com', type: 'email' },
        { name: 'phone', label: 'Phone', placeholder: '+1 (555) 000-0000' },
      ]}
    >
      <DataTable
        data={inventoryVendors}
        columns={columns}
        searchKeys={['name', 'email']}
        searchPlaceholder="Search vendors..."
        filterOptions={[
          { label: 'All Status', value: 'status', options: ['Active', 'Inactive'].map(s => ({ label: s, value: s })) },
        ]}
        onRowClick={setSelected}
        emptyIcon={<Building2 className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected?.email}
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Total Spent', value: `$${selected.totalSpent.toLocaleString()}` } : undefined}
        fields={selected ? [
          { label: 'Email', value: selected.email, icon: <Mail className="h-4 w-4" /> },
          { label: 'Phone', value: selected.phone, icon: <Phone className="h-4 w-4" /> },
          { label: 'Rating', value: `${selected.rating} / 5`, icon: <Star className="h-4 w-4" /> },
          { label: 'Total Orders', value: String(selected.totalOrders), icon: <ShoppingBag className="h-4 w-4" /> },
          { label: 'Total Spent', value: `$${selected.totalSpent.toLocaleString()}`, icon: <DollarSign className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
