import { useState } from 'react';
import { Briefcase, User, Calendar, TrendingUp } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { opportunities } from '@/data/sales';
import type { Opportunity } from '@/types/erp';
import { cn } from '@/lib/utils';

const stageColors: Record<string, string> = {
  New: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Qualified: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  Proposal: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
  Negotiation: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Won: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Lost: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function OpportunitiesPage() {
  const [selected, setSelected] = useState<Opportunity | null>(null);

  const columns: Column<Opportunity>[] = [
    { key: 'name', header: 'Opportunity', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'customer', header: 'Customer', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.customer}</span> },
    { key: 'value', header: 'Value', render: (r) => <span className="text-sm font-bold">${(r.value / 1000).toFixed(0)}k</span> },
    { key: 'stage', header: 'Stage', render: (r) => <Badge variant="outline" className={cn('text-xs', stageColors[r.stage])}>{r.stage}</Badge> },
    { key: 'probability', header: 'Probability', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.probability}%</span> },
    { key: 'owner', header: 'Owner', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.owner}</span> },
  ];

  return (
    <ModulePageTemplate
      title="Opportunities"
      description={`${opportunities.length} sales opportunities`}
      addLabel="New Opportunity"
      addFields={[
        { name: 'name', label: 'Opportunity Name', placeholder: 'Acme Corp — Platform Deal' },
        { name: 'customer', label: 'Customer', placeholder: 'Acme Corp' },
        { name: 'value', label: 'Value ($)', placeholder: '50000', type: 'number' },
        { name: 'owner', label: 'Owner', placeholder: 'Alex Morgan' },
      ]}
    >
      <DataTable
        data={opportunities}
        columns={columns}
        searchKeys={['name', 'customer', 'owner']}
        searchPlaceholder="Search opportunities..."
        filterOptions={[{ label: 'All Stages', value: 'stage', options: ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'].map(s => ({ label: s, value: s })) }]}
        onRowClick={setSelected}
        emptyIcon={<Briefcase className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No opportunities found"
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected?.customer}
        badge={selected ? { text: selected.stage, className: stageColors[selected.stage] } : undefined}
        highlightField={selected ? { label: 'Deal Value', value: `$${selected.value.toLocaleString()}` } : undefined}
        fields={selected ? [
          { label: 'Owner', value: selected.owner, icon: <User className="h-4 w-4" /> },
          { label: 'Probability', value: `${selected.probability}%`, icon: <TrendingUp className="h-4 w-4" /> },
          { label: 'Expected Close', value: new Date(selected.expectedClose).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
