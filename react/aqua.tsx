// Aqua, from kindofui: https://kindofui.suryapratik.dev/patterns/aqua
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, CSSProperties } from 'react';
import './aqua.css';

export type AquaWindowProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: string;
  /** True while the window works: its button is grey then. */
  busy?: boolean;
};

/** A window with fine stripes and three drops of gel in the title bar. The drops are only a picture. */
export function AquaWindow({ title, busy = false, className = '', children, ...rest }: AquaWindowProps) {
  return (
    <section aria-label={title} {...rest} className={`kui-aqua win ${className}`.trim()}>
      <div className="tb">{['#ff5f52', '#ffc02e', '#35c33f'].map(c => <i key={c} style={{ '--c': c } as CSSProperties} />)}<b>{title}</b></div>
      <div className={busy ? 'bd busy' : 'bd'}>{children}</div>
    </section>
  );
}

/** The blue gel button for the main action. It pulses, and it stands still for people who ask for less motion. */
export function AquaButton({ className = '', ...rest }: ComponentProps<'button'>) {
  return <button type="button" {...rest} className={`go ${className}`.trim()} />;
}

export function AquaProgress({ value, max, label }: { value: number; max: number; label: string }) {
  return <div className="bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}><i style={{ width: `${value / max * 100}%` }} /></div>;
}
