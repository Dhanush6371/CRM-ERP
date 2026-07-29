import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Bot, Activity, CheckCircle2, MessageSquare, Zap, Bookmark,
  TrendingUp, Plus, Sparkles, ArrowRight, Clock,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { ChartCard } from '@/components/shared/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockAIService } from '@/modules/ai/services/mockAIService';
import { mockAgents } from '@/modules/ai/mock';
import type { AIAnalytics } from '@/modules/ai/types';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Running: 'bg-success/10 text-success',
  Idle: 'bg-warning/10 text-warning',
  Offline: 'bg-muted text-muted-foreground',
};

export function AIDashboardPage() {
  const [analytics, setAnalytics] = useState<AIAnalytics | null>(null);

  useEffect(() => {
    mockAIService.getAnalytics().then(setAnalytics);
  }, []);

  if (!analytics) return null;

  const stats = [
    { label: 'Total Agents', value: String(analytics.totalAgents), change: '+2', trend: 'up' as const, icon: <Bot className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
    { label: 'Active Agents', value: String(analytics.activeAgents), change: '+1', trend: 'up' as const, icon: <Activity className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
    { label: 'Running Tasks', value: String(analytics.runningTasks), change: '+3', trend: 'up' as const, icon: <Zap className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
    { label: 'Completed Tasks', value: analytics.completedTasks.toLocaleString(), change: '+12%', trend: 'up' as const, icon: <CheckCircle2 className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
    { label: "Today's Conversations", value: String(analytics.todayConversations), change: '+8', trend: 'up' as const, icon: <MessageSquare className="h-5 w-5" />, iconClass: 'bg-chart-5/10 text-chart-5' },
    { label: 'AI Usage', value: `${analytics.aiUsage}%`, change: '+5%', trend: 'up' as const, icon: <TrendingUp className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
    { label: 'Saved Prompts', value: String(analytics.savedPrompts), change: '+3', trend: 'up' as const, icon: <Bookmark className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
    { label: 'Automation Success', value: `${analytics.automationSuccess}%`, change: '+2%', trend: 'up' as const, icon: <CheckCircle2 className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
  ];

  const quickActions = [
    { label: 'New Agent', icon: Plus, to: '/ai/agents', color: 'bg-primary/10 text-primary' },
    { label: 'New Chat', icon: MessageSquare, to: '/ai/conversations', color: 'bg-success/10 text-success' },
    { label: 'New Prompt', icon: Bookmark, to: '/ai/prompts', color: 'bg-warning/10 text-warning' },
    { label: 'View Analytics', icon: TrendingUp, to: '/ai/analytics', color: 'bg-chart-4/10 text-chart-4' },
  ];

  const favoriteAgents = mockAgents.filter(a => a.status === 'Running').slice(0, 4);

  return (
    <ModuleDashboard title="AI Dashboard" description="Enterprise AI workspace overview and agent monitoring" stats={stats} headerActions={
      <Button size="sm" asChild>
        <Link to="/ai/conversations"><Sparkles className="mr-2 h-4 w-4" />New Chat</Link>
      </Button>
    }>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Agent Usage */}
        <ChartCard title="Agent Usage" description="Most active AI agents" badge="Top 8" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={analytics.agentUsage} margin={{ left: 0, right: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="agent" stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} angle={-20} textAnchor="end" height={60} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Bar dataKey="uses" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} barSize={28} />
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

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Task Completion */}
        <ChartCard title="Task Completion" description="Weekly completed vs pending" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={analytics.taskCompletion} margin={{ left: 0, right: 10 }}>
              <defs>
                <linearGradient id="completedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="pendingGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--warning))" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="hsl(var(--warning))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Area type="monotone" dataKey="completed" stroke="hsl(var(--primary))" strokeWidth={2.5} fill="url(#completedGrad)" name="Completed" />
              <Area type="monotone" dataKey="pending" stroke="hsl(var(--warning))" strokeWidth={2} fill="url(#pendingGrad)" name="Pending" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Quick Actions */}
        <Card className="card-premium">
          <CardHeader className="pb-2"><CardTitle>Quick Actions</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link key={action.label} to={action.to}>
                  <div className="flex flex-col items-center gap-1.5 rounded-xl border p-3 transition-all hover:scale-[1.02] hover:border-primary/30">
                    <div className={cn('flex h-9 w-9 items-center justify-center rounded-lg', action.color)}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-medium text-center">{action.label}</span>
                  </div>
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card className="card-premium">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle>Recent Agent Activity</CardTitle>
            <Badge variant="outline" className="text-xs">{analytics.recentActivity.length} events</Badge>
          </CardHeader>
          <CardContent className="space-y-2">
            {analytics.recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 rounded-lg border p-3 hover:bg-accent/30 transition-colors">
                <img src={activity.agentAvatar} alt={activity.agent} className="h-9 w-9 rounded-lg" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.agent} · {activity.target}</p>
                </div>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {activity.timestamp.split('T')[1]?.slice(0, 5) ?? ''}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Favorite Agents */}
        <Card className="card-premium">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle>Favorite Agents</CardTitle>
            <Link to="/ai/agents" className="flex items-center gap-1 text-xs text-primary hover:underline">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-2">
            {favoriteAgents.map((agent) => (
              <Link key={agent.id} to="/ai/agents">
                <div className="flex items-center gap-3 rounded-lg border p-3 hover:bg-accent/30 transition-colors">
                  <img src={agent.avatar} alt={agent.name} className="h-9 w-9 rounded-lg" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{agent.name}</p>
                    <p className="text-xs text-muted-foreground">{agent.tasksCompleted} tasks · {agent.avgResponseTime}</p>
                  </div>
                  <Badge variant="outline" className={cn('text-xs', statusColors[agent.status])}>{agent.status}</Badge>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </ModuleDashboard>
  );
}
