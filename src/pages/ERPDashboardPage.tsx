import { motion } from 'framer-motion';
import {
  DollarSign, ShoppingCart, Truck, Package, FileText, Factory, FolderKanban, Users,
  CheckSquare, TrendingUp, ArrowUpRight, Calendar, Bell, Zap, Plus, RefreshCw,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/layout/PageHeader';
import { StatCard } from '@/components/shared/StatCard';
import { ChartCard } from '@/components/shared/ChartCard';
import {
  erpRevenueData, departmentPerformance, employeeDistribution, expenseBreakdown,
  inventoryLevels, productionStatus, projectStatus,
} from '@/data/erp-charts';
import { invoices } from '@/data/accounting';
import { projects } from '@/data/projects';
import { employees } from '@/data/hr';
import { tasks, notifications, calendarEvents } from '@/data/mock';
import { cn } from '@/lib/utils';
import { AskAIButton } from '@/modules/ai/components/AskAIButton';
import { useAIContext } from '@/modules/ai/context/AIContext';

const erpStats = [
  { label: 'Total Revenue', value: '$8.2M', change: '+18.5%', trend: 'up' as const, icon: <DollarSign className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Sales Orders', value: '1,248', change: '+12.3%', trend: 'up' as const, icon: <ShoppingCart className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Open Invoices', value: '42', change: '+3', trend: 'up' as const, icon: <FileText className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
  { label: 'Inventory Value', value: '$3.4M', change: '+5.2%', trend: 'up' as const, icon: <Package className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
  { label: 'Purchase Orders', value: '87', change: '-8%', trend: 'down' as const, icon: <Truck className="h-5 w-5" />, iconClass: 'bg-destructive/10 text-destructive' },
  { label: 'Production Orders', value: '38', change: '+6.1%', trend: 'up' as const, icon: <Factory className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Active Projects', value: '25', change: '+2', trend: 'up' as const, icon: <FolderKanban className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Total Employees', value: '248', change: '+4', trend: 'up' as const, icon: <Users className="h-5 w-5" />, iconClass: 'bg-chart-5/10 text-chart-5' },
];

const quickActions = [
  { label: 'New Invoice', icon: FileText, color: 'bg-primary/10 text-primary', to: '/accounting/invoices' },
  { label: 'Sales Order', icon: ShoppingCart, color: 'bg-success/10 text-success', to: '/sales/orders' },
  { label: 'Purchase Order', icon: Truck, color: 'bg-warning/10 text-warning', to: '/purchasing/purchase-orders' },
  { label: 'New Project', icon: FolderKanban, color: 'bg-chart-4/10 text-chart-4', to: '/projects/projects' },
  { label: 'Add Employee', icon: Users, color: 'bg-chart-5/10 text-chart-5', to: '/hr/employees' },
  { label: 'New Task', icon: CheckSquare, color: 'bg-destructive/10 text-destructive', to: '/tasks' },
];

export function ERPDashboardPage() {
  const { askAI } = useAIContext();
  const openInvoices = invoices.filter(i => i.status === 'Posted' || i.status === 'Overdue').slice(0, 4);
  const activeProjects = projects.filter(p => p.status === 'In Progress').slice(0, 4);
  const upcomingTasks = tasks.filter(t => t.status !== 'Done').slice(0, 5);
  const unreadNotifs = notifications.filter(n => !n.read).slice(0, 4);

  return (
    <div>
      <PageHeader title="ERP Dashboard" description="Real-time overview of your entire business.">
        <AskAIButton prompt="Summarize the overall business performance" onClick={askAI} />
        <Button variant="outline" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Quick Action
        </Button>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {erpStats.slice(0, 4).map((stat, i) => (
          <StatCard key={stat.label} {...stat} index={i} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {erpStats.slice(4, 8).map((stat, i) => (
          <StatCard key={stat.label} {...stat} index={i + 4} />
        ))}
      </div>

      {/* Revenue + Expenses */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="Revenue vs Purchases" description="Monthly comparison" badge="+18.5% YoY" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={erpRevenueData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="erpRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="erpPurchGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} formatter={(v: number) => [`$${v.toLocaleString()}`, '']} />
              <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2.5} fill="url(#erpRevGrad)" name="Revenue" />
              <Area type="monotone" dataKey="purchases" stroke="hsl(var(--destructive))" strokeWidth={2} fill="url(#erpPurchGrad)" name="Purchases" />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Expense Breakdown" description="By department">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={expenseBreakdown} dataKey="value" nameKey="name" cx="50%" cy="45%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {expenseBreakdown.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} formatter={(v: number) => [`$${v.toLocaleString()}`, '']} />
              <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Inventory + Production + Department */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="Inventory Levels" description="Warehouse utilization %">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={inventoryLevels} layout="vertical" margin={{ left: 10, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} unit="%" />
              <YAxis type="category" dataKey="warehouse" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} width={90} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} formatter={(v: number) => [`${v}%`, '']} />
              <Bar dataKey="level" fill="hsl(var(--primary))" radius={[0, 6, 6, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Production Status" description="Manufacturing orders">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={productionStatus} dataKey="value" nameKey="name" cx="50%" cy="45%" outerRadius={75} paddingAngle={3}>
                {productionStatus.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Department Performance" description="Average score">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={departmentPerformance} layout="vertical" margin={{ left: 10, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="dept" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} width={70} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Bar dataKey="score" fill="hsl(var(--chart-2))" radius={[0, 6, 6, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Bottom row */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Open Invoices */}
        <Card className="card-premium">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold">Open Invoices</CardTitle>
            <Badge variant="outline" className="text-xs">{openInvoices.length} items</Badge>
          </CardHeader>
          <CardContent className="space-y-2">
            {openInvoices.map((inv) => (
              <div key={inv.id} className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="text-sm font-medium">{inv.number}</p>
                  <p className="text-xs text-muted-foreground">{inv.customer}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">${(inv.amount / 1000).toFixed(0)}k</p>
                  <Badge variant="outline" className={cn('text-xs', inv.status === 'Overdue' ? 'border-destructive/30 text-destructive' : 'border-warning/30 text-warning')}>
                    {inv.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Active Projects */}
        <Card className="card-premium">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold">Active Projects</CardTitle>
            <Badge variant="outline" className="text-xs">{activeProjects.length} items</Badge>
          </CardHeader>
          <CardContent className="space-y-2">
            {activeProjects.map((proj) => (
              <div key={proj.id} className="rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium truncate">{proj.name}</p>
                  <span className="text-xs text-muted-foreground ml-2">{proj.progress}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className={cn('h-full rounded-full', proj.progress >= 80 ? 'bg-success' : proj.progress >= 40 ? 'bg-primary' : 'bg-warning')} style={{ width: `${proj.progress}%` }} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{proj.client}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions + Notifications */}
        <div className="space-y-4">
          <Card className="card-premium">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button key={action.label} className="flex flex-col items-center gap-1.5 rounded-xl border p-3 transition-all hover:scale-[1.02] hover:border-primary/30">
                    <div className={cn('flex h-9 w-9 items-center justify-center rounded-lg', action.color)}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-medium text-center">{action.label}</span>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card className="card-premium">
            <CardHeader className="flex-row items-center justify-between pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                <Bell className="h-4 w-4" />
                Notifications
              </CardTitle>
              <span className="rounded-full bg-destructive px-2 py-0.5 text-[10px] text-destructive-foreground font-bold">
                {unreadNotifs.length}
              </span>
            </CardHeader>
            <CardContent className="space-y-1.5">
              {unreadNotifs.map((n) => (
                <div key={n.id} className="flex items-start gap-2 rounded-lg bg-primary/5 p-2">
                  <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <div>
                    <p className="text-xs font-medium">{n.title}</p>
                    <p className="line-clamp-1 text-xs text-muted-foreground">{n.message}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
