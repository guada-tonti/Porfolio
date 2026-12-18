'use client';

import type { ReactNode } from 'react';
import './IconSwitch.css';

interface IconSwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  title: string;
  leftIcon: ReactNode;
  rightIcon: ReactNode;
  className?: string;
  active?: boolean;
}

export function IconSwitch({ checked, onCheckedChange, label, title, leftIcon, rightIcon, className = '', active = true }: IconSwitchProps) {
  return <button type="button" className={`icon-switch ${className}`} role="switch" aria-checked={checked}
    aria-label={label} title={title} data-active={active} onClick={() => onCheckedChange(!checked)}>
    <span className="icon-switch-track" aria-hidden="true">
      <span className="icon-switch-thumb" />
      {leftIcon}{rightIcon}
    </span>
  </button>;
}
