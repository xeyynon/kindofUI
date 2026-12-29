// HUD / sci-fi interface, from kindofui: https://kindofui.suryapratik.dev/patterns/hud
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './hud.css';

export type HudPanelProps = Omit<ComponentProps<'div'>, 'title'> & { title?: ReactNode };

/** A panel with marked corners. Put <HudValue> and <HudMeter> in it. */
export function HudPanel({ title, className = '', children, ...rest }: HudPanelProps) {
  return <div {...rest} className={`kui-hud pan ${className}`.trim()}>{title && <span className="t">{title}</span>}{children}</div>;
}

export function HudValue({ label, children }: { label: ReactNode; children: ReactNode }) {
  return <span>{label} <b>{children}</b></span>;
}

/** A line with a level from 0 to 100. */
export function HudMeter({ label, value }: { label: string; value: number }) {
  return <span className="mt" role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${value}%` }} /></span>;
}

/** An orange line that blinks once a second. It stands still with reduced motion. */
export function HudWarning({ children }: { children: ReactNode }) {
  return <span className="warn" role="status"><span><span aria-hidden="true">⚠︎ </span>{children}</span></span>;
}

export type HudRadarProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** What the radar shows, for a screen reader. */
  label: string;
  /** The place of each red point, in percent from the left and from the top. */
  points?: readonly { x: number; y: number }[];
};

export function HudRadar({ label, points = [], className = '', ...rest }: HudRadarProps) {
  return <div {...rest} role="img" aria-label={label} className={`kui-hud rad ${className}`.trim()}>{points.map((p, i) => <i key={i} className="bl" style={{ left: `${p.x}%`, top: `${p.y}%` }} />)}</div>;
}
