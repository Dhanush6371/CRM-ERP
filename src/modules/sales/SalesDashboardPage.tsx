import { Link } from 'react-router-dom';
import { Users, UserPlus, Building2, Briefcase, ShoppingCart, Package, Tag } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCard } from '@/components/shared/StatCard';
import { customers, leads, companies, deals } from '@/data/mock';
import { opportunities, quotations, salesOrders, products, pricelists } from '@/data/sales';

import { cn } from '@/lib/utils';
import { AskAIButton } from '@/modules/ai/components/AskAIButton';
import { useAIContext } from '@/modules/ai/context/AIContext';

const moduleLinks = [
  { to: '/sales/crm', label: 'CRM Dashboard', icon: Briefcase, desc: 'Pipeline & deals overview' },
  { to: '/sales/customers', label: 'Customers', icon: Users, desc: `${customers.length} customers` },
  { to: '/sales/leads', label: 'Leads', icon: UserPlus, desc: `${leads.length} leads` },
  { to: '/sales/companies', label: 'Companies', icon: Building2, desc: `${companies.length} companies` },
  { to: '/sales/opportunities', label: 'Opportunities', icon: Briefcase, desc: `${opportunities.length} opportunities` },
  { to: '/sales/quotations', label: 'Quotations', icon: ShoppingCart, desc: `${quotations.length} quotations` },
  { to: '/sales/orders', label: 'Sales Orders', icon: ShoppingCart, desc: `${salesOrders.length} orders` },
  { to: '/sales/products', label: 'Products', icon: Package, desc: `${products.length} products` },
  { to: '/sales/pricelists', label: 'Pricelists', icon: Tag, desc: `${pricelists.length} pricelists` },
];

const stats = [
  { label: 'Total Revenue', value: '$8.2M', change: '+18.5%', trend: 'up' as const, icon: <Briefcase className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Open Opportunities', value: String(opportunities.length), change: '+8', trend: 'up' as const, icon: <ShoppingCart className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Active Quotations', value: String(quotations.filter(q => q.status === 'Sent').length), change: '+5', trend: 'up' as const, icon: <ShoppingCart className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
  { label: 'Products', value: String(products.length), change: '+3', trend: 'up' as const, icon: <Package className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
];

export function SalesDashboardPage() {
  const { askAI } = useAIContext();
  return (
    <div>
      <PageHeader title="Sales Module" description="Manage your sales pipeline, customers, and orders">
        <AskAIButton prompt="Generate sales report" onClick={askAI} />
      </PageHeader>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, i) => <StatCard key={stat.label} {...stat} index={i} />)}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {moduleLinks.map((link, i) => {
          const Icon = link.icon;
          return (
            <Link key={link.to} to={link.to}>
              <Card className="card-premium cursor-pointer">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{link.label}</p>
                    <p className="text-sm text-muted-foreground">{link.desc}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
