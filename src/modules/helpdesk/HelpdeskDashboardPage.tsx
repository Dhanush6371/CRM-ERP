import { LifeBuoy, CheckCircle2, Clock, AlertTriangle, TrendingUp } from 'lucide-react';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { ChartCard } from '@/components/shared/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { tickets, slas, knowledgeArticles } from '@/data/helpdesk';

const stats = [
  { label: 'Open Tickets', value: String(tickets.filter(t => t.status === 'New' || t.status === 'In Progress').length), change: '+5', trend: 'up' as const, icon: <LifeBuoy className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Resolved', value: String(tickets.filter(t => t.status === 'Resolved').length), change: '+12', trend: 'up' as const, icon: <CheckCircle2 className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Avg Response', value: '2.4h', change: '-0.3h', trend: 'up' as const, icon: <Clock className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
  { label: 'SLA Compliance', value: '94%', change: '+2%', trend: 'up' as const, icon: <AlertTriangle className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
];

const moduleLinks = [
  { to: '/helpdesk/tickets', label: 'Tickets', desc: `${tickets.length} total tickets` },
  { to: '/helpdesk/sla', label: 'SLA Policies', desc: `${slas.length} policies` },
  { to: '/helpdesk/knowledge-base', label: 'Knowledge Base', desc: `${knowledgeArticles.length} articles` },
];

const ticketStatusData = [
  { status: 'New', count: tickets.filter(t => t.status === 'New').length },
  { status: 'In Progress', count: tickets.filter(t => t.status === 'In Progress').length },
  { status: 'Resolved', count: tickets.filter(t => t.status === 'Resolved').length },
  { status: 'Closed', count: tickets.filter(t => t.status === 'Closed').length },
];

export function HelpdeskDashboardPage() {
  return (
    <ModuleDashboard title="Helpdesk Dashboard" description="Support tickets, SLA, and knowledge base overview" stats={stats}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Ticket Status" description="Distribution by status">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={ticketStatusData} margin={{ left: 0, right: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="status" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Bar dataKey="count" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} barSize={36} />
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
