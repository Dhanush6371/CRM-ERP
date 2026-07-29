import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, Search, Bell, Sun, Moon, ChevronRight, ChevronDown, LogOut,
  User as UserIcon, Settings as SettingsIcon, Command, LayoutGrid,
  Building2, Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { useWorkspace, WORKSPACES } from '@/context/WorkspaceContext';
import { navModules } from '@/config/navigation';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onMenuClick: () => void;
  onOpenCommand: () => void;
  onOpenLauncher: () => void;
  onOpenNotifications: () => void;
}

function getBreadcrumbs(pathname: string): { module: string; page: string } {
  for (const mod of navModules) {
    for (const child of mod.children) {
      if (pathname === child.to || pathname.startsWith(child.to + '/')) {
        return { module: mod.label, page: child.label };
      }
    }
  }
  return { module: 'Nexus ERP', page: 'Page' };
}

export function Header({ onMenuClick, onOpenCommand, onOpenLauncher, onOpenNotifications }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { workspace, setWorkspaceId } = useWorkspace();
  const navigate = useNavigate();
  const location = useLocation();

  const { module: moduleLabel, page: pageLabel } = getBreadcrumbs(location.pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur-md lg:px-6">
      <button onClick={onMenuClick} className="rounded-lg p-2 text-muted-foreground hover:bg-accent lg:hidden" aria-label="Toggle sidebar">
        <Menu className="h-5 w-5" />
      </button>

      {/* Workspace Switcher */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 rounded-lg border bg-muted/50 px-2.5 py-1.5 text-sm font-medium transition-colors hover:bg-accent" aria-label="Switch workspace">
            <Building2 className="h-4 w-4 text-primary" />
            <span className="hidden sm:inline">{workspace.name}</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-64">
          <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {WORKSPACES.map((ws) => (
            <DropdownMenuItem key={ws.id} onClick={() => setWorkspaceId(ws.id)} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{ws.name}</p>
                <p className="text-xs text-muted-foreground">{ws.description}</p>
              </div>
              {workspace.id === ws.id && <Check className="h-4 w-4 text-primary" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Breadcrumbs */}
      <nav className="hidden items-center gap-1.5 text-sm md:flex" aria-label="Breadcrumb">
        <span className="text-muted-foreground">ERP</span>
        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-muted-foreground">{moduleLabel}</span>
        {pageLabel !== moduleLabel && (
          <>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="font-medium">{pageLabel}</span>
          </>
        )}
      </nav>

      {/* Command palette trigger */}
      <button
        onClick={onOpenCommand}
        className="ml-auto flex items-center gap-2 rounded-lg border bg-muted/50 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent"
        aria-label="Open command palette"
      >
        <Search className="h-4 w-4" />
        <span className="hidden lg:inline">Search...</span>
        <kbd className="hidden items-center gap-0.5 rounded border bg-background px-1.5 py-0.5 text-[10px] font-medium sm:flex">
          <Command className="h-2.5 w-2.5" />K
        </kbd>
      </button>

      {/* App Launcher */}
      <Button variant="ghost" size="icon" onClick={onOpenLauncher} className="shrink-0" aria-label="Open app launcher">
        <LayoutGrid className="h-5 w-5" />
      </Button>

      {/* Theme toggle */}
      <Button variant="ghost" size="icon" onClick={toggleTheme} className="shrink-0" aria-label="Toggle theme">
        <motion.div key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.2 }}>
          {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </motion.div>
      </Button>

      {/* Notifications */}
      <Button variant="ghost" size="icon" onClick={onOpenNotifications} className="relative shrink-0" aria-label="Notifications">
        <Bell className="h-5 w-5" />
        <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">7</span>
      </Button>

      {/* User menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="shrink-0 rounded-full ring-2 ring-transparent transition-all hover:ring-primary/20" aria-label="User menu">
            <img src={user?.avatar} alt={user?.name} className="h-9 w-9 rounded-full" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <div className="flex items-center gap-2">
              <img src={user?.avatar} alt="" className="h-8 w-8 rounded-full" />
              <div>
                <p className="text-sm font-semibold">{user?.name}</p>
                <p className="text-xs font-normal text-muted-foreground">{user?.email}</p>
              </div>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => navigate('/profile')}><UserIcon className="mr-2 h-4 w-4" />Profile</DropdownMenuItem>
          <DropdownMenuItem onClick={() => navigate('/settings')}><SettingsIcon className="mr-2 h-4 w-4" />Settings</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => { logout(); navigate('/login'); }} className="text-destructive focus:text-destructive">
            <LogOut className="mr-2 h-4 w-4" />Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
