import type { ReactNode } from 'react';
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface DetailField {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
}

interface DetailDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  badge?: { text: string; className?: string };
  fields?: DetailField[];
  highlightField?: { label: string; value: string };
  children?: ReactNode;
  actions?: ReactNode;
}

export function DetailDrawer({
  open, onOpenChange, title, subtitle, badge, fields = [], highlightField, children, actions,
}: DetailDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto scrollbar-thin sm:max-w-md">
        <SheetHeader className="pb-0">
          <SheetDescription className="sr-only">Details</SheetDescription>
          <SheetTitle className="sr-only">{title}</SheetTitle>
        </SheetHeader>
        <div className="mt-2">
          {badge && (
            <Badge variant="outline" className={cn('mb-3 text-xs', badge.className)}>
              {badge.text}
            </Badge>
          )}
          <h2 className="font-display text-xl font-bold">{title}</h2>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}

          {highlightField && (
            <div className="mt-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 p-4">
              <p className="text-sm text-muted-foreground">{highlightField.label}</p>
              <p className="mt-1 text-2xl font-bold">{highlightField.value}</p>
            </div>
          )}

          {fields.length > 0 && (
            <div className="mt-6 space-y-3">
              {fields.map((field) => (
                <div key={field.label} className="flex items-center gap-3 text-sm">
                  {field.icon && <span className="text-muted-foreground">{field.icon}</span>}
                  <span className="text-muted-foreground">{field.label}:</span>
                  <span className="font-medium">{field.value}</span>
                </div>
              ))}
            </div>
          )}

          {children}

          <div className="mt-8 flex gap-2">
            {actions ?? (
              <>
                <Button className="flex-1">Edit</Button>
                <Button variant="outline" className="flex-1">View Details</Button>
              </>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
