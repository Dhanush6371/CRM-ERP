import { Truck, ShoppingCart, Package, DollarSign, TrendingUp } from 'lucide-react';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { ChartCard } from '@/components/shared/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { erpRevenueData } from '@/data/erp-charts';
import { rfqs, purchaseOrders, receipts } from '@/data/purchasing';
import { inventoryVendors } from '@/data/inventory';

const stats = [
  { label: 'Active Vendors', value: String(inventoryVendors.filter(v => v.status === 'Active').length), change: '+2', trend: 'up' as const, icon: <Truck className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Open POs', value: String(purchaseOrders.filter(p => p.status === 'Confirmed' || p.status === 'Sent').length), change: '+5', trend: 'up' as const, icon: <ShoppingCart className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Pending RFQs', value: String(rfqs.filter(r => r.status === 'Sent').length), change: '+3', trend: 'up' as const, icon: <Package className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
  { label: 'Total Spend', value: '$2.1M', change: '+8%', trend: 'up' as const, icon: <DollarSign className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
];

const moduleLinks = [
  { to: '/purchasing/vendors', label: 'Vendors', desc: `${inventoryVendors.length} vendors` },
  { to: '/purchasing/rfqs', label: 'RFQs', desc: `${rfqs.length} quotations` },
  { to: '/purchasing/purchase-orders', label: 'Purchase Orders', desc: `${purchaseOrders.length} orders` },
  { to: '/purchasing/receipts', label: 'Receipts', desc: `${receipts.length} receipts` },
];

export function PurchasingDashboardPage() {
  return (
    <ModuleDashboard title="Purchasing Dashboard" description="Vendors, purchase orders, and procurement overview" stats={stats}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Purchase Analytics" description="Monthly purchases">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={erpRevenueData} margin={{ left: 0, right: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} formatter={(v: number) => [`$${v.toLocaleString()}`, '']} />
              <Bar dataKey="purchases" fill="hsl(var(--chart-4))" radius={[6, 6, 0, 0]} barSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <Card className="card-premium">
          <CardHeader className="pb-2"><CardTitle>Quick Access</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {moduleLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                <div className="flex items-center justify-between rounded-xl border p-3 transition-colors hover:bg-accent/40">
                  <div><p className="text-sm font-medium">{link.label}</p><p className="text-xs text-muted-foreground">{link.desc}</p></div>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </ModuleDashboard>
  );
}
