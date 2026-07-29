import { Shield } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { roles } from '@/data/admin';
import type { Role } from '@/types/erp';

export function RolesPage() {
  const columns: Column<Role>[] = [
    { key: 'name', header: 'Role', render: (r) => <span className="text-sm font-medium">{r.name}</span> },
    { key: 'users', header: 'Users', render: (r) => <span className="text-sm">{r.users}</span> },
    { key: 'permissions', header: 'Permissions', render: (r) => <span className="text-sm font-bold">{r.permissions}</span> },
    { key: 'description', header: 'Description', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.description}</span> },
  ];
  return (
    <ModulePageTemplate title="Roles" description={`${roles.length} roles configured`} addLabel="New Role" addFields={[{ name: 'name', label: 'Role Name', placeholder: 'Custom Role' }, { name: 'description', label: 'Description', placeholder: 'Role description' }]}>
      <DataTable data={roles} columns={columns} searchKeys={['name']} searchPlaceholder="Search roles..." emptyIcon={<Shield className="h-7 w-7 text-muted-foreground" />} />
    </ModulePageTemplate>
  );
}
