'use client';
import { useEffect, useSyncExternalStore } from 'react';
export const versions = ['v0','v3'] as const;
export type Version = typeof versions[number];
const key = 'portfolio-hero-experiment';
const event = 'portfolio-hero-change';
function valid(value: string | null): value is Version { return versions.includes(value as Version); }
function snapshot(): Version {
  const query = new URLSearchParams(window.location.search).get('hero');
  if (valid(query)) return query;
  try { const saved = localStorage.getItem(key); if (valid(saved)) return saved; } catch {}
  return 'v0';
}
function subscribe(callback: () => void) {
  window.addEventListener(event, callback); window.addEventListener('popstate',callback); window.addEventListener('storage',callback);
  return () => { window.removeEventListener(event,callback); window.removeEventListener('popstate',callback); window.removeEventListener('storage',callback); };
}
export function useHeroVersion() {
  const version = useSyncExternalStore<Version | 'pending'>(subscribe,snapshot,()=>'pending');
  useEffect(() => { if (version !== 'pending') { try { localStorage.setItem(key,version); } catch {} } },[version]);
  return version;
}
export function changeHeroVersion(version: Version) {
  try { localStorage.setItem(key,version); } catch {}
  const url = new URL(window.location.href); url.searchParams.set('hero',version);
  window.history.pushState(null,'',url); window.dispatchEvent(new Event(event));
  window.scrollTo({top:0,behavior:'instant'});
}
