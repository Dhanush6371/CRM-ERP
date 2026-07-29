import { Share2 } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { socialPosts } from '@/data/marketing';
import type { SocialPost } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Published: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Scheduled: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Draft: 'bg-muted text-muted-foreground',
};
const platformColors: Record<string, string> = {
  Twitter: 'bg-blue-400/10 text-blue-500',
  LinkedIn: 'bg-blue-600/10 text-blue-700 dark:text-blue-400',
  Facebook: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Instagram: 'bg-pink-500/10 text-pink-600 dark:text-pink-400',
};

export function SocialMediaPage() {
  const columns: Column<SocialPost>[] = [
    { key: 'platform', header: 'Platform', render: (r) => <Badge variant="outline" className={cn('text-xs', platformColors[r.platform])}>{r.platform}</Badge> },
    { key: 'content', header: 'Content', render: (r) => <span className="text-sm text-muted-foreground line-clamp-1 max-w-[200px]">{r.content}</span> },
    { key: 'likes', header: 'Likes', hideOnMobile: true, render: (r) => <span className="text-sm">{r.likes.toLocaleString()}</span> },
    { key: 'comments', header: 'Comments', hideOnTablet: true, render: (r) => <span className="text-sm">{r.comments}</span> },
    { key: 'shares', header: 'Shares', hideOnMobile: true, render: (r) => <span className="text-sm">{r.shares}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];
  return (
    <ModulePageTemplate title="Social Media" description={`${socialPosts.length} posts`} addLabel="New Post" addFields={[{ name: 'platform', label: 'Platform', placeholder: 'LinkedIn' }, { name: 'content', label: 'Content', placeholder: 'Post content...' }]}>
      <DataTable data={socialPosts} columns={columns} searchKeys={['content', 'platform']} searchPlaceholder="Search posts..." filterOptions={[{ label: 'All Platforms', value: 'platform', options: ['Twitter', 'LinkedIn', 'Facebook', 'Instagram'].map(s => ({ label: s, value: s })) }]} emptyIcon={<Share2 className="h-7 w-7 text-muted-foreground" />} />
    </ModulePageTemplate>
  );
}
