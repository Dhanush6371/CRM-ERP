import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export interface FavoriteItem {
  id: string;
  label: string;
  to: string;
  type: 'page' | 'customer' | 'product' | 'report' | 'project' | 'vendor';
  icon?: string;
}

const KEY = 'erp-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<FavoriteItem[]>(KEY, []);

  const toggleFavorite = useCallback((item: FavoriteItem) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.to === item.to);
      if (exists) return prev.filter((f) => f.to !== item.to);
      return [...prev, item];
    });
  }, [setFavorites]);

  const isFavorite = useCallback((to: string) => favorites.some((f) => f.to === to), [favorites]);

  return { favorites, toggleFavorite, isFavorite };
}
