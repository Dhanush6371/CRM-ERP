import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/layout/PageHeader';
import { StatCard } from './StatCard';

interface StatItem {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down';
  icon: ReactNode;
  iconClass?: string;
}

interface ModuleDashboardProps {
  title: string;
  description: string;
  stats: StatItem[];
  children: ReactNode;
  headerActions?: ReactNode;
}

export function ModuleDashboard({ title, description, stats, children, headerActions }: ModuleDashboardProps) {
  return (
    <div>
      <PageHeader title={title} description={description}>
        {headerActions}
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} index={i} />
        ))}
      </div>

      <div className="mt-6">{children}</div>
    </div>
  );
}
