import { Check, X } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { roles } from '@/data/admin';

const modules = ['Sales', 'Inventory', 'Manufacturing', 'Accounting', 'Purchasing', 'Projects', 'HR', 'Helpdesk', 'Marketing', 'Website', 'Documents', 'Admin'];

const permMatrix: Record<string, string[]> = {
  Administrator: modules,
  Manager: ['Sales', 'Inventory', 'Projects', 'HR', 'Helpdesk'],
  'Sales Representative': ['Sales', 'Helpdesk'],
  Accountant: ['Accounting', 'Purchasing'],
  'HR Manager': ['HR', 'Projects'],
  'Support Agent': ['Helpdesk'],
  'Warehouse Manager': ['Inventory', 'Purchasing'],
  Viewer: ['Sales', 'Projects'],
};

export function PermissionsPage() {
  return (
    <div>
      <PageHeader title="Permissions Matrix" description="Module access by role" />
      <Card className="card-premium overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground w-48">Module</th>
                {roles.map(r => (
                  <th key={r.id} className="px-3 py-3 text-center text-xs font-semibold text-muted-foreground" style={{ minWidth: 90 }}>{r.name.split(' ')[0]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modules.map((mod, i) => (
                <tr key={mod} className="border-b last:border-0 hover:bg-accent/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium">{mod}</td>
                  {roles.map(r => {
                    const hasAccess = (permMatrix[r.name] ?? []).includes(mod);
                    return (
                      <td key={r.id} className="px-3 py-3 text-center">
                        {hasAccess
                          ? <Check className="h-4 w-4 text-success mx-auto" />
                          : <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />
                        }
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
