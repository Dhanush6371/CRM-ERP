import { useState } from 'react';
import { Users, Mail, Building2, Briefcase, DollarSign, Calendar } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { employees } from '@/data/hr';
import type { Employee } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Active: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'On Leave': 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Inactive: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function EmployeesPage() {
  const [selected, setSelected] = useState<Employee | null>(null);

  const columns: Column<Employee>[] = [
    {
      key: 'name',
      header: 'Employee',
      render: (r) => (
        <div className="flex items-center gap-3">
          <img src={r.avatar} alt={r.name} className="h-8 w-8 rounded-full object-cover" />
          <span className="text-sm font-medium">{r.name}</span>
        </div>
      ),
    },
    { key: 'email', header: 'Email', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.email}</span> },
    { key: 'department', header: 'Department', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.department}</span> },
    { key: 'position', header: 'Position', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.position}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Employees"
      description={`${employees.length} employees`}
      addLabel="New Employee"
      addFields={[
        { name: 'name', label: 'Full Name', placeholder: 'Alex Morgan' },
        { name: 'email', label: 'Email', placeholder: 'alex@company.com' },
        { name: 'department', label: 'Department', placeholder: 'Engineering' },
        { name: 'position', label: 'Position', placeholder: 'Manager' },
      ]}
    >
      <DataTable
        data={employees}
        columns={columns}
        searchKeys={['name', 'email', 'department', 'position']}
        searchPlaceholder="Search employees..."
        filterOptions={[
          { label: 'All Status', value: 'status', options: ['Active', 'On Leave', 'Inactive'].map(s => ({ label: s, value: s })) },
        ]}
        onRowClick={setSelected}
        emptyIcon={<Users className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No employees found"
      />
      <DetailDrawer
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected?.position}
        badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined}
        highlightField={selected ? { label: 'Annual Salary', value: `$${selected.salary.toLocaleString()}` } : undefined}
        fields={selected ? [
          { label: 'Email', value: selected.email, icon: <Mail className="h-4 w-4" /> },
          { label: 'Phone', value: selected.phone, icon: <Mail className="h-4 w-4" /> },
          { label: 'Department', value: selected.department, icon: <Building2 className="h-4 w-4" /> },
          { label: 'Position', value: selected.position, icon: <Briefcase className="h-4 w-4" /> },
          { label: 'Hire Date', value: new Date(selected.hireDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> },
          { label: 'Salary', value: `$${selected.salary.toLocaleString()}`, icon: <DollarSign className="h-4 w-4" /> },
        ] : []}
      />
    </ModulePageTemplate>
  );
}
