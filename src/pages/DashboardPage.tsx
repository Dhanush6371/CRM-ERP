import { motion } from 'framer-motion';
import {
  Users, UserPlus, Briefcase, DollarSign, TrendingUp, TrendingDown,
  ArrowUpRight, Calendar as CalendarIcon, CheckSquare, Bell, Plus,
  Phone, Mail, FileText, Clock,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { revenueData, funnelData, leadSourceData, activities, tasks, calendarEvents, notifications } from '@/data/mock';
import { cn } from '@/lib/utils';

const kpis = [
  { label: 'Total Customers', value: '1,248', change: '+12.5%', trend: 'up', icon: Users, color: 'text-primary' },
  { label: 'Active Leads', value: '320', change: '+8.2%', trend: 'up', icon: UserPlus, color: 'text-success' },
  { label: ' Deals', value: '75', change: '+5.1%', trend: 'up', icon: Briefcase, color: 'text-warning' },
  { label: 'Revenue', value: '$1.2M', change: '-2.4%', trend: 'down', icon: DollarSign, color: 'text-destructive' },
];

const quickActions = [
  { label: 'New Customer', icon: Users, color: 'bg-primary/10 text-primary' },
  { label: 'Add Lead', icon: UserPlus, color: 'bg-success/10 text-success' },
  { label: 'Create Deal', icon: Briefcase, color: 'bg-warning/10 text-warning' },
  { label: 'Schedule', icon: CalendarIcon, color: 'bg-chart-4/10 text-chart-4' },
];

const activityIcons: Record<string, typeof Phone> = {
  Call: Phone,
  Email: Mail,
  Meeting: Users,
  Note: FileText,
  Task: CheckSquare,
};

export function DashboardPage() {
  const todayEvents = calendarEvents.filter((e) => new Date(e.date).toDateString() === new Date().toDateString()).slice(0, 4);
  const upcomingTasks = tasks.filter((t) => t.status !== 'Done').slice(0, 5);
  const recentActivities = activities.slice(0, 6);

  return (
    <div>
      <PageHeader title="Dashboard" description="Welcome back, Alex. Here's what's happening today.">
        <Button variant="outline" size="sm">
          <CalendarIcon className="mr-2 h-4 w-4" />
          This Month
        </Button>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          New Deal
        </Button>
      </PageHeader>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Card className="card-premium">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl', kpi.color, 'bg-current/10')}>
                      <Icon className={cn('h-5 w-5', kpi.color)} />
                    </div>
                    <div className={cn(
                      'flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold',
                      kpi.trend === 'up' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                    )}>
                      {kpi.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {kpi.change}
                    </div>
                  </div>
                  <p className="mt-4 text-2xl font-bold tracking-tight">{kpi.value}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{kpi.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Revenue Chart */}
        <Card className="card-premium lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <div>
              <CardTitle>Revenue Overview</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">Monthly revenue vs target</p>
            </div>
            <Badge variant="secondary" className="gap-1">
              <ArrowUpRight className="h-3 w-3" />
              +24% YoY
            </Badge>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '12px',
                    fontSize: '13px',
                  }}
                  formatter={(v: number) => [`$${v.toLocaleString()}`, '']}
                />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2.5} fill="url(#revGrad)" />
                <Area type="monotone" dataKey="target" stroke="hsl(var(--muted-foreground))" strokeWidth={1.5} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Lead Sources Pie */}
        <Card className="card-premium">
          <CardHeader className="pb-2">
            <CardTitle>Lead Sources</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">Acquisition channels</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={leadSourceData} dataKey="value" nameKey="name" cx="50%" cy="45%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {leadSourceData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '12px',
                    fontSize: '13px',
                  }}
                />
                <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Sales Funnel + Recent Activities */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="card-premium lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle>Sales Funnel</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">Pipeline conversion by stage</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={funnelData} layout="vertical" margin={{ left: 20, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="stage" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} width={90} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '12px',
                    fontSize: '13px',
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 6, 6, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="card-premium">
          <CardHeader className="pb-2">
            <CardTitle>Recent Activities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {recentActivities.map((act) => {
              const Icon = activityIcons[act.type] ?? FileText;
              return (
                <div key={act.id} className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-accent/50">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{act.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(act.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Bottom row: Tasks + Calendar + Quick Actions */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Upcoming Tasks */}
        <Card className="card-premium">
          <CardHeader className="pb-2">
            <CardTitle>Upcoming Tasks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-accent/50">
                <div className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-lg',
                  task.priority === 'Urgent' ? 'bg-destructive/10' : task.priority === 'High' ? 'bg-warning/10' : 'bg-primary/10'
                )}>
                  <CheckSquare className={cn(
                    'h-4 w-4',
                    task.priority === 'Urgent' ? 'text-destructive' : task.priority === 'High' ? 'text-warning' : 'text-primary'
                  )} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{task.title}</p>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <Badge variant="outline" className={cn(
                  'text-xs',
                  task.priority === 'Urgent' ? 'border-destructive/30 text-destructive' : '',
                  task.priority === 'High' ? 'border-warning/30 text-warning' : '',
                )}>
                  {task.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Calendar Widget */}
        <Card className="card-premium">
          <CardHeader className="pb-2">
            <CardTitle>Today's Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {todayEvents.length > 0 ? todayEvents.map((evt) => (
              <div key={evt.id} className="flex items-center gap-3 rounded-lg border p-3">
                <div className="flex flex-col items-center">
                  <span className="text-xs font-bold">{evt.time.split(':')[0]}</span>
                  <span className="text-[10px] text-muted-foreground">{evt.time.split(':')[1]}</span>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{evt.title}</p>
                  <p className="text-xs text-muted-foreground">{evt.location}</p>
                </div>
              </div>
            )) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <CalendarIcon className="h-8 w-8 text-muted-foreground/40" />
                <p className="mt-2 text-sm text-muted-foreground">No events today</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions + Notifications */}
        <div className="space-y-4">
          <Card className="card-premium">
            <CardHeader className="pb-2">
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    className="flex flex-col items-center gap-2 rounded-xl border p-4 transition-all hover:scale-[1.02] hover:border-primary/30 hover:shadow-md"
                  >
                    <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', action.color)}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-medium">{action.label}</span>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card className="card-premium">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-4 w-4" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {notifications.slice(0, 3).map((n) => (
                <div key={n.id} className={cn('flex items-start gap-2 rounded-lg p-2', !n.read && 'bg-primary/5')}>
                  <div className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', n.read ? 'bg-transparent border border-border' : 'bg-primary')} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{n.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{n.message}</p>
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
