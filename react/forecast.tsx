// Forecast with a range, from kindofui: https://kindofui.suryapratik.dev/patterns/forecast
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ChangeEvent, ComponentProps, CSSProperties, PointerEvent, ReactNode } from 'react';
import './forecast.css';

const TEXTS = {
  counted: 'Counted', forecast: 'Forecast', /** The name of the slider that reads the chart. */ read: 'Read the chart point by point',
  known: (time: string, value: string) => `${time}: ${value}, counted.`,
  next: (time: string, low: string, high: string, middle: string) => `${time}: ${low} to ${high}, forecast. Middle: ${middle}.`
};

export type ForecastChartProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. */
  finding?: ReactNode;
  /** Your own fields above the chart. */
  controls?: ReactNode;
  /** What you counted, from the oldest to the newest. Null when nobody knows. */
  known: readonly { time: string; value: number | null }[];
  /** What you expect after that. The chart does not work it out. It draws the range that your model gives. */
  next: readonly { time: string; low: number; middle: number; high: number }[];
  /** The words after a value, for example "orders". */
  unit?: string;
  /** Your own numbers for the axis, from low to high. The chart takes others when a value does not fit. */
  axis?: readonly number[];
  /** How many times stand under the axis. */
  labels?: number;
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

export function ForecastChart({ title, note, finding, controls, known, next, unit = '', axis: wish, labels, format = n => n.toLocaleString('en'), missing = 'No value', texts, className = '', ...rest }: ForecastChartProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), n = known.length - 1, names = [...known, ...next].map(p => p.time), { now, x, plot, input } = useReader(names.length);
  const counted = known.map(p => p.value), values = [...counted.filter(v => v !== null), ...next.flatMap(p => [p.low, p.middle, p.high])], own = wish && wish.length > 1 && values.every(v => v >= wish[0]! && v <= wish.at(-1)!);
  const axis = own ? wish : ticks(values, false), low = axis[0] ?? 0, high = axis.at(-1) ?? 1, y = (v: number) => (high - v) / (high - low) * 100;
  // The range starts at the last counted value, if there is one.
  const last = counted[n] ?? null, start = last === null ? [] : [{ i: n, low: last, middle: last, high: last }], range = [...start, ...next.map((p, k) => ({ i: n + 1 + k, ...p }))];
  const line = (l: [number, number][]) => l.map(([i, v], k) => `${k ? 'L' : 'M'}${x(i)} ${y(v)}`).join(''), area = line([...range.map(p => [p.i, p.high] as [number, number]), ...range.map(p => [p.i, p.low] as [number, number]).reverse()]);
  const amount = (v: string) => unit ? `${v} ${unit}` : v, say = (i: number) => {
    const old = known[i], p = next[i - n - 1];
    return old ? old.value === null ? `${old.time}: ${missing}` : t.known(old.time, amount(format(old.value))) : p ? t.next(p.time, format(p.low), amount(format(p.high)), format(p.middle)) : missing;
  }, words = say(now), edge = Math.max(22, Math.min(78, x(n)));

  return (
    <div {...rest} className={`kui-forecast ${className}`.trim()}>
      {controls}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      <div className="plot" {...plot} style={{ '--at': `${x(now)}%`, '--side': room(axis.map(format), 2.9) } as CSSProperties}>
        <div className="dr" aria-hidden="true">
          {axis.map(v => <i key={v} className="g" style={{ top: `${y(v)}%` }}><b>{format(v)}</b></i>)}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">{range.length > 1 && <><path className="ar" d={`${area}Z`} /><path className="fu" d={line(range.map(p => [p.i, p.middle]))} /></>}<path d={path(counted, x, y)} /></svg>
          {known.length > 0 && next.length > 0 && <><i className={edge === x(n) ? 'now' : 'now in'} style={{ left: `${x(n)}%` }} /><span className="n" style={{ right: `${100 - edge}%`, marginRight: 6 }}>{t.counted}</span><span className="n f" style={{ left: `${edge}%`, marginLeft: 6 }}>{t.forecast}</span></>}
          {range.length === 1 && last === null && range.map(p => <i key={p.i} className="ra" style={{ left: `${x(p.i)}%`, top: `${y(p.high)}%`, height: `${y(p.low) - y(p.high)}%` }} />)}
          {[...alone(counted).filter(([i]) => i !== n), ...(last === null ? range.slice(0, 1).map(p => [p.i, p.middle] as const) : [[n, last] as const])].map(([i, v]) => <i key={i} className="d" style={{ left: `${x(i)}%`, top: `${y(v)}%` }} />)}
          {few(names, labels).map(i => <span key={i} className={i && i < names.length - 1 ? 'x o' : 'x'} style={{ left: `${x(i)}%`, ...shift(names[i]!, i, names.length) }}>{names[i]}</span>)}
        </div>
        {names.length > 0 && <i className="cur" />}
        <input type="range" className="at" aria-label={t.read} aria-describedby={id} aria-valuetext={words} {...input} />
      </div>
      <p className="rd">{words}</p>
      {finding && <p className="say" role="status">{finding}</p>}
    </div>
  );
}
