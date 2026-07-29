import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Bot, Play, Pause, Settings, Copy, Trash2, Search,
  Zap, Clock, CheckCircle2, Plus,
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
import { mockAIService } from '@/modules/ai/services/mockAIService';
import { mockAgents } from '@/modules/ai/mock';
import type { AIAgent } from '@/modules/ai/types';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const statusColors: Record<string, string> = {
  Running: 'bg-success/10 text-success',
  Idle: 'bg-warning/10 text-warning',
  Offline: 'bg-muted text-muted-foreground',
};
const statusDot: Record<string, string> = {
  Running: 'bg-success',
  Idle: 'bg-warning',
  Offline: 'bg-muted-foreground',
};

export function MyAgentsPage() {
  const [agents, setAgents] = useState<AIAgent[]>(mockAgents);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [configAgent, setConfigAgent] = useState<AIAgent | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const filtered = agents.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.description.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || a.status.toLowerCase() === filter;
    return matchSearch && matchFilter;
  });

  const handlePause = async (agent: AIAgent) => {
    const updated = await mockAIService.toggleAgentStatus(agent.id);
    if (updated) {
      setAgents((prev) => prev.map((a) => a.id === updated.id ? updated : a));
      toast({ title: `${updated.name} is now ${updated.status}` });
    }
  };

  const handleDuplicate = async (agent: AIAgent) => {
    const copy = await mockAIService.duplicateAgent(agent.id);
    if (copy) {
      setAgents((prev) => [...prev, copy]);
      toast({ title: `${copy.name} created` });
    }
  };

  const handleDelete = (agent: AIAgent) => {
    setAgents((prev) => prev.filter((a) => a.id !== agent.id));
    toast({ title: `${agent.name} deleted` });
  };

  return (
    <div>
      <PageHeader title="My Agents" description={`${agents.length} AI agents configured`}>
        <Button size="sm" onClick={() => setAddOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Agent
        </Button>
      </PageHeader>

      {/* Search + Filter */}
      <Card className="card-premium mb-4">
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search agents..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
          </div>
          <div className="flex gap-1.5">
            {['all', 'running', 'idle', 'offline'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={cn('rounded-full px-3 py-1.5 text-xs font-medium transition-colors capitalize', filter === f ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-accent')}>
                {f}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Agent Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((agent, i) => (
          <motion.div key={agent.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.04 }}>
            <Card className="card-premium group">
              <CardContent className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img src={agent.avatar} alt={agent.name} className="h-12 w-12 rounded-xl" />
                      <span className={cn('absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-background', statusDot[agent.status])} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{agent.name}</p>
                      <p className="text-xs text-muted-foreground">{agent.category}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className={cn('text-xs', statusColors[agent.status])}>{agent.status}</Badge>
                </div>

                {/* Description */}
                <p className="mt-3 text-xs text-muted-foreground line-clamp-2">{agent.description}</p>

                {/* Metrics */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-muted/50 p-2.5">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                      <span className="text-xs text-muted-foreground">Tasks</span>
                    </div>
                    <p className="mt-1 text-sm font-bold">{agent.tasksCompleted}</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-2.5">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-primary" />
                      <span className="text-xs text-muted-foreground">Avg Time</span>
                    </div>
                    <p className="mt-1 text-sm font-bold">{agent.avgResponseTime}</p>
                  </div>
                </div>

                {/* Capabilities */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {agent.capabilities.slice(0, 2).map((cap) => (
                    <Badge key={cap} variant="secondary" className="text-[10px]">{cap}</Badge>
                  ))}
                  {agent.capabilities.length > 2 && (
                    <Badge variant="secondary" className="text-[10px]">+{agent.capabilities.length - 2}</Badge>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-4 flex items-center gap-1.5">
                  <Button size="sm" className="flex-1 gap-1.5">
                    <Bot className="h-3.5 w-3.5" />
                    Open
                  </Button>
                  <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setConfigAgent(agent)} title="Configure">
                    <Settings className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handlePause(agent)} title={agent.status === 'Running' ? 'Pause' : 'Resume'}>
                    {agent.status === 'Running' ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </Button>
                  <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleDuplicate(agent)} title="Duplicate">
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="outline" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(agent)} title="Delete">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
            <Bot className="h-7 w-7 text-muted-foreground" />
          </div>
          <p className="mt-4 text-sm font-medium">No agents found</p>
          <p className="mt-1 text-xs text-muted-foreground">Try adjusting your search or filters</p>
        </div>
      )}

      {/* Configure Dialog */}
      <Dialog open={!!configAgent} onOpenChange={(o) => !o && setConfigAgent(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Configure {configAgent?.name}</DialogTitle>
            <DialogDescription>Adjust agent settings and capabilities.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div><Label>Agent Name</Label><Input defaultValue={configAgent?.name} className="mt-1.5" /></div>
            <div><Label>Model</Label><Input defaultValue={configAgent?.model} className="mt-1.5" /></div>
            <div><Label>Description</Label><Input defaultValue={configAgent?.description} className="mt-1.5" /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfigAgent(null)}>Cancel</Button>
            <Button onClick={() => { setConfigAgent(null); toast({ title: 'Agent updated' }); }}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>New AI Agent</DialogTitle>
            <DialogDescription>Create a new AI agent for your workspace.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div><Label>Agent Name</Label><Input placeholder="Custom Agent" className="mt-1.5" /></div>
            <div><Label>Description</Label><Input placeholder="What does this agent do?" className="mt-1.5" /></div>
            <div><Label>Category</Label><Input placeholder="Sales, HR, Finance..." className="mt-1.5" /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={() => { setAddOpen(false); toast({ title: 'Agent created', description: 'Your new AI agent is ready.' }); }}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
