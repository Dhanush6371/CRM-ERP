import { useState } from 'react';
import { Users, Calendar } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { DetailDrawer } from '@/components/shared/DetailDrawer';
import { Badge } from '@/components/ui/badge';
import { adminUsers } from '@/data/admin';
import type { AdminUser } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Active: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Inactive: 'bg-muted text-muted-foreground',
  Suspended: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};
const roleColors: Record<string, string> = {
  Administrator: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  Manager: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  'Sales Rep': 'bg-primary/10 text-primary',
};

export function UsersPage() {
  const [selected, setSelected] = useState<AdminUser | null>(null);
  const columns: Column<AdminUser>[] = [
    { key: 'name', header: 'User', render: (r) => (
      <div className="flex items-center gap-2">
        <img src={r.avatar} alt={r.name} className="h-8 w-8 rounded-full" />
        <div><p className="text-sm font-medium">{r.name}</p><p className="text-xs text-muted-foreground">{r.email}</p></div>
      </div>
    )},
    { key: 'role', header: 'Role', hideOnMobile: true, render: (r) => <Badge variant="outline" className={cn('text-xs', roleColors[r.role] ?? 'bg-muted text-muted-foreground')}>{r.role}</Badge> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
    { key: 'lastLogin', header: 'Last Login', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.lastLogin).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
  ];
  return (
    <ModulePageTemplate title="User Management" description={`${adminUsers.length} users`} addLabel="New User" addFields={[{ name: 'name', label: 'Full Name', placeholder: 'Alex Morgan' }, { name: 'email', label: 'Email', placeholder: 'alex@nexus.com', type: 'email' }, { name: 'role', label: 'Role', placeholder: 'Manager' }]}>
      <DataTable data={adminUsers} columns={columns} searchKeys={['name', 'email', 'role']} searchPlaceholder="Search users..." filterOptions={[{ label: 'All Status', value: 'status', options: ['Active', 'Inactive', 'Suspended'].map(s => ({ label: s, value: s })) }]} onRowClick={setSelected} emptyIcon={<Users className="h-7 w-7 text-muted-foreground" />} />
      <DetailDrawer open={!!selected} onOpenChange={(o) => !o && setSelected(null)} title={selected?.name ?? ''} subtitle={selected?.email} badge={selected ? { text: selected.status, className: statusColors[selected.status] } : undefined} fields={selected ? [{ label: 'Role', value: selected.role }, { label: 'Last Login', value: new Date(selected.lastLogin).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: <Calendar className="h-4 w-4" /> }] : []} />
    </ModulePageTemplate>
  );
}
