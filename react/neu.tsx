// Neumorphism, from kindofui: https://kindofui.suryapratik.dev/patterns/neu
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps } from 'react';
import './neu.css';

/** The surface. The shadows only work on this colour, so the other parts must stand in it. */
export function SoftPanel({ className = '', ...rest }: ComponentProps<'div'>) {
  return <div {...rest} className={`kui-neu ${className}`.trim()} />;
}

export type SoftToggleProps = Omit<ComponentProps<'button'>, 'aria-pressed'> & {
  /** Leave it out, and the button keeps its own state. */
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};

/** A button that stays in: it is on, and the next press takes it out again. */
export function SoftToggle({ pressed, defaultPressed = false, onPressedChange, onClick, className = '', ...rest }: SoftToggleProps) {
  const [own, setOwn] = useState(defaultPressed);
  const now = pressed ?? own;

  return (
    <button type="button" {...rest} aria-pressed={now} className={`nb ${className}`.trim()}
      onClick={e => { onClick?.(e); if (e.defaultPrevented) return; if (pressed === undefined) setOwn(!now); onPressedChange?.(!now); }} />
  );
}

/** A round field that shows one value, from 0 to 100. */
export function SoftDial({ value, label }: { value: number; label: string }) {
  return <div className="knob" role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><div>{value}%</div></div>;
}
