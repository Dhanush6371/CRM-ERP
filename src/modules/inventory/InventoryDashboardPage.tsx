import { Package, Warehouse, ArrowLeftRight, AlertTriangle, TrendingUp, TrendingDown, Boxes } from 'lucide-react';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { ChartCard } from '@/components/shared/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { inventoryLevels, productionStatus } from '@/data/erp-charts';
import { warehouses, stockItems, transfers, inventoryVendors } from '@/data/inventory';
import { products } from '@/data/sales';
import { cn } from '@/lib/utils';
import { AskAIButton } from '@/modules/ai/components/AskAIButton';
import { useAIContext } from '@/modules/ai/context/AIContext';

const stats = [
  { label: 'Inventory Value', value: '$3.4M', change: '+5.2%', trend: 'up' as const, icon: <Package className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Warehouses', value: String(warehouses.length), change: '+1', trend: 'up' as const, icon: <Warehouse className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Stock Items', value: String(stockItems.length), change: '+12', trend: 'up' as const, icon: <Boxes className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
  { label: 'Low Stock Alerts', value: String(products.filter(p => p.status === 'Low Stock').length), change: '+3', trend: 'down' as const, icon: <AlertTriangle className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
];

const moduleLinks = [
  { to: '/inventory/products', label: 'Products', desc: `${products.length} products` },
  { to: '/inventory/warehouses', label: 'Warehouses', desc: `${warehouses.length} locations` },
  { to: '/inventory/stock', label: 'Stock Levels', desc: `${stockItems.length} items` },
  { to: '/inventory/transfers', label: 'Transfers', desc: `${transfers.length} transfers` },
  { to: '/inventory/vendors', label: 'Vendors', desc: `${inventoryVendors.length} vendors` },
];

export function InventoryDashboardPage() {
  const { askAI } = useAIContext();
  return (
    <ModuleDashboard title="Inventory Dashboard" description="Warehouse stock, transfers, and supplier overview" stats={stats} headerActions={
      <AskAIButton prompt="Find low stock products" onClick={askAI} />
    }>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Inventory Levels" description="Warehouse utilization %">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={inventoryLevels} layout="vertical" margin={{ left: 10, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} unit="%" />
              <YAxis type="category" dataKey="warehouse" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} width={90} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} formatter={(v: number) => [`${v}%`, '']} />
              <Bar dataKey="level" fill="hsl(var(--primary))" radius={[0, 6, 6, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <Card className="card-premium">
          <CardHeader className="pb-2">
            <CardTitle>Quick Access</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {moduleLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                <div className="flex items-center justify-between rounded-xl border p-3 transition-colors hover:bg-accent/40">
                  <div>
                    <p className="text-sm font-medium">{link.label}</p>
                    <p className="text-xs text-muted-foreground">{link.desc}</p>
                  </div>
                  <ArrowLeftRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </ModuleDashboard>
  );
}
