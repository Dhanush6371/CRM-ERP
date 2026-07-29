import { Globe, FileText, LayoutTemplate, Search, TrendingUp, Eye } from 'lucide-react';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { ChartCard } from '@/components/shared/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { webPages, blogPosts, forms, seoPages } from '@/data/website';

const stats = [
  { label: 'Published Pages', value: String(webPages.filter(p => p.status === 'Published').length), change: '+3', trend: 'up' as const, icon: <Globe className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Blog Posts', value: String(blogPosts.filter(b => b.status === 'Published').length), change: '+5', trend: 'up' as const, icon: <FileText className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Total Views', value: '142K', change: '+22%', trend: 'up' as const, icon: <Eye className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
  { label: 'Avg SEO Score', value: '76', change: '+4', trend: 'up' as const, icon: <Search className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
];

const moduleLinks = [
  { to: '/website/pages', label: 'Pages', desc: `${webPages.length} pages` },
  { to: '/website/blog', label: 'Blog', desc: `${blogPosts.length} posts` },
  { to: '/website/forms', label: 'Forms', desc: `${forms.length} forms` },
  { to: '/website/seo', label: 'SEO', desc: `${seoPages.length} pages analyzed` },
];

const pageViewsData = webPages.slice(0, 8).map(p => ({ name: p.title.split(' ')[0], views: p.views }));

export function WebsiteDashboardPage() {
  return (
    <ModuleDashboard title="Website Dashboard" description="Pages, blog, forms, and SEO overview" stats={stats}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Page Views" description="Top pages by traffic">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={pageViewsData} margin={{ left: 0, right: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Bar dataKey="views" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} barSize={28} />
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
