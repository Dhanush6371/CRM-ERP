import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';

interface ModulePageTemplateProps {
  title: string;
  description: string;
  recordCount?: number;
  addLabel?: string;
  addFields?: { name: string; label: string; placeholder?: string; type?: string; half?: boolean }[];
  children: ReactNode;
}

export function ModulePageTemplate({
  title, description, recordCount, addLabel = 'Add Record', addFields = [], children,
}: ModulePageTemplateProps) {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div>
      <PageHeader title={title} description={description}>
        <Button size="sm" onClick={() => setAddOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          {addLabel}
        </Button>
      </PageHeader>

      {children}

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{addLabel}</DialogTitle>
            <DialogDescription>Create a new record. This is a demo — no data is saved.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {addFields.map((field) => (
              <div key={field.name} className={field.half ? 'inline-block w-[calc(50%-8px)] pr-2' : 'block'}>
                <Label>{field.label}</Label>
                <Input type={field.type ?? 'text'} placeholder={field.placeholder} className="mt-1.5" />
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={() => {
              setAddOpen(false);
              toast({ title: 'Record created', description: 'The record has been added successfully.' });
            }}>
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
