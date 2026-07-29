import { useState } from 'react';
import { Folder, FileText, Image, File, Sheet, Share2 } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { files } from '@/data/documents';
import type { FileItem } from '@/types/erp';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const fileIcons: Record<string, typeof File> = {
  folder: Folder,
  pdf: FileText,
  image: Image,
  doc: FileText,
  sheet: Sheet,
};
const fileColors: Record<string, string> = {
  folder: 'bg-warning/10 text-warning',
  pdf: 'bg-destructive/10 text-destructive',
  image: 'bg-success/10 text-success',
  doc: 'bg-primary/10 text-primary',
  sheet: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
};

function FileGrid({ items }: { items: FileItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {items.map((f) => {
        const Icon = fileIcons[f.type] ?? File;
        return (
          <Card key={f.id} className="card-premium cursor-pointer" onClick={() => toast({ title: f.name, description: `${f.size} · Modified ${new Date(f.modified).toLocaleDateString()}` })}>
            <CardContent className="p-4">
              <div className={cn('flex h-12 w-12 items-center justify-center rounded-xl mb-3', fileColors[f.type])}>
                <Icon className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium truncate">{f.name}</p>
              <p className="text-xs text-muted-foreground">{f.size}</p>
              <p className="text-xs text-muted-foreground truncate">{f.owner}</p>
              {f.shared && (
                <Badge variant="secondary" className="mt-2 gap-1 text-xs">
                  <Share2 className="h-3 w-3" />
                  Shared
                </Badge>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export function FilesPage() {
  return (
    <ModulePageTemplate title="File Manager" description={`${files.length} files and folders`} addLabel="Upload File" addFields={[{ name: 'name', label: 'File Name', placeholder: 'document.pdf' }]}>
      <FileGrid items={files} />
    </ModulePageTemplate>
  );
}
