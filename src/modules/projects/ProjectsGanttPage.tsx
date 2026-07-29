import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { projects } from '@/data/projects';
import type { Project } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Planning: 'bg-amber-500',
  'In Progress': 'bg-blue-500',
  'On Hold': 'bg-rose-500',
  Completed: 'bg-emerald-500',
  Cancelled: 'bg-slate-500',
};

const DAY_WIDTH = 3; // px per day

export function ProjectsGanttPage() {
  const [localProjects] = useState(projects);

  const sorted = [...localProjects].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  );

  const minDate = new Date(sorted[0].startDate).getTime();
  const maxDate = Math.max(
    ...sorted.map((p) => new Date(p.endDate).getTime()),
  );

  const totalDays = Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24)) + 1;
  const timelineWidth = totalDays * DAY_WIDTH;

  // Month markers
  const months: { label: string; offset: number }[] = [];
  const cursor = new Date(minDate);
  cursor.setDate(1);
  if (cursor.getTime() < minDate) cursor.setMonth(cursor.getMonth() + 1);
  while (cursor.getTime() < maxDate) {
    const offset = Math.ceil((cursor.getTime() - minDate) / (1000 * 60 * 60 * 24)) * DAY_WIDTH;
    months.push({ label: cursor.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }), offset });
    cursor.setMonth(cursor.getMonth() + 1);
  }

  const dayOffset = (date: string) =>
    Math.ceil((new Date(date).getTime() - minDate) / (1000 * 60 * 60 * 24)) * DAY_WIDTH;

  return (
    <div>
      <PageHeader title="Projects Timeline" description="Gantt-style view of project schedules" />

      <div className="card-premium overflow-x-auto rounded-xl">
        <div className="min-w-max p-4">
          {/* Header: month markers */}
          <div className="relative mb-2 h-6 border-b" style={{ width: timelineWidth }}>
            {months.map((m) => (
              <div
                key={m.label}
                className="absolute top-0 text-xs text-muted-foreground"
                style={{ left: m.offset }}
              >
                {m.label}
              </div>
            ))}
          </div>

          {/* Rows */}
          <div className="space-y-2">
            {sorted.map((p) => {
              const start = dayOffset(p.startDate);
              const width = Math.max(
                DAY_WIDTH * 5,
                dayOffset(p.endDate) - start,
              );
              return (
                <div key={p.id} className="group flex items-center gap-3">
                  <div className="w-40 shrink-0 truncate text-sm font-medium" title={p.name}>
                    {p.name}
                  </div>
                  <div className="relative h-8 flex-1 rounded-md bg-muted/30" style={{ minWidth: timelineWidth }}>
                    <div
                      className={cn(
                        'absolute top-1 h-6 rounded-md text-[10px] font-medium text-white shadow-sm transition-all group-hover:brightness-110',
                        statusColors[p.status],
                      )}
                      style={{ left: start, width }}
                      title={`${p.name} — ${p.status}`}
                    >
                      <span className="flex h-full items-center justify-center truncate px-2">
                        {p.progress}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
