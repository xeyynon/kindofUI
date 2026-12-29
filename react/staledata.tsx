// Stale data mark, from kindofui: https://kindofui.suryapratik.dev/patterns/staledata
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, ReactNode } from 'react';
import './staledata.css';

const two = (n: number) => String(n).padStart(2, '0');
const amount = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
const long = (minutes: number) => minutes < 60 ? amount(minutes, 'minute') : minutes < 1440 ? amount(Math.floor(minutes / 60), 'hour') : amount(Math.floor(minutes / 1440), 'day');

const TEXTS = {
  column: (time: string) => `At ${time}`, now: (time: string) => `Time now: ${time}`, old: 'Too old.',
  last: (time: string, minutes: number) => `Last update ${time}, ${long(minutes)} ago.`,
  every: (minutes: number) => `A new one should come every ${minutes === 1 ? 'minute' : long(minutes)}.`
};

export type AgedTableProps = Omit<ComponentProps<'div'>, 'children'> & {
  caption: ReactNode;
  /** The name of the first column. */
  column: ReactNode;
  rows: readonly { name: string; value: ReactNode }[];
  /** The time of the last update. */
  updated: Date;
  /** The time now. Set it again from time to time, so that the age stays right. */
  now: Date;
  /** A new update should come after this many minutes. */
  every: number;
  /** After this many minutes the data is too old to use. Leave it out, and it is two updates that did not come. */
  oldAfter?: number;
  /** Writes a time. */
  formatTime?: (time: Date) => string;
  /** Your own words, for example { column: time => `In stock at ${time}` }. */
  texts?: Partial<typeof TEXTS>;
};

/** Numbers with the time that they are from. When the source stops, the table says so. */
export function AgedTable({ caption, column, rows, updated, now, every, oldAfter = every * 2, formatTime = d => `${two(d.getHours())}:${two(d.getMinutes())}`, texts, className = '', ...rest }: AgedTableProps) {
  const t = { ...TEXTS, ...texts };
  const age = Math.max(0, Math.floor((now.getTime() - updated.getTime()) / 60000)), time = formatTime(updated);
  return (
    <div {...rest} className={`kui-staledata ${className}`.trim()}>
      <table>
        <caption>{caption}<span className="now">{t.now(formatTime(now))}</span></caption>
        <thead><tr><th scope="col">{column}</th><th scope="col">{t.column(time)}</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.name}><th scope="row">{r.name}</th><td>{r.value}</td></tr>)}</tbody>
      </table>
      <p className="nt" role="status">{age > oldAfter && <b>{t.old} </b>}{t.last(time, age)} {t.every(every)}</p>
    </div>
  );
}
