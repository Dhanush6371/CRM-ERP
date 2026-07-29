import { Megaphone, Mail, MessageSquare, Share2, TrendingUp, MousePointerClick } from 'lucide-react';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { ChartCard } from '@/components/shared/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { campaigns, emailCampaigns, smsCampaigns, socialPosts } from '@/data/marketing';

const stats = [
  { label: 'Active Campaigns', value: String(campaigns.filter(c => c.status === 'Running').length), change: '+2', trend: 'up' as const, icon: <Megaphone className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Emails Sent', value: String(emailCampaigns.filter(e => e.status === 'Sent').length), change: '+8', trend: 'up' as const, icon: <Mail className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Total Reach', value: '1.2M', change: '+24%', trend: 'up' as const, icon: <MousePointerClick className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
  { label: 'Conversions', value: '3,240', change: '+18%', trend: 'up' as const, icon: <TrendingUp className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
];

const moduleLinks = [
  { to: '/marketing/campaigns', label: 'Campaigns', desc: `${campaigns.length} campaigns` },
  { to: '/marketing/email', label: 'Email Marketing', desc: `${emailCampaigns.length} emails` },
  { to: '/marketing/sms', label: 'SMS Campaigns', desc: `${smsCampaigns.length} SMS` },
  { to: '/marketing/social', label: 'Social Media', desc: `${socialPosts.length} posts` },
];

export function MarketingDashboardPage() {
  return (
    <ModuleDashboard title="Marketing Dashboard" description="Campaigns, email, social media, and conversion overview" stats={stats}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Campaign Performance" description="Budget vs spend by campaign">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={campaigns.slice(0, 8).map(c => ({ name: c.name.split(' ')[0], budget: c.budget / 1000, spent: c.spent / 1000 }))} margin={{ left: 0, right: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}k`} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} formatter={(v: number) => [`$${v}k`, '']} />
              <Bar dataKey="budget" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} barSize={16} />
              <Bar dataKey="spent" fill="hsl(var(--chart-3))" radius={[6, 6, 0, 0]} barSize={16} />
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
