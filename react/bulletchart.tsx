// Bullet chart, from kindofui: https://kindofui.suryapratik.dev/patterns/bulletchart
// SPDX-License-Identifier: MIT-0
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './bulletchart.css';

const TEXTS = {
  over: (difference: string) => `${difference} over`, short: (difference: string) => `${difference} short`, reached: 'On target', own: (target: string) => `target ${target}`,
  bars: 'All bars start on one line, so you compare them at a glance.', line: 'The dark line is the target.'
};

/** A value that nobody knows is null, never 0. A value below 0 has its number but no bar. */
export type BulletRow = { label: string; value: number | null; /** Only when this row has a target of its own. */ target?: number };

export type BulletChartProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. */
  finding?: ReactNode;
  /** Your own fields above the chart. */
  controls?: ReactNode;
  /** The names of the first and the last column, for example ['Store', 'Sales']. */
  columns: readonly [label: string, value: string];
  rows: readonly BulletRow[];
  /** The target of all rows. */
  target?: number;
  /** The word before the target. */
  targetName?: string;
  /** The end of the axis. Leave it out for the next round number. The axis starts at 0. */
  max?: number;
  /** Bars are easier to compare. Gauges need more room. */
  as?: 'bars' | 'gauges';
  format?: (value: number) => string;
  /** The words next to the value, for example "12 over". */
  compare?: (value: number, target: number) => string;
  /** The words for a value of null. */
  missing?: string;
  hint?: ReactNode;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Round numbers from 0 that hold all values, for example 0, 25, 50, 75, 100. */
function ticks(values: readonly number[], parts = 4) {
  const high = Math.max(0, ...values) || 1, size = 10 ** Math.floor(Math.log10(high / parts)), step = size * ([1, 2, 2.5, 5].find(k => k * size * parts >= high) ?? 10);
  return Array.from({ length: Math.ceil(high / step - 1e-9) + 1 }, (_, i) => Number((i * step).toPrecision(12)));
}

// A half circle. 0 is on the left, and 1 is on the right.
const point = (part: number, r: number) => { const a = Math.PI * (1 - part); return [(60 + r * Math.cos(a)).toFixed(2), (62 - r * Math.sin(a)).toFixed(2)] as const; };
const arc = (part: number) => `M${point(0, 48).join(' ')}A48 48 0 0 1 ${point(part, 48).join(' ')}`;

export function BulletChart({ title, note, finding, controls, columns, rows, target, targetName = 'Target', max, as = 'bars', format = n => n.toLocaleString('en'), compare, missing = 'No value', hint, texts, className = '', ...rest }: BulletChartProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId(), aim = (r: BulletRow) => r.target ?? target;
  const axis = ticks([max, target, ...rows.flatMap(r => [r.value, r.target])].filter((v): v is number => v != null)), top = axis.at(-1) ?? 1, part = (v: number) => Math.min(1, Math.max(0, v / top));
  const say = compare ?? ((v: number, goal: number) => { const d = Number((v - goal).toPrecision(12)); return d > 0 ? t.over(format(d)) : d < 0 ? t.short(format(-d)) : t.reached; });
  const result = (r: BulletRow) => { const goal = aim(r); return r.value !== null && goal !== undefined ? say(r.value, goal) + (r.target === undefined ? '' : `, ${t.own(format(goal))}`) : ''; };
  const help = hint ?? [as === 'bars' && t.bars, rows.some(r => aim(r) !== undefined) && t.line].filter(Boolean).join(' ');
  // The words over the target line stay inside their column.
  const goalWidth = target === undefined ? 0 : (targetName.length + format(target).length + 1) * 0.58;
  const long = Math.max(...axis.map(v => format(v).length)) > 4, at = part(target ?? 0) * 100;

  return (
    <div {...rest} className={`kui-bulletchart ${className}`.trim()}>
      {controls && <div className="ct">{controls}</div>}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      {finding && <p className="fi" role="status">{finding}</p>}
      {as === 'bars' ? (
        <table aria-labelledby={id}>
          <thead><tr>
            <th scope="col">{columns[0]}</th>
            <th scope="col"><div className="hd">{target !== undefined && <span style={{ [at > 60 ? 'right' : 'left']: `min(${at > 60 ? 100 - at : at}%, 100% - ${goalWidth}em)` }}>{targetName} {format(target)}</span>}</div></th>
            <th scope="col">{columns[1]}</th>
          </tr></thead>
          <tbody>{rows.map(r => { const goal = aim(r); return (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td><div className="tk" aria-hidden="true">{r.value !== null && <i style={{ width: `${part(r.value) * 100}%` }} />}{goal !== undefined && <u style={{ left: `${part(goal) * 100}%` }} />}</div></td>
              <td>{r.value === null ? missing : <><b>{format(r.value)}</b>{result(r)}</>}</td>
            </tr>); })}</tbody>
          <tfoot aria-hidden="true"><tr><td /><td><div className="ax">{axis.map((v, i) => (!long || i === 0 || v === top) && <span key={v} style={{ left: `${v / top * 100}%` }}>{format(v)}</span>)}</div></td><td /></tr></tfoot>
        </table>
      ) : (
        <ul className="ga" aria-labelledby={id}>{rows.map(r => { const goal = aim(r), [x1, y1] = point(part(goal ?? 0), 38), [x2, y2] = point(part(goal ?? 0), 59); return (
          <li key={r.label}>
            <svg viewBox="0 0 120 70" aria-hidden="true"><path d={arc(1)} />{r.value !== null && <path className="v" d={arc(part(r.value))} />}{goal !== undefined && <line x1={x1} y1={y1} x2={x2} y2={y2} />}</svg>
            <b>{r.value === null ? '–' : format(r.value)}</b><span>{r.label}</span><small>{r.value === null ? missing : result(r)}</small>
          </li>); })}</ul>
      )}
      {help && <p className="rd">{help}</p>}
    </div>
  );
}
