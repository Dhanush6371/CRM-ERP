import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X, Sparkles, Star, Clock } from 'lucide-react';
import { navModules } from '@/config/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { useFavorites } from '@/hooks/useFavorites';
import { useRecentItems } from '@/hooks/useRecentItems';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const location = useLocation();
  const { user } = useAuth();
  const { favorites } = useFavorites();
  const { items: recentItems } = useRecentItems();

  const getActiveModule = () => {
    for (const mod of navModules) {
      if (mod.children.some(c => location.pathname === c.to || location.pathname.startsWith(c.to + '/'))) return mod.id;
    }
    return 'dashboard';
  };

  const [openModules, setOpenModules] = useState<Set<string>>(() => new Set([getActiveModule()]));

  useEffect(() => {
    setOpenModules(prev => new Set([...prev, getActiveModule()]));
  }, [location.pathname]);

  const toggleModule = (id: string) => {
    setOpenModules(prev => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  };

  const isChildActive = (moduleId: string) => {
    const mod = navModules.find(m => m.id === moduleId);
    return mod?.children.some(c => location.pathname === c.to || location.pathname.startsWith(c.to + '/')) ?? false;
  };

  const isSingleItem = (moduleId: string) => navModules.find(m => m.id === moduleId)?.children.length === 1;

  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden" onClick={onClose} />}

      <aside className={cn('fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-sidebar transition-transform duration-300 lg:translate-x-0', open ? 'translate-x-0' : '-translate-x-full')}>
        {/* Logo */}
        <div className="flex h-16 items-center justify-between px-5 border-b">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-lg font-bold tracking-tight">Nexus</span>
              <span className="ml-1.5 rounded-md bg-primary/10 px-1.5 py-0.5 text-xs font-bold text-primary">ERP</span>
            </div>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent lg:hidden" aria-label="Close sidebar">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Favorites & Recent quick access */}
        {(favorites.length > 0 || recentItems.length > 0) && (
          <div className="border-b px-3 py-2">
            {favorites.length > 0 && (
              <div className="mb-1">
                <p className="flex items-center gap-1 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  <Star className="h-2.5 w-2.5" /> Favorites
                </p>
                <div className="space-y-0.5">
                  {favorites.slice(0, 4).map((fav) => (
                    <NavLink key={fav.to} to={fav.to} onClick={onClose} className={cn('flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-colors', location.pathname === fav.to ? 'bg-primary/10 font-semibold text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground')}>
                      <Star className="h-3 w-3 shrink-0 text-warning" />
                      <span className="truncate">{fav.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
            {recentItems.length > 0 && (
              <div>
                <p className="flex items-center gap-1 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  <Clock className="h-2.5 w-2.5" /> Recent
                </p>
                <div className="space-y-0.5">
                  {recentItems.slice(0, 4).map((item) => (
                    <NavLink key={item.to} to={item.to} onClick={onClose} className={cn('flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-colors', location.pathname === item.to ? 'bg-primary/10 font-semibold text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground')}>
                      <Clock className="h-3 w-3 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 scrollbar-thin">
          {navModules.map((mod) => {
            const Icon = mod.icon;
            const isActive = isChildActive(mod.id);
            const isOpen = openModules.has(mod.id);
            const isSingle = isSingleItem(mod.id);
            const singleChild = mod.children[0];

            if (isSingle && singleChild) {
              const childActive = location.pathname === singleChild.to;
              return (
                <NavLink key={mod.id} to={singleChild.to} onClick={onClose} className={cn('group relative mx-3 mb-0.5 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors', childActive ? 'text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground')}>
                  {childActive && <motion.div layoutId="sidebar-active" className="absolute inset-0 rounded-xl bg-primary/10" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
                  <Icon className={cn('relative h-[18px] w-[18px] shrink-0', childActive && 'text-primary')} />
                  <span className="relative">{mod.label}</span>
                  {childActive && <span className="relative ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
                </NavLink>
              );
            }

            return (
              <div key={mod.id} className="mb-0.5">
                <button onClick={() => toggleModule(mod.id)} className={cn('group mx-3 flex w-[calc(100%-24px)] items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors', isActive ? 'bg-primary/5 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground')}>
                  <Icon className={cn('h-[18px] w-[18px] shrink-0', isActive && 'text-primary')} />
                  <span className="flex-1 text-left">{mod.label}</span>
                  <ChevronDown className={cn('h-4 w-4 transition-transform duration-200', isOpen && 'rotate-180')} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2, ease: 'easeInOut' }} className="overflow-hidden">
                      <div className="ml-3 mt-0.5 space-y-0.5 border-l border-border pl-4 pb-1">
                        {mod.children.map((child) => {
                          const childActive = location.pathname === child.to;
                          return (
                            <NavLink key={child.to} to={child.to} onClick={onClose} className={cn('flex items-center rounded-lg px-3 py-2 text-sm transition-colors', childActive ? 'bg-primary/10 font-semibold text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground')}>
                              <span className="flex-1">{child.label}</span>
                              {childActive && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                            </NavLink>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* User card */}
        <div className="border-t p-3">
          <div className="flex items-center gap-3 rounded-xl bg-accent/50 p-3">
            <img src={user?.avatar} alt={user?.name} className="h-9 w-9 rounded-lg" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{user?.name}</p>
              <p className="truncate text-xs text-muted-foreground">{user?.role}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
