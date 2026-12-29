// Chart with a table view, from kindofui: https://kindofui.suryapratik.dev/patterns/charttable
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ChangeEvent, ComponentProps, CSSProperties, PointerEvent, ReactNode } from 'react';
import './charttable.css';

const TEXTS = { button: 'Show as table', /** The name of the slider that reads the chart. */ read: 'Read the chart point by point' };

export type ChartTableProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text under the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. */
  finding?: ReactNode;
  /** The name of the times, for the first column of the table, for example "Year". */
  timeName: string;
  times: readonly string[];
  /** One value for each time. Null when nobody knows. */
  series: readonly { name: string; values: readonly (number | null)[] }[];
  format?: (value: number) => string;
  /** The words for a value of null. */
  missing?: string;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Round numbers that hold all values, for example 0, 300, 600, 900. */
function ticks(values: readonly number[], fromZero = true, parts = 3) {
  if (!values.length) return [0, 1];
  const least = Math.min(...values), most = Math.max(...values), flat = most === least && !fromZero ? Math.abs(most) * 0.1 || 1 : 0;
  const low = fromZero ? Math.min(0, least) : least - flat, high = fromZero ? Math.max(0, most) || (low ? 0 : 1) : most + flat, size = 10 ** Math.floor(Math.log10((high - low) / parts));
  const step = size * ([1, 2, 3, 5].find(k => k * size * parts >= high - low) ?? 10), first = Math.floor(low / step + 1e-9), last = Math.ceil(high / step - 1e-9);
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)));
}

/** One Tab stop: a range input over the plot. The arrow keys, Home, End, the mouse and a finger go from point to point. */
function useReader(count: number) {
  const last = Math.max(count - 1, 0), [part, setPart] = useState(1), now = Math.round(part * last), go = (i: number) => setPart(i / (last || 1));
  const near = (e: PointerEvent<HTMLDivElement>) => { const box = e.currentTarget.getBoundingClientRect(); if (box.width) go(Math.max(0, Math.min(last, Math.round((e.clientX - box.left) / box.width * last)))); };
  const x = (i: number) => last ? i / last * 100 : 50;
  return { now, x, plot: { onPointerMove: near, onPointerDown: near }, input: { min: 0, max: last, value: now, onChange: (e: ChangeEvent<HTMLInputElement>) => go(e.target.valueAsNumber) } };
}

/** The line, with a gap where a value is missing. */
const path = (values: readonly (number | null)[], x: (i: number) => number, y: (v: number) => number) => values.map((v, i) => v === null ? '' : `${i && values[i - 1] != null ? 'L' : 'M'}${x(i)} ${y(v)}`).join('');
/** A value with no neighbor is a dot, because a line needs two values. */
const alone = (values: readonly (number | null)[]) => values.flatMap((v, i) => v !== null && values[i - 1] == null && values[i + 1] == null ? [[i, v] as const] : []);

/** The places of a few names under the axis, always with the first and the last one. */
function few(names: readonly string[], most?: number) {
  const fit = Math.max(2, most ?? Math.min(6, Math.floor(240 / (Math.max(...names.map(n => n.length), 0) * 6.2 + 10))));
  return names.length <= fit ? names.map((_, i) => i) : Array.from({ length: fit }, (_, k) => Math.floor(k * (names.length - 1) / (fit - 1)));
}
/** A long name at an end of the axis stays inside the chart. A very long one ends with dots, and the line below the chart has all of it. */
const shift = (name: string, i: number, count: number) => {
  const cut = name.length > 16 && count > 1 ? { maxWidth: '48%', overflow: 'hidden', textOverflow: 'ellipsis' } : {};
  return count > 1 && i === count - 1 && name.length > 5 ? { ...cut, transform: 'translateX(calc(-100% + 1em))' } : i === 0 && count > 1 && name.length > 10 ? { ...cut, transform: 'translateX(-2.5em)' } : undefined;
};

/** The room for the numbers next to the plot. */
const room = (names: readonly string[], least: number) => `${Math.max(least, 1 + 0.44 * Math.max(0, ...names.map(n => n.length)))}em`;

