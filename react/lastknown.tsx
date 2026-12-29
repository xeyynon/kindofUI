// Last known value (stale-while-revalidate), from kindofui: https://kindofui.suryapratik.dev/patterns/lastknown
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './lastknown.css';

export type LastKnownValueProps = Omit<ComponentProps<'div'>, 'children'> & {
  label: ReactNode;
  /** The last value that you have. Do not empty it while new data loads. */
  value: string;
  /** A second line, for example "₹4.21L revenue". */
  detail?: ReactNode;
  /** How old the value is, for example "2 min ago". When an update fails, say so here: "Not updated. From 2 min ago". */
  when: ReactNode;
  updating?: boolean;
  /** Shows in the place of the time while new data loads. */
  updatingText?: string;
};

/** Keeps the last value on the screen while new data loads. A new value lights up for a moment, and nothing moves. */
export function LastKnownValue({ label, value, detail, when, updating = false, updatingText = 'Updating', className = '', ...rest }: LastKnownValueProps) {
  const [seen, setSeen] = useState(value);

  useEffect(() => {
    if (seen === value) return;
    const timer = setTimeout(() => setSeen(value), 50);
    return () => clearTimeout(timer);
  }, [seen, value]);

  return (
    <div {...rest} className={`kui-lastknown lk-tile ${className}`.trim()} aria-busy={updating}>
      <div className="lk-top">
        <span>{label}</span>
        <span className="lk-when" role="status">{updating ? <><span className="lk-ring" aria-hidden="true" />{updatingText}</> : when}</span>
      </div>
      <div className={seen === value ? 'lk-num' : 'lk-num chg'}>{value}</div>
      {detail && <div className="lk-sub">{detail}</div>}
    </div>
  );
}
