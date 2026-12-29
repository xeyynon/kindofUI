// Frutiger Aero, from kindofui: https://kindofui.suryapratik.dev/patterns/frutiger
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './frutiger.css';

/** Blue sky, light circles and a green hill. The children stand in the middle. */
export function SkyScene({ className = '', children, ...rest }: ComponentProps<'div'>) {
  return (
    <div {...rest} className={`kui-frutiger ${className}`.trim()}>
      <svg className="land" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 62C70 22 150 26 230 54s120 22 170 2v64H0z" fill="#8fd14b" />
        <path d="M0 88c90-34 190-24 260-4s100 12 140 0v36H0z" fill="#4aa52a" />
        <path d="M0 88c90-34 190-24 260-4s100 12 140 0" fill="none" stroke="#d6f5a0" strokeWidth="2" />
      </svg>
      <i className="bk" style={{ left: '6%', top: '12%', width: 64 }} /><i className="bk" style={{ left: '16%', top: '42%', width: 30 }} />
      <i className="bk" style={{ right: '5%', top: '8%', width: 44 }} /><i className="bk" style={{ right: '13%', top: '36%', width: 76 }} />
      {children}
    </div>
  );
}

export type GlossReading = {
  id: string;
  label: string;
  /** Lines for an icon of 24 by 24. */
  icon: ReactNode;
  /** The two colors of the round icon: light and dark. */
  colors: readonly [string, string];
  value: ReactNode;
  text: ReactNode;
};

export type GlossPanelProps = Omit<ComponentProps<'div'>, 'title' | 'onChange'> & {
  title: ReactNode;
  aside?: ReactNode;
  /** The name of the group of buttons, for screen readers. */
  label: string;
  readings: readonly [GlossReading, ...GlossReading[]];
  /** Leave it out, and the panel keeps its own state. */
  value?: string;
  onChange?: (id: string) => void;
};

/** A glass panel with one large reading. A glossy button for each reading changes it. */
export function GlossPanel({ title, aside, label, readings, value, onChange, className = '', ...rest }: GlossPanelProps) {
  const [own, setOwn] = useState(readings[0].id);
  const now = readings.find(r => r.id === (value ?? own)) ?? readings[0];

  return (
    <div {...rest} className={`pan ${className}`.trim()}>
      <div className="top"><span>{title}</span><span>{aside}</span></div>
      <p className="now" role="status"><b>{now.value}</b><span>{now.text}</span></p>
      <div className="gem" role="group" aria-label={label}>
        {readings.map(r => (
          <button key={r.id} type="button" aria-pressed={r === now} style={{ '--a': r.colors[0], '--b': r.colors[1] } as CSSProperties}
            onClick={() => { if (value === undefined) setOwn(r.id); onChange?.(r.id); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{r.icon}</svg>{r.label}
          </button>
        ))}
      </div>
    </div>
  );
}
