import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { CommandPalette } from '@/components/shared/CommandPalette';
import { AppLauncher } from '@/components/shared/AppLauncher';
import { NotificationCenter } from '@/components/shared/NotificationCenter';
import { AIAssistant } from '@/components/shared/AIAssistant';
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut';
import { AIProvider, useAIContext } from '@/modules/ai/context/AIContext';

function AppLayoutContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState<string | undefined>(undefined);
  const { pendingPrompt, setPendingPrompt } = useAIContext();
  const location = useLocation();

  useKeyboardShortcut('ctrl+k', () => setCommandOpen(true));
  useKeyboardShortcut('ctrl+shift+a', () => setLauncherOpen(true));

  useEffect(() => {
    if (pendingPrompt) {
      setAiPrompt(pendingPrompt);
      setPendingPrompt(null);
    }
  }, [pendingPrompt, setPendingPrompt]);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
          onOpenLauncher={() => setLauncherOpen(true)}
          onOpenNotifications={() => setNotifOpen(true)}
        />
        <main className="px-4 py-6 lg:px-8 lg:py-8">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      {/* Global overlays */}
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <AppLauncher open={launcherOpen} onOpenChange={setLauncherOpen} />
      <NotificationCenter open={notifOpen} onOpenChange={setNotifOpen} />
      <AIAssistant key={aiPrompt ?? 'default'} initialPrompt={aiPrompt} />
    </div>
  );
}

export function AppLayout() {
  return (
    <AIProvider>
      <AppLayoutContent />
    </AIProvider>
  );
}
