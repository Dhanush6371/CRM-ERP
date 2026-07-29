import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone, Mail, Users, FileText, CheckSquare, Plus,
  Search, Filter,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { activities } from '@/data/mock';
import type { ActivityType } from '@/types';
import { cn } from '@/lib/utils';

const typeConfig: Record<ActivityType, { icon: typeof Phone; color: string; bg: string; ring: string }> = {
  Call: { icon: Phone, color: 'text-primary', bg: 'bg-primary/10', ring: 'ring-primary/20' },
  Email: { icon: Mail, color: 'text-success', bg: 'bg-success/10', ring: 'ring-success/20' },
  Meeting: { icon: Users, color: 'text-warning', bg: 'bg-warning/10', ring: 'ring-warning/20' },
  Note: { icon: FileText, color: 'text-chart-4', bg: 'bg-chart-4/10', ring: 'ring-chart-4/20' },
  Task: { icon: CheckSquare, color: 'text-chart-5', bg: 'bg-chart-5/10', ring: 'ring-chart-5/20' },
};

function groupByDate(items: typeof activities) {
  const groups: Record<string, typeof activities> = {};
  items.forEach((a) => {
    const key = new Date(a.timestamp).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    if (!groups[key]) groups[key] = [];
    groups[key].push(a);
  });
  return groups;
}

export function ActivitiesPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filtered = activities.filter((a) => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.contact.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'all' || a.type === typeFilter;
    return matchSearch && matchType;
  });

  const grouped = groupByDate(filtered);

  return (
    <div>
      <PageHeader title="Activities" description="Timeline of all interactions and events">
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Log Activity
        </Button>
      </PageHeader>

      {/* Filters */}
      <Card className="card-premium mb-4">
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search activities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Call">Calls</SelectItem>
              <SelectItem value="Email">Emails</SelectItem>
              <SelectItem value="Meeting">Meetings</SelectItem>
              <SelectItem value="Note">Notes</SelectItem>
              <SelectItem value="Task">Tasks</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border" />

        <div className="space-y-8">
          {Object.entries(grouped).map(([date, items], groupIdx) => (
            <motion.div
              key={date}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: groupIdx * 0.05 }}
            >
              {/* Date label */}
              <div className="mb-4 ml-12">
                <Badge variant="secondary" className="text-xs font-medium">{date}</Badge>
              </div>

              {/* Items */}
              <div className="space-y-3">
                {items.map((act) => {
                  const config = typeConfig[act.type];
                  const Icon = config.icon;
                  return (
                    <div key={act.id} className="flex gap-4">
                      {/* Dot */}
                      <div className={cn('relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background ring-2', config.ring)}>
                        <div className={cn('flex h-8 w-8 items-center justify-center rounded-full', config.bg)}>
                          <Icon className={cn('h-4 w-4', config.color)} />
                        </div>
                      </div>

                      {/* Content */}
                      <Card className="card-premium flex-1">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className={cn('text-xs', config.bg, config.color)}>
                                  {act.type}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  {new Date(act.timestamp).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                                </span>
                              </div>
                              <p className="mt-2 text-sm font-medium">{act.title}</p>
                              <p className="mt-1 text-sm text-muted-foreground">{act.description}</p>
                            </div>
                            <img src={act.avatar} alt={act.contact} className="h-8 w-8 rounded-full" />
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
              <FileText className="h-7 w-7 text-muted-foreground" />
            </div>
            <p className="mt-4 text-sm font-medium">No activities found</p>
            <p className="mt-1 text-xs text-muted-foreground">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
