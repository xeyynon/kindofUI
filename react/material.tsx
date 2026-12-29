// Material Design, from kindofui: https://kindofui.suryapratik.dev/patterns/material
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './material.css';

export type AppBarProps = Omit<ComponentProps<'header'>, 'title'> & {
  title: ReactNode;
  /** With this, a menu button stands on the left. */
  onMenu?: () => void;
  menuLabel?: string;
};

export function AppBar({ title, onMenu, menuLabel = 'Menu', className = '', children, ...rest }: AppBarProps) {
  return (
    <header {...rest} className={`kui-material bar ${className}`.trim()}>
      {onMenu && <button type="button" aria-label={menuLabel} onClick={onMenu}>☰</button>}
      <span>{title}</span>{children}
    </header>
  );
}

export type ElevatedItemProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode;
  /** Initials or an icon in the circle on the left. */
  avatar?: ReactNode;
  avatarColor?: string;
};

/** One line of a list on its own card, with the shadow of the first level. */
export function ElevatedItem({ title, avatar, avatarColor, className = '', children, ...rest }: ElevatedItemProps) {
  return (
    <div {...rest} className={`kui-material item ${className}`.trim()}>
      {avatar && <span className="av" aria-hidden="true" style={{ background: avatarColor }}>{avatar}</span>}
      <div><b>{title}</b>{children && <p>{children}</p>}</div>
    </div>
  );
}
