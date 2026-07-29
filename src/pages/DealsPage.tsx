import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, LayoutGrid, Table as TableIcon, MoreHorizontal, DollarSign,
  Calendar, User, TrendingUp, X,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription,
} from '@/components/ui/sheet';
import { deals as allDeals } from '@/data/mock';
import type { Deal, DealStage } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const stages: { stage: DealStage; color: string }[] = [
  { stage: 'Lead', color: 'border-t-blue-500' },
  { stage: 'Qualified', color: 'border-t-violet-500' },
  { stage: 'Proposal', color: 'border-t-cyan-500' },
  { stage: 'Negotiation', color: 'border-t-amber-500' },
  { stage: 'Closed Won', color: 'border-t-emerald-500' },
  { stage: 'Closed Lost', color: 'border-t-rose-500' },
];

const stageBadge: Record<string, string> = {
  'Lead': 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  'Qualified': 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  'Proposal': 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
  'Negotiation': 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  'Closed Won': 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'Closed Lost': 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export function DealsPage() {
  const [view, setView] = useState<'pipeline' | 'table'>('pipeline');
  const [selected, setSelected] = useState<Deal | null>(null);

  const totalValue = useMemo(() => allDeals.reduce((sum, d) => sum + d.value, 0), []);

  return (
    <div>
      <PageHeader title="Deals" description={`${allDeals.length} deals · $${(totalValue / 1000000).toFixed(1)}M total pipeline`}>
        <div className="flex items-center gap-1 rounded-lg border p-1">
          <Button
            variant={view === 'pipeline' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setView('pipeline')}
            className="gap-1.5"
          >
            <LayoutGrid className="h-4 w-4" />
            Pipeline
          </Button>
          <Button
            variant={view === 'table' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setView('table')}
            className="gap-1.5"
          >
            <TableIcon className="h-4 w-4" />
            Table
          </Button>
        </div>
        <Button size="sm" onClick={() => toast({ title: 'Deal created', description: 'A new deal has been added to your pipeline.' })}>
          <Plus className="mr-2 h-4 w-4" />
          Add Deal
        </Button>
      </PageHeader>

      {view === 'pipeline' ? (
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
          {stages.map((s) => {
            const stageDeals = allDeals.filter((d) => d.stage === s.stage);
            const stageValue = stageDeals.reduce((sum, d) => sum + d.value, 0);
            return (
              <div key={s.stage} className={cn('w-72 shrink-0 rounded-2xl border-t-4 bg-card', s.color)}>
                <div className="p-3 pb-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">{s.stage}</span>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{stageDeals.length}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">${(stageValue / 1000).toFixed(0)}k</p>
                </div>
                <div className="space-y-2 p-2 pt-0">
                  {stageDeals.map((deal) => (
                    <motion.div
                      key={deal.id}
                      whileHover={{ y: -2 }}
                      onClick={() => setSelected(deal)}
                      className="cursor-pointer rounded-xl border bg-background p-3 shadow-sm hover:shadow-md"
                    >
                      <p className="text-sm font-medium">{deal.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{deal.company}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-bold">${(deal.value / 1000).toFixed(0)}k</span>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <TrendingUp className="h-3 w-3" />
                          {deal.probability}%
                        </div>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${deal.probability}%` }} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <Card className="card-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Deal</th>
                  <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground md:table-cell">Company</th>
                  <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground lg:table-cell">Owner</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Value</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Stage</th>
                  <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:table-cell">Close Date</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {allDeals.slice(0, 20).map((deal) => (
                  <tr
                    key={deal.id}
                    onClick={() => setSelected(deal)}
                    className="cursor-pointer border-b transition-colors last:border-0 hover:bg-accent/40"
                  >
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium">{deal.title}</p>
                      <p className="text-xs text-muted-foreground">{deal.contact}</p>
                    </td>
                    <td className="hidden px-4 py-3 md:table-cell"><span className="text-sm">{deal.company}</span></td>
                    <td className="hidden px-4 py-3 lg:table-cell"><span className="text-sm text-muted-foreground">{deal.owner}</span></td>
                    <td className="px-4 py-3"><span className="text-sm font-bold">${(deal.value / 1000).toFixed(0)}k</span></td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className={cn('text-xs', stageBadge[deal.stage])}>{deal.stage}</Badge>
                    </td>
                    <td className="hidden px-4 py-3 sm:table-cell">
                      <span className="text-sm text-muted-foreground">
                        {new Date(deal.expectedClose).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right"><MoreHorizontal className="h-4 w-4 text-muted-foreground" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Deal Detail Drawer */}
      <Sheet open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <SheetContent className="w-full sm:max-w-md overflow-y-auto scrollbar-thin">
          {selected && (
            <>
              <SheetHeader className="pb-0">
                <SheetDescription className="sr-only">Deal details</SheetDescription>
                <SheetTitle className="sr-only">{selected.title}</SheetTitle>
              </SheetHeader>
              <div className="mt-2">
                <Badge variant="outline" className={cn('mb-3 text-xs', stageBadge[selected.stage])}>{selected.stage}</Badge>
                <h2 className="font-display text-xl font-bold">{selected.title}</h2>
                <p className="text-sm text-muted-foreground">{selected.company}</p>

                <div className="mt-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 p-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <DollarSign className="h-4 w-4" />
                    Deal Value
                  </div>
                  <p className="mt-1 text-3xl font-bold">${selected.value.toLocaleString()}</p>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Contact:</span>
                    <span className="font-medium">{selected.contact}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Owner:</span>
                    <span className="font-medium">{selected.owner}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Expected close:</span>
                    <span className="font-medium">{new Date(selected.expectedClose).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Probability:</span>
                    <span className="font-medium">{selected.probability}%</span>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="mb-2 text-sm font-medium">Win Probability</p>
                  <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${selected.probability}%` }} />
                  </div>
                </div>

                <div className="mt-8 flex gap-2">
                  <Button className="flex-1">Edit Deal</Button>
                  <Button variant="outline" className="flex-1">Add Note</Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
