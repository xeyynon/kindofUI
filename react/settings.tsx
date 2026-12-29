// Settings page, from kindofui: https://kindofui.suryapratik.dev/patterns/settings
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './settings.css';

export type SettingsGroupProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: ReactNode;
  /** Red border and title, for things that cannot be undone. */
  danger?: boolean;
};

/** A titled box. Put <SettingsRow> parts in it. */
export function SettingsGroup({ title, danger, children, className = '', ...rest }: SettingsGroupProps) {
  const id = useId();
  return (
    <section {...rest} aria-labelledby={id} className={`kui-settings ${className}`.trim()}>
      <h3 id={id} className={danger ? 'dz' : undefined}>{title}</h3>
      <div className={danger ? 'grp dz' : 'grp'}>{children}</div>
    </section>
  );
}

export type SettingsRowProps = {
  label: ReactNode;
  note?: ReactNode;
  /** The control on the right: a <Toggle>, a <select> or a button. */
  children: ReactNode;
};

export function SettingsRow({ label, note, children }: SettingsRowProps) {
  return <div className="rw"><span><b>{label}</b>{note && <small>{note}</small>}</span>{children}</div>;
}

export type ToggleProps = Omit<ComponentProps<'button'>, 'children' | 'type'> & {
  /** The name for a screen reader: the same words as the label of the row. */
  label: string;
  /** Leave it out, and the component keeps it itself. */
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};

export function Toggle({ label, pressed, defaultPressed = false, onPressedChange, onClick, className = '', ...rest }: ToggleProps) {
  const [own, setOwn] = useState(defaultPressed);
  const now = pressed ?? own;

  return (
    <button {...rest} type="button" className={`sw3 ${className}`.trim()} aria-label={label} aria-pressed={now}
      onClick={e => { onClick?.(e); if (pressed === undefined) setOwn(!now); onPressedChange?.(!now); }} />
  );
}
