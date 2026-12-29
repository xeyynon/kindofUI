// Progressive disclosure, from kindofui: https://kindofui.suryapratik.dev/patterns/disclosure
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './disclosure.css';

export type DisclosureProps = Omit<ComponentProps<'details'>, 'open' | 'onToggle'> & {
  /** The line that is always there, for example "Advanced settings". */
  summary: ReactNode;
  /** Leave it out, and the component opens and closes itself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Disclosure({ summary, open, defaultOpen = false, onOpenChange, className = '', children, ...rest }: DisclosureProps) {
  const [own, setOwn] = useState(defaultOpen);
  const now = open ?? own;

  const set = (next: boolean) => {
    if (next === now) return;
    if (open === undefined) setOwn(next);
    onOpenChange?.(next);
  };

  // The browser can open it too, for example when somebody searches in the page: onToggle hears that.
  return (
    <details {...rest} open={now} onToggle={e => set(e.currentTarget.open)} className={`kui-disclosure ${className}`.trim()}>
      <summary onClick={e => { e.preventDefault(); set(!now); }}>{summary}</summary>
      {children}
    </details>
  );
}
