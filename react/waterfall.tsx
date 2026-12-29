// Waterfall chart, from kindofui: https://kindofui.suryapratik.dev/patterns/waterfall
// SPDX-License-Identifier: MIT-0
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './waterfall.css';

const TEXTS = { start: 'Start', end: 'End', adds: 'Adds', takes: 'Takes away', balance: 'Balance', leftOut: 'left out', incomplete: 'without the missing values' };

/** Above 0 adds, and below 0 takes away. A value that nobody knows is null, never 0. */
export type Move = { label: string; value: number | null; /** Keeps the row, but does not count it. */ leaveOut?: boolean };

export type WaterfallChartProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. The function gets the total at the end. */
  finding?: ReactNode | ((end: number) => ReactNode);
  /** Your own fields below the chart. */
  children?: ReactNode;
  /** The total at the start. The component works out the total at the end. */
  start: number;
  moves: readonly Move[];
  /** Writes a number without its sign, for example n => `₹${n}`. */
  format?: (value: number) => string;
  /** The words for a value of null. */
  missing?: string;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Each bar starts where the bar before it ends. The first and the last bar start at 0, because they are totals. */
export function WaterfallChart({ title, note, finding, children, start, moves, format = n => n.toLocaleString('en'), missing = 'No value', texts, className = '', ...rest }: WaterfallChartProps) {
  const t = { ...TEXTS, ...texts }, id = useId();
  let sum = start;
  const rows = moves.map(m => { const from = sum, value = m.leaveOut ? 0 : m.value ?? 0; sum = Number((sum + value).toPrecision(12)); return { ...m, from, to: sum }; });
  const all = [0, start, ...rows.map(r => r.to)], low = Math.min(...all), span = Math.max(...all) - low || 1, at = (v: number) => `${(v - low) / span * 100}%`;
  const total = (v: number) => (v < 0 ? '−' : '') + format(Math.abs(v)), link = (v: number) => <u style={{ left: `calc(${at(v)} - 1px)` }} />, zero = low < 0 && <u className="zero" style={{ left: at(0) }} />;
  const bar = (from: number, to: number, look?: string) => <i className={look} style={{ left: at(Math.min(from, to)), width: `${Math.abs(to - from) / span * 100}%` }} />;

  return (
    <div {...rest} className={`kui-waterfall ${className}`.trim()}>
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      <ul className="key"><li><i className="up" />{t.adds}</li><li><i className="dn" />{t.takes}</li><li><i />{t.balance}</li></ul>
      <ol className={low < 0 ? 'wf2 below' : 'wf2'} aria-labelledby={id}>
        <li className="sum"><span>{t.start}</span><span className="t">{zero}{bar(0, start)}{link(start)}</span><b>{total(start)}</b></li>
        {rows.map(r => (
          <li key={r.label}>
            <span>{r.label}</span>
            <span className="t">{zero}{r.to !== r.from && bar(r.from, r.to, r.to > r.from ? 'up' : 'dn')}{link(r.to)}</span>
            <b>{r.leaveOut ? t.leftOut : r.value === null ? missing : (r.value > 0 ? '+' : r.value < 0 ? '−' : '') + format(Math.abs(r.value))}</b>
          </li>))}
        <li className="sum"><span>{t.end}{rows.some(r => r.value === null && !r.leaveOut) && <small>{t.incomplete}</small>}</span><span className="t">{zero}{bar(0, sum)}</span><b>{total(sum)}</b></li>
      </ol>
      {children}
      {finding && <p className="say" role="status">{typeof finding === 'function' ? finding(sum) : finding}</p>}
    </div>
  );
}
