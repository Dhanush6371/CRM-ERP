import { createContext, useContext, type ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export interface Workspace {
  id: string;
  name: string;
  description: string;
  modules: string[];
  accent: string;
}

export const WORKSPACES: Workspace[] = [
  { id: 'ceo', name: 'CEO', description: 'Full company overview', modules: ['sales', 'inventory', 'accounting', 'hr', 'projects', 'manufacturing', 'purchasing', 'helpdesk', 'marketing', 'website', 'documents', 'admin'], accent: 'text-primary' },
  { id: 'sales', name: 'Sales', description: 'Sales & CRM focus', modules: ['sales'], accent: 'text-success' },
  { id: 'finance', name: 'Finance', description: 'Accounting & finance', modules: ['accounting', 'purchasing'], accent: 'text-warning' },
  { id: 'warehouse', name: 'Warehouse', description: 'Inventory & logistics', modules: ['inventory', 'purchasing', 'manufacturing'], accent: 'text-chart-4' },
  { id: 'hr', name: 'HR', description: 'Human resources', modules: ['hr'], accent: 'text-chart-5' },
  { id: 'manager', name: 'Manager', description: 'Project & operations', modules: ['projects', 'hr', 'helpdesk'], accent: 'text-primary' },
];

interface WorkspaceContextValue {
  workspace: Workspace;
  setWorkspaceId: (id: string) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [workspaceId, setWorkspaceId] = useLocalStorage<string>('erp-workspace', 'ceo');
  const workspace = WORKSPACES.find((w) => w.id === workspaceId) ?? WORKSPACES[0];

  return (
    <WorkspaceContext.Provider value={{ workspace, setWorkspaceId }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within WorkspaceProvider');
  return ctx;
}
