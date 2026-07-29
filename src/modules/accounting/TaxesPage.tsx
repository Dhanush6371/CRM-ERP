import { Percent, DollarSign, Globe } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { taxes } from '@/data/accounting';
import type { Tax } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Active: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Archived: 'bg-muted text-muted-foreground',
};

export function TaxesPage() {
  const columns: Column<Tax>[] = [
    { key: 'name', header: 'Name', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'rate', header: 'Rate', render: (r) => <span className="text-sm text-muted-foreground">{r.rate}%</span> },
    { key: 'scope', header: 'Scope', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.scope}</span> },
    { key: 'amount', header: 'Amount', render: (r) => <span className="text-sm font-bold">${r.amount.toLocaleString()}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Taxes"
      description={`${taxes.length} tax records`}
      addLabel="New Tax"
      addFields={[
        { name: 'name', label: 'Name', placeholder: 'VAT Standard' },
        { name: 'rate', label: 'Rate (%)', placeholder: '20', type: 'number' },
        { name: 'scope', label: 'Scope', placeholder: 'Sales' },
      ]}
    >
      <DataTable
        data={taxes}
        columns={columns}
        searchKeys={['name', 'scope', 'status']}
        searchPlaceholder="Search taxes..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Active', 'Archived'].map(s => ({ label: s, value: s })) }]}
        emptyIcon={<Percent className="h-7 w-7 text-muted-foreground" />}
      />
    </ModulePageTemplate>
  );
}
