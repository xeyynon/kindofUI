// Dock, from kindofui: https://kindofui.suryapratik.dev/patterns/dock
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, ReactNode } from 'react';
import './dock.css';

export type DockApp = {
  id: string;
  label: string;
  icon: ReactNode;
  /** A CSS background. */
  background: string;
  /** A dot under the icon. A screen reader says it too. */
  running?: boolean;
};

export type DockProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The name of the row, for a screen reader. */
  label: string;
  apps: readonly DockApp[];
  onOpen: (id: string) => void;
  /** What a screen reader says for an app that runs. */
  runningText?: string;
};

/** A row of app icons. They grow under the pointer and with the keyboard focus. Put it on a picture or on a dark colour. */
export function Dock({ label, apps, onOpen, runningText = 'running', className = '', ...rest }: DockProps) {
  return (
    <div role="group" aria-label={label} {...rest} className={`kui-dock dk ${className}`.trim()}>
      {apps.map(a => (
        <button key={a.id} type="button" className={a.running ? 'run' : undefined} data-n={a.label} aria-label={a.running ? `${a.label}, ${runningText}` : a.label} style={{ background: a.background }} onClick={() => onOpen(a.id)}>{a.icon}</button>
      ))}
    </div>
  );
}
