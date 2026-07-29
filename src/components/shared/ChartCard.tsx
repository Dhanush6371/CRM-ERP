import type { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ChartCardProps {
  title: string;
  description?: string;
  badge?: string;
  badgeClass?: string;
  children: ReactNode;
  className?: string;
}

export function ChartCard({ title, description, badge, badgeClass, children, className }: ChartCardProps) {
  return (
    <Card className={`card-premium ${className ?? ''}`}>
      <CardHeader className="flex-row items-center justify-between pb-2">
        <div>
          <CardTitle>{title}</CardTitle>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>
        {badge && <Badge variant="secondary" className={badgeClass}>{badge}</Badge>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
