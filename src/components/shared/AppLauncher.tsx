import { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, Package, Factory, Calculator, Truck, FolderKanban,
  Users, LifeBuoy, Megaphone, Globe, FileText, BarChart3, Shield,
  Settings, Search, LayoutDashboard, Clock, Star, X,
  type LucideIcon,
} from 'lucide-react';
import { navModules } from '@/config/navigation';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { cn } from '@/lib/utils';

const moduleIcons: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard, sales: ShoppingCart, inventory: Package,
  manufacturing: Factory, accounting: Calculator, purchasing: Truck,
  projects: FolderKanban, hr: Users, helpdesk: LifeBuoy,
  marketing: Megaphone, website: Globe, documents: FileText,
  calendar: Clock, tasks: Star, reports: BarChart3, admin: Shield,
  settings: Settings,
};

interface AppLauncherProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AppLauncher({ open, onOpenChange }: AppLauncherProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [recentApps, setRecentApps] = useLocalStorage<string[]>('erp-recent-apps', []);
  const [favApps, setFavApps] = useLocalStorage<string[]>('erp-fav-apps', []);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setSearch('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const apps = useMemo(() => {
    return navModules
      .filter((m) => m.id !== 'dashboard' && m.id !== 'settings')
      .map((m) => {
        const firstChild = m.children[0];
        return { id: m.id, label: m.label, to: firstChild.to, icon: moduleIcons[m.id] ?? Package };
      });
  }, []);

  const filtered = apps.filter((a) => a.label.toLowerCase().includes(search.toLowerCase()));

  const launch = (app: typeof apps[number]) => {
    setRecentApps((prev) => [app.id, ...prev.filter((id) => id !== app.id)].slice(0, 6));
    navigate(app.to);
    onOpenChange(false);
  };

  const toggleFav = (id: string) => {
    setFavApps((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const recentAppsList = recentApps.map((id) => apps.find((a) => a.id === id)).filter(Boolean) as typeof apps;
  const favAppsList = favApps.map((id) => apps.find((a) => a.id === id)).filter(Boolean) as typeof apps;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4"
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border bg-popover shadow-2xl"
          >
            {/* Search */}
            <div className="flex items-center gap-3 border-b px-4 py-3">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search applications..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <button onClick={() => onOpenChange(false)} className="rounded-lg p-1 text-muted-foreground hover:bg-accent">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto scrollbar-thin p-4">
              {/* Favorites */}
              {!search && favAppsList.length > 0 && (
                <div className="mb-4">
                  <p className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    <Star className="h-3 w-3" /> Favorites
                  </p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                    {favAppsList.map((app) => {
                      const Icon = app.icon;
                      return (
                        <button key={app.id} onClick={() => launch(app)} className="group flex flex-col items-center gap-2 rounded-xl border p-3 transition-all hover:border-primary/30 hover:bg-accent/40">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                          <span className="text-xs font-medium text-center">{app.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Recent */}
              {!search && recentAppsList.length > 0 && (
                <div className="mb-4">
                  <p className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    <Clock className="h-3 w-3" /> Recently Used
                  </p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                    {recentAppsList.map((app) => {
                      const Icon = app.icon;
                      return (
                        <button key={app.id} onClick={() => launch(app)} className="group flex flex-col items-center gap-2 rounded-xl border p-3 transition-all hover:border-primary/30 hover:bg-accent/40">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                            <Icon className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <span className="text-xs font-medium text-center">{app.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* All apps */}
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">All Applications</p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                  {filtered.map((app) => {
                    const Icon = app.icon;
                    const isFav = favApps.includes(app.id);
                    return (
                      <div key={app.id} className="group relative flex flex-col items-center gap-2 rounded-xl border p-3 transition-all hover:border-primary/30 hover:bg-accent/40">
                        <button onClick={() => launch(app)} className="flex flex-col items-center gap-2">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                          <span className="text-xs font-medium text-center">{app.label}</span>
                        </button>
                        <button
                          onClick={() => toggleFav(app.id)}
                          className="absolute right-1 top-1 rounded-md p-1 opacity-0 transition-opacity hover:bg-accent group-hover:opacity-100"
                        >
                          <Star className={cn('h-3 w-3', isFav ? 'fill-warning text-warning' : 'text-muted-foreground')} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
