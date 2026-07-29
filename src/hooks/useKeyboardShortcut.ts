import { useEffect } from 'react';

export function useKeyboardShortcut(
  combo: string,
  handler: () => void,
  deps: unknown[] = [],
) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      const parts = combo.toLowerCase().split('+');
      const needCtrl = parts.includes('ctrl') || parts.includes('cmd');
      const needShift = parts.includes('shift');
      const needAlt = parts.includes('alt');
      const key = parts[parts.length - 1];

      const ctrlOk = needCtrl ? (e.ctrlKey || e.metaKey) : true;
      const shiftOk = needShift ? e.shiftKey : true;
      const altOk = needAlt ? e.altKey : true;

      if (ctrlOk && shiftOk && altOk && e.key.toLowerCase() === key) {
        e.preventDefault();
        handler();
      }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
