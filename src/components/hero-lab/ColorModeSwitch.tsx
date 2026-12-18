'use client';

import { Moon, Sun } from 'lucide-react';
import type { Locale } from '@/data/types';
import { setColorMode, useColorMode } from './colorMode';
import { IconSwitch } from './IconSwitch';

export function ColorModeSwitch({ locale }: { locale: Locale }) {
  const dark = useColorMode() === 'dark';
  const es = locale === 'es';
  const action = dark ? (es ? 'Activar modo claro' : 'Switch to light mode') : (es ? 'Activar modo oscuro' : 'Switch to dark mode');

  return <IconSwitch className="color-mode-switch" checked={dark}
    onCheckedChange={checked => setColorMode(checked ? 'dark' : 'light')}
    label={es ? 'Modo oscuro' : 'Dark mode'} title={action}
    leftIcon={<Sun size={13} strokeWidth={1.6} />} rightIcon={<Moon size={13} strokeWidth={1.6} />} />;
}
