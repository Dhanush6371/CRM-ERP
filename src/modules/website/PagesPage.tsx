import { Globe } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { webPages } from '@/data/website';
import type { WebPage } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Published: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Draft: 'bg-muted text-muted-foreground',
  Archived: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function PagesPage() {
  const columns: Column<WebPage>[] = [
    { key: 'title', header: 'Page', render: (r) => <span className="text-sm font-medium">{r.title}</span> },
    { key: 'url', header: 'URL', hideOnMobile: true, render: (r) => <span className="text-xs text-muted-foreground font-mono">{r.url}</span> },
    { key: 'views', header: 'Views', hideOnMobile: true, render: (r) => <span className="text-sm">{r.views.toLocaleString()}</span> },
    { key: 'author', header: 'Author', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.author}</span> },
    { key: 'updatedAt', header: 'Updated', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];
  return (
    <ModulePageTemplate title="Web Pages" description={`${webPages.length} pages`} addLabel="New Page" addFields={[{ name: 'title', label: 'Title', placeholder: 'About Us' }, { name: 'url', label: 'URL', placeholder: '/about' }]}>
      <DataTable data={webPages} columns={columns} searchKeys={['title', 'url', 'author']} searchPlaceholder="Search pages..." emptyIcon={<Globe className="h-7 w-7 text-muted-foreground" />} />
    </ModulePageTemplate>
  );
}
