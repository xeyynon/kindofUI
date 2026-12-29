// Switch, from kindofui: https://kindofui.suryapratik.dev/patterns/switch
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './switch.css';

export type SwitchListProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode;
  /** Text on the right of the title, for example "2 on". */
  summary?: ReactNode;
};

/** A titled list of switches. Put <Switch> parts in it. */
export function SwitchList({ title, summary, children, className = '', ...rest }: SwitchListProps) {
  const id = useId();
  return (
    <div {...rest} className={`kui-switch ${className}`.trim()}>
      <div className="hd"><b id={id}>{title}</b><span className="n">{summary}</span></div>
      <ul aria-labelledby={id}>{children}</ul>
    </div>
  );
}

const TEXTS = { on: 'On', off: 'Off', /** While the switch waits. */ turningOn: 'Turning on…', turningOff: 'Turning off…' };

/** The other attributes of an <input> work here too: name, disabled, ref. */
export type SwitchProps = Omit<ComponentProps<'input'>, 'type' | 'role' | 'onChange' | 'children'> & {
  label: ReactNode;
  note?: ReactNode;
  /**
   * Runs at once, without a Save button. Return a promise when the change takes time: the switch waits,
   * and it goes back when the promise fails.
   */
  onCheckedChange?: (checked: boolean) => void | Promise<unknown>;
  /** The note after a change that failed. */
  failed?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

export function Switch({ label, note, checked, defaultChecked = false, onCheckedChange, failed = 'No answer. Nothing changed.', texts, id, ...rest }: SwitchProps) {
  const t = { ...TEXTS, ...texts };
  const own = useId();
  const field = id ?? own;
  const [kept, setKept] = useState(defaultChecked);
  const [wanted, setWanted] = useState<boolean | null>(null);
  const [error, setError] = useState(false);
  const here = useRef(true);
  const now = wanted ?? checked ?? kept;

  useEffect(() => { here.current = true; return () => { here.current = false; }; }, []);

  const change = async (next: boolean) => {
    if (wanted !== null) return;
    setError(false);
    const work = onCheckedChange?.(next);
    if (work) {
      setWanted(next);
      const done = await work.then(() => true, () => false);
      if (!here.current) return;
      setWanted(null);
      setError(!done);
      if (!done) return;
    }
    if (checked === undefined) setKept(next);
  };

  return (
    <li className={wanted !== null ? 'busy' : error ? 'fail' : undefined}>
      <label htmlFor={field}>{label}</label>
      <small id={`${field}-n`} role="status">{wanted !== null ? (wanted ? t.turningOn : t.turningOff) : error ? failed : note}</small>
      <span className="k">
        <b aria-hidden="true">{now ? t.on : t.off}</b>
        <input {...rest} type="checkbox" role="switch" id={field} aria-describedby={`${field}-n`} checked={now} onChange={e => { void change(e.target.checked); }} />
        <i />
      </span>
    </li>
  );
}
