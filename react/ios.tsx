// Apple HIG (iOS style), from kindofui: https://kindofui.suryapratik.dev/patterns/ios
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './ios.css';

export type SettingsScreenProps = Omit<ComponentProps<'div'>, 'title'> & {
  title?: ReactNode;
  titleAs?: 'h1' | 'h2' | 'h3';
};

/** The grey page. Put one or more <SettingsGroup> in it. */
export function SettingsScreen({ title, titleAs: Title = 'h2', className = '', children, ...rest }: SettingsScreenProps) {
  return <div {...rest} className={`kui-ios ${className}`.trim()}>{title && <Title className="ti">{title}</Title>}{children}</div>;
}

/** Lines that belong together, on one white card. */
export function SettingsGroup({ className = '', ...rest }: ComponentProps<'div'>) {
  return <div {...rest} className={`grp ${className}`.trim()} />;
}

type RowProps = { title: string; icon?: ReactNode; /** The colour behind the icon. */ iconColor?: string };
const Start = ({ title, icon, iconColor }: RowProps) => <>{icon && <i aria-hidden="true" style={{ background: iconColor }}>{icon}</i>}<span>{title}</span></>;

export type LinkRowProps = RowProps & { href: string; /** The present value, in grey. */ value?: ReactNode };

/** A line that opens the next page. */
export function LinkRow({ href, value, ...row }: LinkRowProps) {
  return <a className="row" href={href}><Start {...row} />{value && <em>{value}</em>}<b aria-hidden="true">›</b></a>;
}

export type SwitchRowProps = RowProps & {
  /** Leave it out, and the switch keeps its own state. */
  on?: boolean;
  defaultOn?: boolean;
  onChangeOn?: (on: boolean) => void;
};

/** A line with a switch. */
export function SwitchRow({ on, defaultOn = false, onChangeOn, ...row }: SwitchRowProps) {
  const [own, setOwn] = useState(defaultOn);
  const now = on ?? own;

  return <div className="row"><Start {...row} /><button type="button" className="isw" aria-label={row.title} aria-pressed={now} onClick={() => { if (on === undefined) setOwn(!now); onChangeOn?.(!now); }} /></div>;
}
