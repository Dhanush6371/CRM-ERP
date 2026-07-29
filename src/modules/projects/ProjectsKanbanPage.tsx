import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/layout/PageHeader';
import { projects } from '@/data/projects';
import type { Project } from '@/types/erp';
import { cn } from '@/lib/utils';

const columns: { status: Project['status']; color: string; dot: string }[] = [
  { status: 'Planning', color: 'border-amber-500/30', dot: 'bg-amber-500' },
  { status: 'In Progress', color: 'border-blue-500/30', dot: 'bg-blue-500' },
  { status: 'On Hold', color: 'border-rose-500/30', dot: 'bg-rose-500' },
  { status: 'Completed', color: 'border-emerald-500/30', dot: 'bg-emerald-500' },
  { status: 'Cancelled', color: 'border-slate-500/30', dot: 'bg-slate-500' },
];

export function ProjectsKanbanPage() {
  const [localProjects] = useState(projects);

  return (
    <div>
      <PageHeader title="Projects Kanban" description="Drag-free board view of all projects by status" />

      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((col) => {
          const items = localProjects.filter((p) => p.status === col.status);
          return (
            <div key={col.status} className="flex w-72 shrink-0 flex-col">
              <div className={cn('mb-3 flex items-center gap-2 rounded-lg border-b-2 pb-2', col.color)}>
                <span className={cn('h-2.5 w-2.5 rounded-full', col.dot)} />
                <h3 className="text-sm font-semibold">{col.status}</h3>
                <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{items.length}</span>
              </div>

              <div className="flex flex-col gap-3">
                {items.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.04 }}
                    whileHover={{ y: -2 }}
                    className="card-premium cursor-pointer rounded-xl p-4"
                  >
                    <p className="text-sm font-semibold">{p.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{p.client}</p>

                    <div className="mt-3 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${p.progress}%` }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{p.progress}%</span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{p.manager}</span>
                      <span className="text-xs font-bold">${(p.budget / 1000).toFixed(0)}k</span>
                    </div>
                  </motion.div>
                ))}

                {items.length === 0 && (
                  <div className="rounded-xl border border-dashed py-8 text-center text-xs text-muted-foreground">
                    No projects
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
