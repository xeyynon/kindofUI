// Skeuomorphism, from kindofui: https://kindofui.suryapratik.dev/patterns/skeuo
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './skeuo.css';

export type LeatherPadProps = Omit<ComponentProps<'div'>, 'title'> & { title: ReactNode };

/** A yellow writing pad with a leather top. The handwriting is the font Caveat: load it on your page, or another script font shows. */
export function LeatherPad({ title, className = '', children, ...rest }: LeatherPadProps) {
  return <div {...rest} className={`kui-skeuo pad ${className}`.trim()}><div className="lea">{title}</div><div className="paper">{children}</div></div>;
}

export type MetalSwitchProps = Omit<ComponentProps<'button'>, 'aria-pressed' | 'children'> & {
  label: string;
  /** Leave it out, and the switch keeps its own state. */
  on?: boolean;
  defaultOn?: boolean;
  onChangeOn?: (on: boolean) => void;
};

/** A switch with a metal knob. The label has light text for a dark background, for example wood. */
export function MetalSwitch({ label, on, defaultOn = false, onChangeOn, onClick, className = '', ...rest }: MetalSwitchProps) {
  const [own, setOwn] = useState(defaultOn);
  const now = on ?? own;

  return (
    <label className={`kui-skeuo ${className}`.trim()}>{label}
      <button type="button" {...rest} className="sw" aria-label={label} aria-pressed={now}
        onClick={e => { onClick?.(e); if (e.defaultPrevented) return; if (on === undefined) setOwn(!now); onChangeOn?.(!now); }} />
    </label>
  );
}