/** Each line has a color and a dash, so people can tell the lines apart without the color. */
const LOOKS = ['a', 'b', 'c'] as const, DASHES = [undefined, '6 4', '2 3', '10 3 2 3'], look = (i: number) => LOOKS[i % 3]!, dash = (i: number) => DASHES[i % 4];
const Key = ({ i }: { i: number }) => <svg className={`ln ${look(i)}`} viewBox="0 0 22 3" aria-hidden="true"><path d="M0 1.5H22" strokeDasharray={dash(i)} /></svg>;

/** The chart and the table come from the same numbers. */
export function ChartTable({ title, note, finding, timeName, times, series, format = n => n.toLocaleString('en'), missing = 'No value', texts, className = '', ...rest }: ChartTableProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), [table, setTable] = useState(false), { now, x, plot, input } = useReader(times.length), n = times.length - 1;
  const lines = series.map(s => ({ name: s.name, values: times.map((_, i) => s.values[i] ?? null) })), axis = ticks(lines.flatMap(l => l.values.filter(v => v !== null))), low = axis[0] ?? 0, high = axis.at(-1) ?? 1, y = (v: number) => (high - v) / (high - low) * 100;
  const write = (v: number | null | undefined) => v == null ? missing : format(v), words = times.length ? `${times[now]}: ${lines.map(l => `${l.name} ${write(l.values[now])}`).join(', ')}.` : missing;
  // A wide table scrolls. Then the keyboard must reach it.
  const long = (l: readonly string[]) => Math.max(0, ...l.flatMap(w => w.split(' ')).map(w => w.length)) * 0.6 + 0.8, wide = long([timeName, ...times]) + lines.reduce((a, l) => a + long([l.name, ...l.values.map(write)]), 0) > 14;

  return (
    <div {...rest} className={`kui-charttable ${className}`.trim()}>
      <div className="hd"><div><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div><button type="button" aria-pressed={table} onClick={() => setTable(!table)}>{t.button}</button></div>
      {finding && <p className="fi">{finding}</p>}
      {table ? (
        <div className="scroll" {...(wide && { tabIndex: 0, role: 'region', 'aria-labelledby': id })}>
          <table aria-labelledby={id}>
            <thead><tr><th scope="col">{timeName}</th>{lines.map(l => <th key={l.name} scope="col">{l.name}</th>)}</tr></thead>
            <tbody>{times.map((time, i) => <tr key={time}><th scope="row">{time}</th>{lines.map(l => <td key={l.name}>{write(l.values[i])}</td>)}</tr>)}</tbody>
          </table>
        </div>
      ) : (
        <div className="gr">
          <ul className="key">{lines.map((l, i) => <li key={l.name}><Key i={i} />{l.name}</li>)}</ul>
          <div className="plot" {...plot} style={{ '--at': `${x(now)}%`, '--side': room(axis.map(format), 2.9) } as CSSProperties}>
            <div className="dr" aria-hidden="true">
              {axis.map(v => <i key={v} className="g" style={{ top: `${y(v)}%` }}><b>{format(v)}</b></i>)}
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">{lines.map((l, i) => <path key={l.name} className={look(i)} strokeDasharray={dash(i)} d={path(l.values, x, y)} />)}</svg>
              {lines.flatMap((l, k) => { const last = l.values[n]; return [...alone(l.values).filter(([i]) => i !== n), ...(last == null ? [] : [[n, last] as const])].map(([i, v]) => <i key={`${l.name} ${i}`} className={`d ${look(k)}`} style={{ left: `${x(i)}%`, top: `${y(v)}%` }} />); })}
              {few(times).map(i => <span key={i} className={i && i < n ? 'x o' : 'x'} style={{ left: `${x(i)}%`, ...shift(times[i]!, i, times.length) }}>{times[i]}</span>)}
            </div>
            {times.length > 0 && <i className="cur" />}
            <input type="range" className="at" aria-label={t.read} aria-describedby={id} aria-valuetext={words} {...input} />
          </div>
          <p className="rd">{words}</p>
        </div>)}
    </div>
  );
}
