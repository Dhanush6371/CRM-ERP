import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface AIContextValue {
  pendingPrompt: string | null;
  setPendingPrompt: (prompt: string | null) => void;
  askAI: (prompt: string) => void;
}

const AIContext = createContext<AIContextValue | undefined>(undefined);

export function AIProvider({ children }: { children: ReactNode }) {
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  const askAI = useCallback((prompt: string) => {
    setPendingPrompt(prompt);
  }, []);

  return (
    <AIContext.Provider value={{ pendingPrompt, setPendingPrompt, askAI }}>
      {children}
    </AIContext.Provider>
  );
}

export function useAIContext() {
  const ctx = useContext(AIContext);
  if (!ctx) throw new Error('useAIContext must be used within AIProvider');
  return ctx;
}
