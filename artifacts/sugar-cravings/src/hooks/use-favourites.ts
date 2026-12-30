import { useSyncExternalStore } from 'react';
import { findTreat } from '@/lib/collection';

const KEY = 'sugar-cravings:favourites';
const listeners = new Set<() => void>();

function read(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string' && !!findTreat(id))
      : [];
  } catch {
    return [];
  }
}

let current = read();

function notify() {
  listeners.forEach((listener) => listener());
}

window.addEventListener('storage', (event) => {
  if (event.key === KEY || event.key === null) {
    current = read();
    notify();
  }
});

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Returns true when the item is now saved. */
export function toggleFavourite(id: string): boolean {
  const saved = !current.includes(id);
  current = saved ? [...current, id] : current.filter((item) => item !== id);
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Private browsing can block storage; favourites still last for this visit.
  }
  notify();
  return saved;
}

export function useFavourites() {
  return useSyncExternalStore(subscribe, () => current);
}
