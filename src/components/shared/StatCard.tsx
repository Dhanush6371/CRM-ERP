import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down';
  icon: ReactNode;
  iconClass?: string;
  index?: number;
}

export function StatCard({ label, value, change, trend, icon, iconClass, index = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card className="card-premium">
        <CardContent className="p-5">
          <div className="flex items-start justify-between">
            <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl', iconClass ?? 'bg-primary/10 text-primary')}>
              {icon}
            </div>
            {change && (
              <div className={cn(
                'flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold',
                trend === 'up' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
              )}>
                {trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {change}
              </div>
            )}
          </div>
          <p className="mt-4 text-2xl font-bold tracking-tight">{value}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">{label}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
