import { Search } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { seoPages } from '@/data/website';
import type { SEOPage } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Good: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'Needs Work': 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Poor: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function SEOPage() {
  const columns: Column<SEOPage>[] = [
    { key: 'page', header: 'Page', render: (r) => <span className="text-sm font-medium">{r.page}</span> },
    { key: 'score', header: 'SEO Score', render: (r) => (
      <div className="flex items-center gap-2 min-w-[100px]">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div className={`h-full rounded-full ${r.score >= 80 ? 'bg-success' : r.score >= 60 ? 'bg-warning' : 'bg-destructive'}`} style={{ width: `${r.score}%` }} />
        </div>
        <span className="text-xs font-medium">{r.score}</span>
      </div>
    )},
    { key: 'keywords', header: 'Keywords', hideOnMobile: true, render: (r) => <span className="text-sm">{r.keywords}</span> },
    { key: 'issues', header: 'Issues', render: (r) => <span className={cn('text-sm font-medium', r.issues > 5 ? 'text-destructive' : r.issues > 0 ? 'text-warning' : 'text-success')}>{r.issues}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];
  return (
    <ModulePageTemplate title="SEO Analysis" description={`${seoPages.length} pages analyzed`} addLabel="New SEO Audit" addFields={[{ name: 'page', label: 'Page', placeholder: 'Home' }]}>
      <DataTable data={seoPages} columns={columns} searchKeys={['page']} searchPlaceholder="Search pages..." emptyIcon={<Search className="h-7 w-7 text-muted-foreground" />} />
    </ModulePageTemplate>
  );
}
