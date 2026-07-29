import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, MoreHorizontal, Mail, Phone, Building2, TrendingUp } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { leads as initialLeads } from '@/data/mock';
import type { Lead, LeadStatus } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const columns: { status: LeadStatus; color: string; dot: string }[] = [
  { status: 'New', color: 'border-t-blue-500', dot: 'bg-blue-500' },
  { status: 'Contacted', color: 'border-t-amber-500', dot: 'bg-amber-500' },
  { status: 'Qualified', color: 'border-t-violet-500', dot: 'bg-violet-500' },
  { status: 'Proposal', color: 'border-t-cyan-500', dot: 'bg-cyan-500' },
  { status: 'Won', color: 'border-t-emerald-500', dot: 'bg-emerald-500' },
  { status: 'Lost', color: 'border-t-rose-500', dot: 'bg-rose-500' },
];

export function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<LeadStatus | null>(null);

  const handleDrop = (status: LeadStatus) => {
    if (!draggedId) return;
    setLeads((prev) => prev.map((l) => l.id === draggedId ? { ...l, status } : l));
    setDraggedId(null);
    setDragOver(null);
    toast({ title: 'Lead moved', description: `Lead moved to ${status}.` });
  };

  return (
    <div>
      <PageHeader title="Leads" description="Drag and drop leads across pipeline stages">
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add Lead
        </Button>
      </PageHeader>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
        {columns.map((col) => {
          const colLeads = leads.filter((l) => l.status === col.status);
          return (
            <div
              key={col.status}
              onDragOver={(e) => { e.preventDefault(); setDragOver(col.status); }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => handleDrop(col.status)}
              className={cn(
                'w-72 shrink-0 rounded-2xl border-t-4 bg-card transition-colors',
                col.color,
                dragOver === col.status && 'ring-2 ring-primary/40 bg-primary/5'
              )}
            >
              {/* Column header */}
              <div className="flex items-center justify-between p-3 pb-2">
                <div className="flex items-center gap-2">
                  <span className={cn('h-2 w-2 rounded-full', col.dot)} />
                  <span className="text-sm font-semibold">{col.status}</span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    {colLeads.length}
                  </span>
                </div>
                <button className="rounded-md p-1 text-muted-foreground hover:bg-accent">
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Cards */}
              <div className="space-y-2 p-2 pt-0">
                {colLeads.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <p className="text-xs text-muted-foreground">Drop leads here</p>
                  </div>
                ) : colLeads.map((lead) => (
                  <motion.div
                    key={lead.id}
                    layout
                    draggable
                    onDragStart={() => setDraggedId(lead.id)}
                    onDragEnd={() => setDraggedId(null)}
                    whileHover={{ y: -2 }}
                    className={cn(
                      'cursor-grab rounded-xl border bg-background p-3 shadow-sm transition-shadow hover:shadow-md active:cursor-grabbing',
                      draggedId === lead.id && 'opacity-40'
                    )}
                  >
                    <div className="flex items-start gap-2.5">
                      <img src={lead.avatar} alt={lead.name} className="h-8 w-8 rounded-full" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{lead.name}</p>
                        <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                          <Building2 className="h-3 w-3" />
                          {lead.company}
                        </p>
                      </div>
                      <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                    </div>

                    {/* Score bar */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Score</span>
                        <span className="font-medium">{lead.score}%</span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className={cn('h-full rounded-full', lead.score > 70 ? 'bg-success' : lead.score > 40 ? 'bg-warning' : 'bg-destructive')}
                          style={{ width: `${lead.score}%` }}
                        />
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <TrendingUp className="h-3 w-3" />
                        ${(lead.value / 1000).toFixed(0)}k
                      </div>
                      <Badge variant="outline" className="text-[10px]">{lead.source}</Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
