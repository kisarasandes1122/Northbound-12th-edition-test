import { useSyncExternalStore } from 'react';

export function useDocumentVisible(): boolean {
  const subscribe = (onStoreChange: () => void) => {
    if (typeof document === 'undefined') return () => {};
    document.addEventListener('visibilitychange', onStoreChange);
    return () => document.removeEventListener('visibilitychange', onStoreChange);
  };

  const getSnapshot = () => {
    if (typeof document === 'undefined') return true;
    return !document.hidden;
  };

  const getServerSnapshot = () => true;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
