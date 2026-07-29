import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Bookmark, Search, Star, Copy, Play, Plus,
  BarChart3, User, Calculator, Package, Briefcase, Megaphone, FolderKanban,
  Mail, LifeBuoy, Search as SearchIcon, Factory, Truck,
  type LucideIcon,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { mockPrompts } from '@/modules/ai/mock';
import { mockAIService } from '@/modules/ai/services/mockAIService';
import type { PromptTemplate } from '@/modules/ai/types';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const iconMap: Record<string, LucideIcon> = {
  BarChart3, User, Calculator, Package, Briefcase, Megaphone, FolderKanban,
  Mail, LifeBuoy, Search: SearchIcon, Factory, Truck,
};

const categories = ['All', 'Sales', 'Finance', 'Inventory', 'HR', 'Marketing', 'Projects', 'Support', 'Website', 'Manufacturing', 'Purchasing'];

const categoryColors: Record<string, string> = {
  Sales: 'bg-success/10 text-success',
  Finance: 'bg-warning/10 text-warning',
  Inventory: 'bg-chart-4/10 text-chart-4',
  HR: 'bg-chart-5/10 text-chart-5',
  Marketing: 'bg-primary/10 text-primary',
  Projects: 'bg-chart-2/10 text-chart-2',
  Support: 'bg-chart-3/10 text-chart-3',
  Website: 'bg-primary/10 text-primary',
  Manufacturing: 'bg-destructive/10 text-destructive',
  Purchasing: 'bg-chart-4/10 text-chart-4',
};

export function PromptLibraryPage() {
  const [prompts, setPrompts] = useState<PromptTemplate[]>(mockPrompts);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [runPrompt, setRunPrompt] = useState<PromptTemplate | null>(null);
  const [runResult, setRunResult] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [addOpen, setAddOpen] = useState(false);

  const filtered = prompts.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'All' || p.category === category;
    return matchSearch && matchCategory;
  });

  const toggleFavorite = (id: string) => {
    setPrompts((prev) => prev.map((p) => p.id === id ? { ...p, favorite: !p.favorite } : p));
  };

  const duplicate = (prompt: PromptTemplate) => {
    const copy: PromptTemplate = { ...prompt, id: `p-${Date.now()}`, title: `${prompt.title} (Copy)`, favorite: false, uses: 0 };
    setPrompts((prev) => [...prev, copy]);
    toast({ title: 'Prompt duplicated' });
  };

  const handleRun = async (prompt: PromptTemplate) => {
    setRunPrompt(prompt);
    setRunResult(null);
    setRunning(true);
    const result = await mockAIService.runPrompt(prompt);
    setRunResult(result);
    setRunning(false);
    setPrompts((prev) => prev.map((p) => p.id === prompt.id ? { ...p, uses: p.uses + 1 } : p));
  };

  return (
    <div>
      <PageHeader title="Prompt Library" description={`${prompts.length} reusable AI prompts`}>
        <Button size="sm" onClick={() => setAddOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Prompt
        </Button>
      </PageHeader>

      {/* Search + Categories */}
      <Card className="card-premium mb-4">
        <CardContent className="space-y-3 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search prompts..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} className={cn('rounded-full px-3 py-1.5 text-xs font-medium transition-colors', category === cat ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-accent')}>
                {cat}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Prompt Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((prompt, i) => {
          const Icon = iconMap[prompt.icon] ?? Bookmark;
          return (
            <motion.div key={prompt.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.04 }}>
              <Card className="card-premium group">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', categoryColors[prompt.category] ?? 'bg-muted')}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <button onClick={() => toggleFavorite(prompt.id)} className="rounded-lg p-1.5 transition-colors hover:bg-accent">
                      <Star className={cn('h-4 w-4', prompt.favorite ? 'fill-warning text-warning' : 'text-muted-foreground')} />
                    </button>
                  </div>
                  <p className="mt-3 text-sm font-bold">{prompt.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{prompt.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    <Badge variant="outline" className={cn('text-[10px]', categoryColors[prompt.category] ?? '')}>{prompt.category}</Badge>
                    {prompt.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-[10px]">#{tag}</Badge>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{prompt.uses} uses</span>
                    <span>by {prompt.author}</span>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5">
                    <Button size="sm" className="flex-1 gap-1.5" onClick={() => handleRun(prompt)}>
                      <Play className="h-3.5 w-3.5" />
                      Run
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => duplicate(prompt)} title="Duplicate">
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Run Dialog */}
      <Dialog open={!!runPrompt} onOpenChange={(o) => !o && setRunPrompt(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Play className="h-4 w-4 text-primary" />
              {runPrompt?.title}
            </DialogTitle>
            <DialogDescription>{runPrompt?.description}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div>
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Prompt</Label>
              <div className="mt-1.5 rounded-lg border bg-muted/50 p-3 text-sm">{runPrompt?.prompt}</div>
            </div>
            <div>
              <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">AI Response</Label>
              <div className="mt-1.5 max-h-[300px] overflow-y-auto scrollbar-thin rounded-lg border bg-muted/50 p-3 text-sm">
                {running ? (
                  <div className="flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                    ))}
                  </div>
                ) : runResult ? (
                  <pre className="whitespace-pre-wrap font-sans">{runResult}</pre>
                ) : (
                  <p className="text-muted-foreground">Waiting for response...</p>
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRunPrompt(null)}>Close</Button>
            <Button onClick={() => { navigator.clipboard.writeText(runResult ?? ''); toast({ title: 'Copied to clipboard' }); }}>Copy Result</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>New Prompt</DialogTitle>
            <DialogDescription>Create a reusable AI prompt template.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div><Label>Title</Label><Input placeholder="Custom Prompt" className="mt-1.5" /></div>
            <div><Label>Category</Label><Input placeholder="Sales, Finance..." className="mt-1.5" /></div>
            <div><Label>Prompt</Label><Textarea placeholder="Enter your prompt template..." className="mt-1.5" rows={4} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={() => { setAddOpen(false); toast({ title: 'Prompt created' }); }}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
