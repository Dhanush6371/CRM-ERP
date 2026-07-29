import { useState } from 'react';
import { Wallet, User, Calendar, DollarSign } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { payrollRecords } from '@/data/hr';
import type { PayrollRecord } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Draft: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
  Confirmed: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Paid: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
};

export function PayrollPage() {
  const [selected] = useState<PayrollRecord | null>(null);

  const columns: Column<PayrollRecord>[] = [
    { key: 'employee', header: 'Employee', render: (r) => <span className="text-sm font-medium">{r.employee}</span> },
    { key: 'period', header: 'Period', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.period}</span> },
    { key: 'gross', header: 'Gross', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">${r.gross.toLocaleString()}</span> },
    { key: 'deductions', header: 'Deductions', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">-${r.deductions.toLocaleString()}</span> },
    { key: 'net', header: 'Net', render: (r) => <span className="text-sm font-bold">${r.net.toLocaleString()}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Payroll"
      description={`${payrollRecords.length} payroll records`}
      addLabel="New Payroll"
      addFields={[
        { name: 'employee', label: 'Employee', placeholder: 'Alex Morgan' },
        { name: 'period', label: 'Period', placeholder: 'January 2024' },
        { name: 'gross', label: 'Gross ($)', placeholder: '8000', type: 'number' },
        { name: 'deductions', label: 'Deductions ($)', placeholder: '2000', type: 'number' },
      ]}
    >
      <DataTable
        data={payrollRecords}
        columns={columns}
        searchKeys={['employee', 'period', 'status']}
        searchPlaceholder="Search payroll..."
        filterOptions={[{ label: 'All Status', value: 'status', options: ['Draft', 'Confirmed', 'Paid'].map(s => ({ label: s, value: s })) }]}
        emptyIcon={<Wallet className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No payroll records found"
      />
    </ModulePageTemplate>
  );
}
