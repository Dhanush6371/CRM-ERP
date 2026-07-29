import { BookOpen } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { knowledgeArticles } from '@/data/helpdesk';
import type { KnowledgeArticle } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Published: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Draft: 'bg-muted text-muted-foreground',
  Archived: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function KnowledgeBasePage() {
  const columns: Column<KnowledgeArticle>[] = [
    { key: 'title', header: 'Article', render: (r) => <span className="text-sm font-medium">{r.title}</span> },
    { key: 'category', header: 'Category', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.category}</span> },
    { key: 'author', header: 'Author', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.author}</span> },
    { key: 'views', header: 'Views', hideOnMobile: true, render: (r) => <span className="text-sm">{r.views.toLocaleString()}</span> },
    { key: 'helpful', header: 'Helpful', render: (r) => <span className="text-sm font-medium text-success">{r.helpful}%</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];
  return (
    <ModulePageTemplate title="Knowledge Base" description={`${knowledgeArticles.length} articles`} addLabel="New Article" addFields={[{ name: 'title', label: 'Title', placeholder: 'Getting Started Guide' }, { name: 'category', label: 'Category', placeholder: 'Getting Started' }]}>
      <DataTable data={knowledgeArticles} columns={columns} searchKeys={['title', 'category', 'author']} searchPlaceholder="Search articles..." filterOptions={[{ label: 'All Status', value: 'status', options: ['Published', 'Draft', 'Archived'].map(s => ({ label: s, value: s })) }]} emptyIcon={<BookOpen className="h-7 w-7 text-muted-foreground" />} />
    </ModulePageTemplate>
  );
}
