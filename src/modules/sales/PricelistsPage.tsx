import { useState } from 'react';
import { Tag, Calendar, Percent } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { pricelists } from '@/data/sales';
import type { Pricelist } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Active: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Expired: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  Draft: 'bg-muted text-muted-foreground',
};

export function PricelistsPage() {
  const [selected, setSelected] = useState<Pricelist | null>(null);

  const columns: Column<Pricelist>[] = [
    { key: 'name', header: 'Name', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'currency', header: 'Currency', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.currency}</span> },
    { key: 'discount', header: 'Discount', render: (r) => <span className="text-sm font-bold">{r.discount}%</span> },
    { key: 'validFrom', header: 'Valid From', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.validFrom).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'validUntil', header: 'Valid Until', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.validUntil).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Pricelists"
      description={`${pricelists.length} pricing configurations`}
      addLabel="New Pricelist"
      addFields={[
        { name: 'name', label: 'Name', placeholder: 'Standard Price List' },
        { name: 'currency', label: 'Currency', placeholder: 'USD' },
        { name: 'discount', label: 'Discount (%)', placeholder: '10', type: 'number' },
      ]}
    >
      <DataTable
        data={pricelists}
        columns={columns}
        searchKeys={['name']}
        searchPlaceholder="Search pricelists..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Active', 'Expired', 'Draft'].map(s => ({ label: s, value: s })) }]}
        onRowClick={setSelected}
        emptyIcon={<Tag className="h-7 w-7 text-muted-foreground" />}
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.name ?? ''}
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Discount', value: `${selected.discount}%` } : undefined}
        fields={selected ? [
          { label: 'Currency', value: selected.currency, icon: <Tag className="h-4 w-4" /> },
          { label: 'Valid From', value: new Date(selected.validFrom).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'Valid Until', value: new Date(selected.validUntil).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'Discount', value: `${selected.discount}%`, icon: <Percent className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
