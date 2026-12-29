// Button, from kindofui: https://kindofui.suryapratik.dev/patterns/button
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import './button.css';

/** All attributes of a <button> work here too: type, name, ref. The type is "button" when you leave it out. */
export type ButtonProps = ComponentProps<'button'> & {
  /** One main button on a screen. */
  look?: 'main' | 'plain' | 'danger';
  /** The work goes on. A second press does nothing. */
  busy?: boolean;
  /** Shows while the work goes on, for example "Saving". */
  busyLabel?: ReactNode;
  /**
   * Something is missing. The button stays reachable, so everybody can find out why. Say the reason in a text
   * next to the button and point aria-describedby at it.
   */
  notReady?: boolean;
  /** Runs on a press while the button is not ready, for example to put the focus in the empty field. */
  onNotReady?: () => void;
};

const looks = { main: 'b1', plain: 'b2', danger: 'b3' };

export function Button({ look = 'main', busy, busyLabel, notReady, onNotReady, onClick, type = 'button', className = '', children, ...rest }: ButtonProps) {
  const press = (e: MouseEvent<HTMLButtonElement>) => {
    if (!busy && !notReady) { onClick?.(e); return; }
    e.preventDefault(); // no submit either
    if (!busy) onNotReady?.();
  };

  return (
    <button {...rest} type={type} className={`kui-button ${looks[look]} ${className}`.trim()} aria-busy={busy || undefined} aria-disabled={notReady || undefined} onClick={press}>
      {busy && busyLabel ? busyLabel : children}
    </button>
  );
}
