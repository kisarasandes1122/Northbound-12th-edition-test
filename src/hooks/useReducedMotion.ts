import { useMatchMedia } from './useMatchMedia';

export function useReducedMotion(): boolean {
  return useMatchMedia('(prefers-reduced-motion: reduce)');
}
