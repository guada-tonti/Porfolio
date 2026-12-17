'use client';

import { Moon, Sun } from 'lucide-react';
import type { Locale } from '@/data/types';
import { setColorMode, useColorMode } from './colorMode';
import './ColorModeSwitch.css';

export function ColorModeSwitch({ locale }: { locale: Locale }) {
  const dark = useColorMode() === 'dark';
  const es = locale === 'es';
  const action = dark ? (es ? 'Activar modo claro' : 'Switch to light mode') : (es ? 'Activar modo oscuro' : 'Switch to dark mode');

  return <button type="button" className="color-mode-switch" role="switch" aria-checked={dark}
    aria-label={es ? 'Modo oscuro' : 'Dark mode'} title={action}
    onClick={() => setColorMode(dark ? 'light' : 'dark')}>
    <span className="color-mode-switch-track" aria-hidden="true">
      <span className="color-mode-switch-thumb" />
      <Sun size={13} strokeWidth={1.6} />
      <Moon size={13} strokeWidth={1.6} />
    </span>
  </button>;
}
