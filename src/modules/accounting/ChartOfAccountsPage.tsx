import { BookOpen, Hash, Folder } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { chartOfAccounts } from '@/data/accounting';
import type { AccountItem } from '@/types/erp';
import { cn } from '@/lib/utils';

const typeColors: Record<string, string> = {
  Asset: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Liability: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  Equity: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  Revenue: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Expense: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
};

export function ChartOfAccountsPage() {
  const columns: Column<AccountItem>[] = [
    { key: 'code', header: 'Code', render: (r) => <span className="text-sm font-mono font-medium">{r.code}</span> },
    { key: 'name', header: 'Account Name', render: (r) => <span className="text-sm text-muted-foreground">{r.name}</span> },
    { key: 'type', header: 'Type', hideOnMobile: true, render: (r) => <Badge variant="outline" className={cn('text-xs', typeColors[r.type])}>{r.type}</Badge> },
    { key: 'balance', header: 'Balance', render: (r) => (
      <span className={cn('text-sm font-bold', r.balance < 0 ? 'text-rose-600 dark:text-rose-400' : '')}>
        ${r.balance.toLocaleString()}
      </span>
    ) },
  ];

  return (
    <ModulePageTemplate
      title="Chart of Accounts"
      description={`${chartOfAccounts.length} accounts`}
      addLabel="New Account"
      addFields={[
        { name: 'code', label: 'Code', placeholder: '1010' },
        { name: 'name', label: 'Account Name', placeholder: 'Cash' },
        { name: 'type', label: 'Type', placeholder: 'Asset' },
      ]}
    >
      <DataTable
        data={chartOfAccounts}
        columns={columns}
        searchKeys={['code', 'name', 'type']}
        searchPlaceholder="Search accounts..."
        filterOptions={[{ label: 'All Types', value: 'type', options: ['Asset', 'Liability', 'Equity', 'Revenue', 'Expense'].map(s => ({ label: s, value: s })) }]}
        emptyIcon={<BookOpen className="h-7 w-7 text-muted-foreground" />}
      />
    </ModulePageTemplate>
  );
}
