import { useState } from 'react';
import { Building2, User, Users, DollarSign } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { erpDepartments } from '@/data/hr';
import type { Department } from '@/types/erp';

export function DepartmentsPage() {
  const [selected] = useState<Department | null>(null);

  const columns: Column<Department>[] = [
    { key: 'name', header: 'Department', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'manager', header: 'Manager', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.manager}</span> },
    { key: 'employees', header: 'Employees', render: (r) => <span className="text-sm text-muted-foreground">{r.employees}</span> },
    { key: 'budget', header: 'Budget', render: (r) => <span className="text-sm font-bold">${(r.budget / 1000).toFixed(0)}k</span> },
  ];

  return (
    <ModulePageTemplate
      title="Departments"
      description={`${erpDepartments.length} departments`}
      addLabel="New Department"
      addFields={[
        { name: 'name', label: 'Department Name', placeholder: 'Engineering' },
        { name: 'manager', label: 'Manager', placeholder: 'Alex Morgan' },
        { name: 'budget', label: 'Budget ($)', placeholder: '500000', type: 'number' },
      ]}
    >
      <DataTable
        data={erpDepartments}
        columns={columns}
        searchKeys={['name', 'manager']}
        searchPlaceholder="Search departments..."
        emptyIcon={<Building2 className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No departments found"
      />
    </ModulePageTemplate>
  );
}
