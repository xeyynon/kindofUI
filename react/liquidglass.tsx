// Liquid Glass, from kindofui: https://kindofui.suryapratik.dev/patterns/liquidglass
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './liquidglass.css';

export type LiquidGlassProps = ComponentProps<'div'>;

/** Clear glass with a bright edge, for a bar that floats over a picture. The text is white, so the picture behind it must be dark enough. */
export function LiquidGlass({ className = '', ...rest }: LiquidGlassProps) {
  return <div {...rest} className={`kui-liquidglass gl ${className}`.trim()} />;
}

export type GlassTab = { label: string; href: string; icon: ReactNode };

export type GlassTabsProps = Omit<ComponentProps<'nav'>, 'children'> & {
  tabs: readonly GlassTab[];
  /** The href of the page that is open now. */
  current: string;
  label?: string;
};

/** The links of an app on one piece of glass. */
export function GlassTabs({ tabs, current, label = 'Main', className = '', ...rest }: GlassTabsProps) {
  return (
    <nav {...rest} aria-label={label} className={`kui-liquidglass gl bar2 ${className}`.trim()}>
      {tabs.map(t => <a key={t.href} href={t.href} aria-current={t.href === current ? 'page' : undefined}><span className={t.href === current ? 'on' : undefined}><i aria-hidden="true" style={{ fontStyle: 'normal' }}>{t.icon}</i><small>{t.label}</small></span></a>)}
    </nav>
  );
}
