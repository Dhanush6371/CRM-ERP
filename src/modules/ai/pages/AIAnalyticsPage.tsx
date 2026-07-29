import { useEffect, useState } from 'react';
import {
  Bot, Clock, CheckCircle2, MessageSquare, Timer, TrendingUp,
} from 'lucide-react';
import {
  BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { ChartCard } from '@/components/shared/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockAIService } from '@/modules/ai/services/mockAIService';
import type { AIAnalytics } from '@/modules/ai/types';
import { cn } from '@/lib/utils';

export function AIAnalyticsPage() {
  const [analytics, setAnalytics] = useState<AIAnalytics | null>(null);

  useEffect(() => {
    mockAIService.getAnalytics().then(setAnalytics);
  }, []);

  if (!analytics) return null;

  const stats = [
    { label: 'Most Used Agent', value: 'Email Agent', change: '312 uses', trend: 'up' as const, icon: <Bot className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
    { label: 'Avg Response Time', value: analytics.avgResponseTime, change: '-0.2s', trend: 'up' as const, icon: <Clock className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
    { label: 'Tasks Completed', value: analytics.completedTasks.toLocaleString(), change: '+12%', trend: 'up' as const, icon: <CheckCircle2 className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
    { label: 'Conversations Today', value: String(analytics.todayConversations), change: '+8', trend: 'up' as const, icon: <MessageSquare className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
    { label: 'Est. Time Saved', value: analytics.estimatedTimeSaved, change: '+15%', trend: 'up' as const, icon: <Timer className="h-5 w-5" />, iconClass: 'bg-chart-5/10 text-chart-5' },
    { label: 'Automation Success', value: `${analytics.automationSuccess}%`, change: '+2%', trend: 'up' as const, icon: <TrendingUp className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  ];

  return (
    <ModuleDashboard title="AI Analytics" description="Performance metrics and insights across all AI agents" stats={stats}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Agent Usage */}
        <ChartCard title="Most Used Agents" description="Total uses by agent">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={analytics.agentUsage} layout="vertical" margin={{ left: 10, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="agent" stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} width={100} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Bar dataKey="uses" fill="hsl(var(--primary))" radius={[0, 6, 6, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Prompt Usage */}
        <ChartCard title="Prompt Usage" description="By category">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={analytics.promptUsage} dataKey="count" nameKey="category" cx="50%" cy="45%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {analytics.promptUsage.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Conversations Trend */}
        <ChartCard title="Conversations This Week" description="Daily conversation count">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={analytics.conversationsTrend} margin={{ left: 0, right: 10 }}>
              <defs>
                <linearGradient id="convGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Area type="monotone" dataKey="count" stroke="hsl(var(--primary))" strokeWidth={2.5} fill="url(#convGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Agent Performance */}
        <ChartCard title="Agent Performance" description="Score and tasks completed">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={analytics.agentPerformance} margin={{ left: 0, right: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="agent" stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} angle={-20} textAnchor="end" height={60} />
              <YAxis yAxisId="left" domain={[0, 100]} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--chart-4))" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar yAxisId="left" dataKey="score" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} barSize={20} name="Score" />
              <Bar yAxisId="right" dataKey="tasks" fill="hsl(var(--chart-4))" radius={[6, 6, 0, 0]} barSize={20} name="Tasks" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Agent Performance Table */}
      <div className="mt-4">
        <Card className="card-premium">
          <CardHeader className="pb-2">
            <CardTitle>Agent Performance Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Agent</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Score</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Tasks Completed</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Performance</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.agentPerformance.map((ap) => (
                    <tr key={ap.agent} className="border-b last:border-0 hover:bg-accent/30 transition-colors">
                      <td className="px-4 py-3 text-sm font-medium">{ap.agent}</td>
                      <td className="px-4 py-3"><Badge variant="outline" className={cn('text-xs', ap.score >= 95 ? 'border-success/30 text-success' : ap.score >= 90 ? 'border-primary/30 text-primary' : 'border-warning/30 text-warning')}>{ap.score}</Badge></td>
                      <td className="px-4 py-3 text-sm">{ap.tasks}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 min-w-[120px]">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                            <div className={cn('h-full rounded-full', ap.score >= 95 ? 'bg-success' : ap.score >= 90 ? 'bg-primary' : 'bg-warning')} style={{ width: `${ap.score}%` }} />
                          </div>
                          <span className="text-xs text-muted-foreground">{ap.score}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </ModuleDashboard>
  );
}
