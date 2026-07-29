import { FileText } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { blogPosts } from '@/data/website';
import type { BlogPost } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Published: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Draft: 'bg-muted text-muted-foreground',
  Scheduled: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
};

export function BlogPage() {
  const columns: Column<BlogPost>[] = [
    { key: 'title', header: 'Title', render: (r) => <span className="text-sm font-medium">{r.title}</span> },
    { key: 'author', header: 'Author', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.author}</span> },
    { key: 'category', header: 'Category', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.category}</span> },
    { key: 'views', header: 'Views', hideOnMobile: true, render: (r) => <span className="text-sm">{r.views.toLocaleString()}</span> },
    { key: 'publishedAt', header: 'Published', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];
  return (
    <ModulePageTemplate title="Blog Posts" description={`${blogPosts.length} articles`} addLabel="New Post" addFields={[{ name: 'title', label: 'Title', placeholder: 'Blog post title' }, { name: 'category', label: 'Category', placeholder: 'Technology' }]}>
      <DataTable data={blogPosts} columns={columns} searchKeys={['title', 'author', 'category']} searchPlaceholder="Search blog posts..." filterOptions={[{ label: 'All Status', value: 'status', options: ['Published', 'Draft', 'Scheduled'].map(s => ({ label: s, value: s })) }]} emptyIcon={<FileText className="h-7 w-7 text-muted-foreground" />} />
    </ModulePageTemplate>
  );
}
