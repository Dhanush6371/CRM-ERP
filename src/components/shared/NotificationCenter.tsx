import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, CheckCheck, Settings as SettingsIcon, X, Info, CheckCircle2,
  AlertTriangle, XCircle, type LucideIcon,
} from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface ENotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  module: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'normal' | 'high';
}

const typeConfig: Record<string, { icon: LucideIcon; color: string; bg: string }> = {
  info: { icon: Info, color: 'text-primary', bg: 'bg-primary/10' },
  success: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success/10' },
  warning: { icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10' },
  error: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/10' },
};

const priorityColors: Record<string, string> = {
  high: 'border-l-destructive',
  normal: 'border-l-primary',
  low: 'border-l-muted-foreground',
};

function timeAgo(date: string): string {
  const diff = Date.now() - new Date(date).getTime();
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000);
  const mins = Math.floor(diff / 60000);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  return `${mins}m ago`;
}

const mockNotifications: ENotification[] = [
  { id: '1', type: 'warning', module: 'Accounting', title: 'Invoice Overdue', message: 'INV-2024-0008 from Globex Inc is 23 days overdue ($18,500).', timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), read: false, priority: 'high' },
  { id: '2', type: 'success', module: 'Sales', title: 'Deal Won!', message: 'Acme Corp — Annual License deal ($85,000) has been closed as Won.', timestamp: new Date(Date.now() - 3600000 * 5).toISOString(), read: false, priority: 'high' },
  { id: '3', type: 'error', module: 'Inventory', title: 'Low Stock Alert', message: '4 products are below reorder threshold. Review and create purchase orders.', timestamp: new Date(Date.now() - 3600000 * 8).toISOString(), read: false, priority: 'normal' },
  { id: '4', type: 'info', module: 'HR', title: 'Leave Request', message: 'Jordan Lee requested 3 days of annual leave starting Monday.', timestamp: new Date(Date.now() - 86400000).toISOString(), read: false, priority: 'normal' },
  { id: '5', type: 'info', module: 'Manufacturing', title: 'Production Complete', message: 'MO-2024-0015 for Laptop Pro 15 (250 units) has been completed.', timestamp: new Date(Date.now() - 86400000 * 2).toISOString(), read: true, priority: 'normal' },
  { id: '6', type: 'warning', module: 'Projects', title: 'Project Behind Schedule', message: 'Website Redesign project is 15% behind planned progress.', timestamp: new Date(Date.now() - 86400000 * 2).toISOString(), read: true, priority: 'high' },
  { id: '7', type: 'success', module: 'Accounting', title: 'Payment Received', message: 'Payment of $12,500 received from Stark Industries.', timestamp: new Date(Date.now() - 86400000 * 3).toISOString(), read: true, priority: 'low' },
  { id: '8', type: 'info', module: 'Helpdesk', title: 'New Ticket Assigned', message: 'TKT-2024-0012 has been assigned to you. Priority: High.', timestamp: new Date(Date.now() - 86400000 * 4).toISOString(), read: true, priority: 'normal' },
  { id: '9', type: 'success', module: 'Marketing', title: 'Campaign Milestone', message: 'Summer Sale campaign reached 50,000 recipients with 24% open rate.', timestamp: new Date(Date.now() - 86400000 * 5).toISOString(), read: true, priority: 'low' },
  { id: '10', type: 'info', module: 'Purchasing', title: 'RFQ Response', message: 'Vendor Acme Corp submitted a quote for RFQ-2024-0003.', timestamp: new Date(Date.now() - 86400000 * 6).toISOString(), read: true, priority: 'low' },
];

const moduleFilters = ['All', 'Sales', 'Accounting', 'Inventory', 'Manufacturing', 'HR', 'Projects', 'Helpdesk', 'Marketing', 'Purchasing'];

interface NotificationCenterProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NotificationCenter({ open, onOpenChange }: NotificationCenterProps) {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState('All');
  const [showSettings, setShowSettings] = useState(false);

  const filtered = filter === 'All' ? notifications : notifications.filter((n) => n.module === filter);
  const grouped = useMemo(() => {
    const groups: Record<string, ENotification[]> = {};
    filtered.forEach((n) => {
      if (!groups[n.module]) groups[n.module] = [];
      groups[n.module].push(n);
    });
    return groups;
  }, [filtered]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const toggleRead = (id: string) => setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: !n.read } : n));

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto scrollbar-thin sm:max-w-md p-0">
        <SheetHeader className="sr-only">
          <SheetTitle>Notifications</SheetTitle>
          <SheetDescription>Enterprise notification center</SheetDescription>
        </SheetHeader>

        <div className="flex items-center justify-between border-b px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-destructive text-[8px] font-bold text-destructive-foreground flex items-center justify-center">{unreadCount}</span>}
            </div>
            <h2 className="font-display text-lg font-bold">Notifications</h2>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setShowSettings(!showSettings)}>
              <SettingsIcon className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={markAllRead} disabled={unreadCount === 0}>
              <CheckCheck className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onOpenChange(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Settings panel */}
        <AnimatePresence>
          {showSettings && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-b">
              <div className="space-y-1 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Notification Preferences</p>
                {['Sales', 'Accounting', 'Inventory', 'HR', 'Projects'].map((mod) => (
                  <div key={mod} className="flex items-center justify-between rounded-lg p-2 hover:bg-accent/40">
                    <span className="text-sm">{mod}</span>
                    <input type="checkbox" defaultChecked className="h-4 w-4 rounded border" />
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Module filters */}
        <div className="flex gap-1.5 overflow-x-auto border-b px-4 py-2.5 scrollbar-thin">
          {moduleFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'shrink-0 rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                filter === f ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-accent'
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Notifications grouped by module */}
        <div className="p-3">
          {Object.entries(grouped).map(([module, items]) => (
            <div key={module} className="mb-4">
              <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{module}</p>
              <div className="space-y-2">
                {items.map((n) => {
                  const config = typeConfig[n.type];
                  const Icon = config.icon;
                  return (
                    <motion.div
                      key={n.id}
                      layout
                      onClick={() => toggleRead(n.id)}
                      className={cn(
                        'flex gap-3 rounded-xl border-l-2 border bg-card p-3 transition-colors hover:bg-accent/30',
                        priorityColors[n.priority],
                        !n.read && 'bg-primary/5'
                      )}
                    >
                      <div className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', config.bg)}>
                        <Icon className={cn('h-4 w-4', config.color)} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-semibold">{n.title}</p>
                          {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />}
                        </div>
                        <p className="mt-0.5 text-sm text-muted-foreground">{n.message}</p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <Badge variant="outline" className="text-[10px]">{n.module}</Badge>
                          <span className="text-[10px] text-muted-foreground">{timeAgo(n.timestamp)}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
