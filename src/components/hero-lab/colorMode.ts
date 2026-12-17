'use client';

import { useSyncExternalStore } from 'react';

export const COLOR_MODE_KEY = 'portfolio-v2-color-mode';
const CHANGE_EVENT = 'portfolio-color-mode-change';
export type ColorMode = 'dark' | 'light';

function subscribe(listener: () => void) {
  const syncStorage = (event: StorageEvent) => {
    if (event.key !== COLOR_MODE_KEY) return;
    document.documentElement.dataset.colorMode = event.newValue === 'light' ? 'light' : 'dark';
    listener();
  };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener('storage', syncStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener('storage', syncStorage);
  };
}

function getSnapshot(): ColorMode {
  return document.documentElement.dataset.colorMode === 'light' ? 'light' : 'dark';
}

export function useColorMode() {
  return useSyncExternalStore(subscribe, getSnapshot, () => 'dark' as const);
}

export function setColorMode(mode: ColorMode) {
  document.documentElement.dataset.colorMode = mode;
  try { localStorage.setItem(COLOR_MODE_KEY, mode); } catch { /* The switch also works without storage. */ }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
