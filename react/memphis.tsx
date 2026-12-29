// Memphis, from kindofui: https://kindofui.suryapratik.dev/patterns/memphis
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './memphis.css';

export type MemphisPanelProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
};

/** Loud shapes and dots, and a white box on top for your words. */
export function MemphisPanel({ title, titleAs: Title = 'h2', className = '', children, ...rest }: MemphisPanelProps) {
  return (
    <section {...rest} className={`kui-memphis ${className}`.trim()}>
      <svg viewBox="0 0 400 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M20 60 q15 -20 30 0 t30 0 t30 0 t30 0" fill="none" stroke="#ff5c8a" strokeWidth="6" strokeLinecap="round" />
        <polygon points="320,30 360,95 280,95" fill="#3ec1d3" />
        <circle cx="70" cy="220" r="34" fill="#ffd23f" />
        <rect x="300" y="190" width="60" height="60" fill="none" stroke="#111" strokeWidth="5" transform="rotate(20 330 220)" />
        <path d="M150 260 l20 -20 l20 20 l20 -20 l20 20" fill="none" stroke="#6a4cff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="230" y="20" width="10" height="60" fill="#111" transform="rotate(35 235 50)" />
      </svg>
      <div className="box"><Title className="ti">{title}</Title>{children}</div>
    </section>
  );
}
