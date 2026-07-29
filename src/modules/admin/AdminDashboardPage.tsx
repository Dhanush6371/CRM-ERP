import { useState } from 'react';
import { Shield, Bell, Users, Activity } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { StatCard } from '@/components/shared/StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { auditLogs } from '@/data/admin';
import { cn } from '@/lib/utils';

const actionColors: Record<string, string> = {
  Login: 'bg-primary/10 text-primary',
  Logout: 'bg-muted text-muted-foreground',
  'Created record': 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'Updated record': 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  'Deleted record': 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  'Exported data': 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  'Changed settings': 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
};

const stats = [
  { label: 'Total Users', value: '25', change: '+2', trend: 'up' as const, icon: <Users className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Active Sessions', value: '18', change: '+3', trend: 'up' as const, icon: <Activity className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Roles Defined', value: '8', change: '', icon: <Shield className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
  { label: 'Security Alerts', value: '2', change: '-1', trend: 'down' as const, icon: <Bell className="h-5 w-5" />, iconClass: 'bg-destructive/10 text-destructive' },
];

export function AdminDashboardPage() {
  return (
    <div>
      <PageHeader title="Administration" description="System overview and security monitoring" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s, i) => <StatCard key={s.label} {...s} index={i} />)}
      </div>
      <div className="mt-6">
        <Card className="card-premium">
          <CardHeader className="pb-2">
            <CardTitle>Recent Audit Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {auditLogs.slice(0, 8).map((log) => (
                <div key={log.id} className="flex items-center gap-3 rounded-lg border p-3 hover:bg-accent/40 transition-colors">
                  <Badge variant="outline" className={cn('text-xs shrink-0', actionColors[log.action] ?? 'bg-muted text-muted-foreground')}>
                    {log.action}
                  </Badge>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{log.user}</p>
                    <p className="text-xs text-muted-foreground">{log.details}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-xs text-muted-foreground">{log.module}</p>
                    <p className="text-xs text-muted-foreground">{new Date(log.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
