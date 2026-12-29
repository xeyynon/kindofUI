// Retro / Y2K / pixel, from kindofui: https://kindofui.suryapratik.dev/patterns/retro
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps } from 'react';
import './retro.css';

export type RetroWindowProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: string;
  /** With this, the window has a × button. */
  onClose?: () => void;
  closeLabel?: string;
};

/** A window from the desktop of 1995. The font is VT323: load it on your page, or a normal monospace font shows. */
export function RetroWindow({ title, onClose, closeLabel = 'Close', className = '', children, ...rest }: RetroWindowProps) {
  return (
    <section aria-label={title} {...rest} className={`kui-retro win ${className}`.trim()}>
      <div className="tb"><span>{title}</span>{onClose && <button type="button" aria-label={closeLabel} onClick={onClose}>×</button>}</div>
      <div className="bd">{children}</div>
    </section>
  );
}

/** Blue blocks that fill a grey bar. */
export function RetroProgress({ value, label }: { /** From 0 to 100. */ value: number; label: string }) {
  return <div className="pb" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><div style={{ width: `${value}%` }} /></div>;
}
