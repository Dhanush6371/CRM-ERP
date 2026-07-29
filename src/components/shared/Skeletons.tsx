import { Card, CardContent } from '@/components/ui/card';

export function TableSkeleton({ rows = 8, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <Card className="card-premium overflow-hidden">
      <div className="border-b bg-muted/30 px-4 py-3">
        <div className="flex gap-4">
          {Array.from({ length: cols }).map((_, i) => (
            <div key={i} className="h-4 flex-1 animate-pulse rounded bg-muted" />
          ))}
        </div>
      </div>
      <CardContent className="p-0">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="flex gap-4 border-b px-4 py-3 last:border-0">
            {Array.from({ length: cols }).map((_, c) => (
              <div key={c} className="flex-1">
                <div className="h-4 animate-pulse rounded bg-muted" style={{ width: `${60 + ((r + c) % 4) * 10}%` }} />
              </div>
            ))}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function CardGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="card-premium">
          <CardContent className="p-5">
            <div className="h-12 w-12 animate-pulse rounded-xl bg-muted" />
            <div className="mt-4 h-6 w-24 animate-pulse rounded bg-muted" />
            <div className="mt-2 h-4 w-32 animate-pulse rounded bg-muted" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
