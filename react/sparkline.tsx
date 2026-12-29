// Sparkline, from kindofui: https://kindofui.suryapratik.dev/patterns/sparkline
// SPDX-License-Identifier: MIT-0
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './sparkline.css';

const TEXTS = {
  line: (first: string, last: string, lowest: string, highest: string) => `from ${first} to ${last}. Lowest ${lowest}, highest ${highest}.`, lost: (count: number, all: number) => `${count} of ${all}`,
  up: (change: string) => `Up ${change}`, down: (change: string) => `Down ${change}`, same: 'No change'
};

/** A value that nobody knows is null, never 0. The line has a gap there. */
export type Values = readonly (number | null)[];
const isKnown = (v: number | null | undefined): v is number => v != null;

/** Only the line, for a tile or a table of your own. Put it into an element with the class kui-sparkline. */
export function Sparkline({ values, label }: { values: Values; /** What the line shows, for a screen reader. */ label: string }) {
  const known = values.filter(isKnown), low = Math.min(...known), high = Math.max(...known), last = values.at(-1);
  const x = (i: number) => values.length > 1 ? i / (values.length - 1) * 100 : 100, y = (v: number) => high === low ? 50 : 100 - (v - low) / (high - low) * 100;
  const line = values.map((v, i) => v === null ? '' : `${i && values[i - 1] !== null ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}${i && values[i - 1] !== null ? '' : 'h0'}`).join('');
  return (
    <span className="sp" role="img" aria-label={label}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={line} /></svg>
      {last != null && <i style={{ left: '100%', top: `${y(last)}%` }} />}
    </span>
  );
}

export type SparklineListProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** Your own fields above the list. */
  controls?: ReactNode;
  rows: readonly { label: string; values: Values }[];
  /** The time that the lines show, for example "12 weeks". */
  period: string;
  /** "numbers" shows every value in a table. It needs "times". */
  as?: 'tiles' | 'table' | 'numbers';
  /** A name for each value, for example the number of the week. */
  times?: readonly string[];
  /** The words at the top of the columns. */
  heads?: { row: string; now: string; change: string; time: string };
  format?: (value: number) => string;
  /** The change from the first to the last value. A percentage needs a first value above 0, so else it is a difference. */
  change?: (first: number, last: number) => string;
  /** The words for a value of null. */
  missing?: string;
  hint?: ReactNode;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

export function SparklineList({ title, note, controls, rows, period, as = 'tiles', times, heads = { row: 'Measure', now: 'Now', change: 'Change', time: 'Time' }, format = n => n.toLocaleString('en'), change, missing = 'No value', hint = as === 'numbers' ? '' : 'Each line has its own scale. Compare the shapes, not the heights.', texts, className = '', ...rest }: SparklineListProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId(), show = (v: number | null | undefined) => v == null ? missing : format(v);
  const usual = (first: number, last: number) => { const percent = first > 0, d = percent ? Math.round((last / first - 1) * 100) : Number((last - first).toPrecision(12)); return d ? (d > 0 ? t.up : t.down)(percent ? `${Math.abs(d)}%` : format(Math.abs(d))) : t.same; };
  const moved = (values: Values) => { const first = values.find(isKnown), last = values.at(-1); return first == null || last == null || values.length < 2 ? '' : (change ?? usual)(first, last); };
  const line = (r: { label: string; values: Values }) => {
    const known = r.values.filter(isKnown), lost = r.values.length - known.length;
    return <Sparkline values={r.values} label={`${r.label}, ${period}: ` + (known.length ? t.line(show(r.values[0]), show(r.values.at(-1)), format(Math.min(...known)), format(Math.max(...known))) + (lost ? ` ${missing}: ${t.lost(lost, r.values.length)}.` : '') : missing)} />;
  };

  return (
    <div {...rest} className={`kui-sparkline ${className}`.trim()}>
      {controls && <div className="ct">{controls}</div>}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      {as === 'tiles' ? (
        <ul className="ti" aria-labelledby={id}>{rows.map(r => <li key={r.label}><span className="nm">{r.label}</span><b className={r.values.at(-1) == null ? 'no none' : 'no'}>{show(r.values.at(-1))}</b><small>{moved(r.values)}</small>{line(r)}</li>)}</ul>
      ) : as === 'table' ? (
        <table aria-labelledby={id}>
          <thead><tr><th scope="col">{heads.row}</th><th scope="col">{period}</th><th scope="col" className="n">{heads.now}</th><th scope="col" className="n">{heads.change}</th></tr></thead>
          <tbody>{rows.map(r => <tr key={r.label}><th scope="row">{r.label}</th><td>{line(r)}</td><td className="n">{show(r.values.at(-1))}</td><td className="n">{moved(r.values)}</td></tr>)}</tbody>
        </table>
      ) : (
        <table aria-labelledby={id} className="all">
          <thead><tr><th scope="col">{heads.time}</th>{rows.map(r => <th key={r.label} scope="col" className="n">{r.label}</th>)}</tr></thead>
          <tbody>{(times ?? []).map((time, i) => <tr key={time}><th scope="row">{time}</th>{rows.map(r => <td key={r.label} className="n">{show(r.values[i])}</td>)}</tr>)}</tbody>
        </table>
      )}
      {hint && <p className="rd">{hint}</p>}
    </div>
  );
}
