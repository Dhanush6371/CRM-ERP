import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, List, LayoutGrid, CheckSquare, Clock, User, Building2 } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { tasks as initialTasks } from '@/data/mock';
import type { Task, TaskStatus } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const priorityColors: Record<string, string> = {
  Urgent: 'bg-destructive/10 text-destructive border-destructive/20',
  High: 'bg-warning/10 text-warning border-warning/20',
  Medium: 'bg-primary/10 text-primary border-primary/20',
  Low: 'bg-muted text-muted-foreground border-border',
};

const priorityDot: Record<string, string> = {
  Urgent: 'bg-destructive',
  High: 'bg-warning',
  Medium: 'bg-primary',
  Low: 'bg-muted-foreground',
};

const boardColumns: { status: TaskStatus; label: string; color: string }[] = [
  { status: 'Todo', label: 'To Do', color: 'border-t-muted-foreground' },
  { status: 'In Progress', label: 'In Progress', color: 'border-t-primary' },
  { status: 'Done', label: 'Done', color: 'border-t-success' },
];

export function TasksPage() {
  const [view, setView] = useState<'list' | 'board'>('list');
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) =>
      t.id === id ? { ...t, status: t.status === 'Done' ? 'Todo' : 'Done' } : t
    ));
    toast({ title: 'Task updated', description: 'Task status has been changed.' });
  };

  const isOverdue = (date: string) => new Date(date) < new Date() && new Date(date).toDateString() !== new Date().toDateString();

  return (
    <div>
      <PageHeader title="Tasks" description={`${tasks.filter(t => t.status !== 'Done').length} open tasks`}>
        <div className="flex items-center gap-1 rounded-lg border p-1">
          <Button variant={view === 'list' ? 'default' : 'ghost'} size="sm" onClick={() => setView('list')} className="gap-1.5">
            <List className="h-4 w-4" />
            List
          </Button>
          <Button variant={view === 'board' ? 'default' : 'ghost'} size="sm" onClick={() => setView('board')} className="gap-1.5">
            <LayoutGrid className="h-4 w-4" />
            Board
          </Button>
        </div>
        <Button size="sm" onClick={() => toast({ title: 'Task created', description: 'A new task has been added.' })}>
          <Plus className="mr-2 h-4 w-4" />
          New Task
        </Button>
      </PageHeader>

      {view === 'list' ? (
        <Card className="card-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="w-10 px-4 py-3" />
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Task</th>
                  <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground md:table-cell">Assignee</th>
                  <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground lg:table-cell">Related To</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Due Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Priority</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {tasks.slice(0, 20).map((task) => (
                  <tr key={task.id} className="border-b transition-colors last:border-0 hover:bg-accent/40">
                    <td className="px-4 py-3">
                      <Checkbox
                        checked={task.status === 'Done'}
                        onCheckedChange={() => toggleTask(task.id)}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <p className={cn('text-sm font-medium', task.status === 'Done' && 'line-through text-muted-foreground')}>
                        {task.title}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">{task.description}</p>
                    </td>
                    <td className="hidden px-4 py-3 md:table-cell">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-3.5 w-3.5" />
                        {task.assignee}
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 lg:table-cell">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="h-3.5 w-3.5" />
                        {task.relatedTo}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        'flex items-center gap-1 text-sm',
                        isOverdue(task.dueDate) && task.status !== 'Done' ? 'text-destructive font-medium' : 'text-muted-foreground'
                      )}>
                        <Clock className="h-3.5 w-3.5" />
                        {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className={cn('text-xs', priorityColors[task.priority])}>
                        <span className={cn('mr-1.5 h-1.5 w-1.5 rounded-full', priorityDot[task.priority])} />
                        {task.priority}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={task.status === 'Done' ? 'default' : 'secondary'} className="text-xs">
                        {task.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {boardColumns.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.status);
            return (
              <div key={col.status} className={cn('rounded-2xl border-t-4 bg-card', col.color)}>
                <div className="flex items-center justify-between p-3 pb-2">
                  <span className="text-sm font-semibold">{col.label}</span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{colTasks.length}</span>
                </div>
                <div className="space-y-2 p-2 pt-0">
                  {colTasks.map((task) => (
                    <motion.div
                      key={task.id}
                      layout
                      whileHover={{ y: -2 }}
                      className="rounded-xl border bg-background p-3 shadow-sm"
                    >
                      <div className="flex items-start gap-2">
                        <Checkbox
                          checked={task.status === 'Done'}
                          onCheckedChange={() => toggleTask(task.id)}
                          className="mt-0.5"
                        />
                        <div className="min-w-0 flex-1">
                          <p className={cn('text-sm font-medium', task.status === 'Done' && 'line-through text-muted-foreground')}>
                            {task.title}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-muted-foreground">{task.description}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <Badge variant="outline" className={cn('text-xs', priorityColors[task.priority])}>
                          {task.priority}
                        </Badge>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                  {colTasks.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <CheckSquare className="h-6 w-6 text-muted-foreground/40" />
                      <p className="mt-2 text-xs text-muted-foreground">No tasks here</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
