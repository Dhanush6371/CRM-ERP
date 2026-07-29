import { motion } from 'framer-motion';
import {
  FileText, RefreshCw, MessageSquare, GitBranch, Paperclip,
  Calendar, Mail, DollarSign, UserPlus, type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TimelineEvent {
  id: string;
  type: 'created' | 'updated' | 'comment' | 'status' | 'attachment' | 'meeting' | 'email' | 'payment';
  title: string;
  description: string;
  user: string;
  avatar?: string;
  timestamp: string;
}

const eventConfig: Record<TimelineEvent['type'], { icon: LucideIcon; color: string; bg: string }> = {
  created: { icon: UserPlus, color: 'text-primary', bg: 'bg-primary/10' },
  updated: { icon: RefreshCw, color: 'text-chart-4', bg: 'bg-chart-4/10' },
  comment: { icon: MessageSquare, color: 'text-chart-5', bg: 'bg-chart-5/10' },
  status: { icon: GitBranch, color: 'text-warning', bg: 'bg-warning/10' },
  attachment: { icon: Paperclip, color: 'text-muted-foreground', bg: 'bg-muted' },
  meeting: { icon: Calendar, color: 'text-success', bg: 'bg-success/10' },
  email: { icon: Mail, color: 'text-primary', bg: 'bg-primary/10' },
  payment: { icon: DollarSign, color: 'text-success', bg: 'bg-success/10' },
};

function timeAgo(date: string): string {
  const diff = Date.now() - new Date(date).getTime();
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  const mins = Math.floor(diff / 60000);
  return `${mins}m ago`;
}

export function ActivityTimeline({ events }: { events: TimelineEvent[] }) {
  return (
    <div className="relative">
      <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border" />
      <div className="space-y-4">
        {events.map((event, i) => {
          const config = eventConfig[event.type];
          const Icon = config.icon;
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: i * 0.03 }}
              className="flex gap-3"
            >
              <div className={cn('relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background ring-2 ring-border')}>
                <div className={cn('flex h-8 w-8 items-center justify-center rounded-full', config.bg)}>
                  <Icon className={cn('h-4 w-4', config.color)} />
                </div>
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{event.title}</p>
                  <span className="text-xs text-muted-foreground">{timeAgo(event.timestamp)}</span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{event.description}</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  {event.avatar ? (
                    <img src={event.avatar} alt={event.user} className="h-4 w-4 rounded-full" />
                  ) : (
                    <div className="flex h-4 w-4 items-center justify-center rounded-full bg-muted text-[8px] font-bold text-muted-foreground">
                      {event.user.split(' ').map((n) => n[0]).join('')}
                    </div>
                  )}
                  <span className="text-xs text-muted-foreground">{event.user}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function generateMockTimeline(entityName: string): TimelineEvent[] {
  const now = Date.now();
  return [
    { id: '1', type: 'created', title: 'Record created', description: `${entityName} was created in the system.`, user: 'Alex Morgan', timestamp: new Date(now - 86400000 * 30).toISOString() },
    { id: '2', type: 'updated', title: 'Details updated', description: 'Contact information and billing address were updated.', user: 'Sam Carter', timestamp: new Date(now - 86400000 * 15).toISOString() },
    { id: '3', type: 'email', title: 'Email sent', description: 'Welcome email with onboarding checklist was sent.', user: 'Jordan Lee', timestamp: new Date(now - 86400000 * 7).toISOString() },
    { id: '4', type: 'status', title: 'Status changed', description: 'Status changed from "Lead" to "Active Customer".', user: 'Alex Morgan', timestamp: new Date(now - 86400000 * 5).toISOString() },
    { id: '5', type: 'meeting', title: 'Meeting scheduled', description: 'Quarterly review meeting scheduled for next week.', user: 'Taylor Reed', timestamp: new Date(now - 86400000 * 3).toISOString() },
    { id: '6', type: 'attachment', title: 'Attachment uploaded', description: 'Signed contract PDF was uploaded to the record.', user: 'Casey Brooks', timestamp: new Date(now - 86400000 * 2).toISOString() },
    { id: '7', type: 'comment', title: 'Comment added', description: '"Customer requested additional training sessions for their team."', user: 'Sam Carter', timestamp: new Date(now - 86400000).toISOString() },
    { id: '8', type: 'payment', title: 'Payment received', description: 'Payment of $12,500 was received and applied to the account.', user: 'Alex Morgan', timestamp: new Date(now - 3600000 * 6).toISOString() },
  ];
}
