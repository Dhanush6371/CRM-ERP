import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export interface RecentItem {
  id: string;
  label: string;
  to: string;
  type: string;
  timestamp: number;
}

const KEY = 'erp-recent-items';
const MAX = 12;

export function useRecentItems() {
  const [items, setItems] = useLocalStorage<RecentItem[]>(KEY, []);

  const addRecent = useCallback((item: Omit<RecentItem, 'timestamp'>) => {
    setItems((prev) => {
      const filtered = prev.filter((i) => i.to !== item.to);
      return [{ ...item, timestamp: Date.now() }, ...filtered].slice(0, MAX);
    });
  }, [setItems]);

  const clearRecent = useCallback(() => setItems([]), [setItems]);

  return { items, addRecent, clearRecent };
}
