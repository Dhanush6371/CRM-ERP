import { Factory, Boxes, Wrench, Calendar, TrendingUp } from 'lucide-react';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { ChartCard } from '@/components/shared/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { productionStatus } from '@/data/erp-charts';
import { manufacturingOrders, billOfMaterials, workCenters, productionPlans } from '@/data/manufacturing';

const stats = [
  { label: 'Active Orders', value: String(manufacturingOrders.filter(m => m.status === 'In Progress').length), change: '+3', trend: 'up' as const, icon: <Factory className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'BOMs Defined', value: String(billOfMaterials.length), change: '+2', trend: 'up' as const, icon: <Boxes className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Work Centers', value: String(workCenters.length), change: '', icon: <Wrench className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
  { label: 'Planned', value: String(productionPlans.filter(p => p.status === 'Planned').length), change: '+1', trend: 'up' as const, icon: <Calendar className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
];

const moduleLinks = [
  { to: '/manufacturing/orders', label: 'Manufacturing Orders', desc: `${manufacturingOrders.length} orders` },
  { to: '/manufacturing/bom', label: 'Bill of Materials', desc: `${billOfMaterials.length} BOMs` },
  { to: '/manufacturing/work-centers', label: 'Work Centers', desc: `${workCenters.length} centers` },
  { to: '/manufacturing/planning', label: 'Production Planning', desc: `${productionPlans.length} plans` },
];

export function ManufacturingDashboardPage() {
  return (
    <ModuleDashboard title="Manufacturing Dashboard" description="Production orders, BOMs, and work center overview" stats={stats}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Production Status" description="Order distribution">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={productionStatus} dataKey="value" nameKey="name" cx="50%" cy="45%" outerRadius={80} paddingAngle={3}>
                {productionStatus.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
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
