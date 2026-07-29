import { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, CornerDownLeft, ArrowUp, ArrowDown, Clock, Star,
  LayoutDashboard, Package, Calculator, BarChart3, FilePlus, UserPlus,
  Truck, PackagePlus, Briefcase, CheckSquare, Users, FileText, ShoppingCart,
  Factory, LifeBuoy, Megaphone, FolderKanban, Settings, Calendar, Bell,
  type LucideIcon,
} from 'lucide-react';
import { searchIndex, quickCommands, type SearchEntry, type QuickCommand } from '@/data/search-index';
import { useRecentItems } from '@/hooks/useRecentItems';
import { useFavorites } from '@/hooks/useFavorites';
import { cn } from '@/lib/utils';

const iconMap: Record<string, LucideIcon> = {
  Layout: LayoutDashboard, Package, Calculator, BarChart3, FilePlus, UserPlus,
  Truck, PackagePlus, Briefcase, CheckSquare, Users, FileText, ShoppingCart,
  Factory, LifeBuoy, Megaphone, FolderKanban, Settings, Calendar, Bell,
  LayoutDashboard, User: Users,
};

function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Search;
}

function highlight(text: string, query: string): React.ReactNode {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-primary/20 text-foreground rounded px-0.5">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { items: recentItems } = useRecentItems();
  const { favorites } = useFavorites();

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const results = useMemo(() => {
    if (!query.trim()) {
      const recent = recentItems.slice(0, 5).map((r) => ({
        id: `recent-${r.id}`, label: r.label, subtitle: r.type, to: r.to, type: 'recent', icon: 'Clock', group: 'Recent',
      }));
      const favs = favorites.slice(0, 5).map((f) => ({
        id: `fav-${f.id}`, label: f.label, subtitle: f.type, to: f.to, type: 'favorite', icon: 'Star', group: 'Favorites',
      }));
      const cmds = quickCommands.slice(0, 6).map((c) => ({ ...c, type: 'command' }));
      return [...recent, ...favs, ...cmds];
    }

    const q = query.toLowerCase();
    const matchedEntries = searchIndex
      .filter((e) => e.label.toLowerCase().includes(q) || e.subtitle?.toLowerCase().includes(q))
      .slice(0, 20)
      .map((e) => ({ ...e, type: 'entry' }));

    const matchedCmds = quickCommands
      .filter((c) => c.label.toLowerCase().includes(q))
      .slice(0, 5)
      .map((c) => ({ ...c, type: 'command' }));

    return [...matchedEntries, ...matchedCmds];
  }, [query, recentItems, favorites]);

  const grouped = useMemo(() => {
    const groups: Record<string, typeof results> = {};
    results.forEach((r) => {
      const g = (r as { group: string }).group ?? 'Results';
      if (!groups[g]) groups[g] = [];
      groups[g].push(r);
    });
    return groups;
  }, [results]);

  const flatResults = results;

  useEffect(() => {
    if (activeIndex >= flatResults.length) setActiveIndex(0);
  }, [flatResults.length, activeIndex]);

  const execute = (item: typeof results[number]) => {
    const to = (item as { to?: string }).to;
    if (to) navigate(to);
    onOpenChange(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((p) => Math.min(p + 1, flatResults.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((p) => Math.max(p - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (flatResults[activeIndex]) execute(flatResults[activeIndex]);
    } else if (e.key === 'Escape') {
      onOpenChange(false);
    }
  };

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4"
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border bg-popover shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b px-4 py-3">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search pages, records, or run a command..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                aria-label="Command palette search"
              />
              <kbd className="hidden rounded border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline-block">ESC</kbd>
            </div>

            {/* Results */}
            <div className="max-h-[50vh] overflow-y-auto scrollbar-thin p-2">
              {flatResults.length === 0 && (
                <div className="py-12 text-center">
                  <Search className="mx-auto h-8 w-8 text-muted-foreground/40" />
                  <p className="mt-3 text-sm text-muted-foreground">No results for "{query}"</p>
                </div>
              )}

              {Object.entries(grouped).map(([group, items]) => (
                <div key={group} className="mb-2">
                  <p className="px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{group}</p>
                  {items.map((item) => {
                    runningIndex++;
                    const idx = runningIndex;
                    const Icon = getIcon((item as { icon: string }).icon);
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={(item as { id: string }).id}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => execute(item)}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors',
                          isActive ? 'bg-primary/10' : 'hover:bg-accent/50',
                        )}
                      >
                        <Icon className={cn('h-4 w-4 shrink-0', isActive ? 'text-primary' : 'text-muted-foreground')} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{highlight((item as { label: string }).label, query)}</p>
                          {(item as { subtitle?: string }).subtitle && (
                            <p className="truncate text-xs text-muted-foreground">{(item as { subtitle?: string }).subtitle}</p>
                          )}
                        </div>
                        {isActive && <CornerDownLeft className="h-3.5 w-3.5 text-muted-foreground" />}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t px-4 py-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><kbd className="rounded border bg-muted px-1 py-0.5 text-[10px]"><ArrowUp className="inline h-2.5 w-2.5" /></kbd><kbd className="rounded border bg-muted px-1 py-0.5 text-[10px]"><ArrowDown className="inline h-2.5 w-2.5" /></kbd> navigate</span>
                <span className="flex items-center gap-1"><kbd className="rounded border bg-muted px-1 py-0.5 text-[10px]">↵</kbd> select</span>
              </div>
              <span className="text-xs">Nexus ERP</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
