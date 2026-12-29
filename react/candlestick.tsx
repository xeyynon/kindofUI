// Candlestick chart, from kindofui: https://kindofui.suryapratik.dev/patterns/candlestick
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ChangeEvent, ComponentProps, CSSProperties, PointerEvent, ReactNode } from 'react';
import './candlestick.css';

const TEXTS = {
  rose: 'Rose', fell: 'Fell', /** The name of the slider that reads the chart. */ read: 'Read the chart candle by candle',
  candle: (name: string, first: string, highest: string, lowest: string, last: string) => `${name}: first ${first}, highest ${highest}, lowest ${lowest}, last ${last}.`,
  up: (by: string) => `It rose by ${by}.`, down: (by: string) => `It fell by ${by}.`, same: 'It did not change.'
};

export type Candle = {
  /** The day or the week, for example "4 May". */
  name: string;
  /** The words under the axis. Give them to a few candles. Without any, the chart takes a few names. */
  label?: string;
  /** The first, the highest, the lowest and the last price. Null when there was no trade. */
  prices: readonly [first: number, highest: number, lowest: number, last: number] | null;
};

export type CandlestickChartProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. */
  finding?: ReactNode;
  /** Your own fields above the chart. */
  controls?: ReactNode;
  /** From the oldest to the newest. */
  candles: readonly Candle[];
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

/** The thin line goes from the lowest to the highest price, and the body from the first to the last. A hollow body rose, a full body fell. */
export function CandlestickChart({ title, note, finding, controls, candles, format = n => n.toLocaleString('en'), missing = 'No value', texts, className = '', ...rest }: CandlestickChartProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), { now, x, plot, input } = useReader(candles.length), end = candles.length - 1;
  const axis = ticks(candles.flatMap(c => c.prices ?? []), false), low = axis[0] ?? 0, high = axis.at(-1) ?? 1, y = (v: number) => (high - v) / (high - low) * 100;
  const names = candles.map(c => c.name), auto = candles.some(c => c.label) ? [] : few(names);
  const say = (c?: Candle) => {
    if (!c?.prices) return c ? `${c.name}: ${missing}` : missing;
    const [first, , , last] = c.prices, by = format(Number(Math.abs(last - first).toPrecision(12))), words = c.prices.map(format) as [string, string, string, string];
    return `${t.candle(c.name, ...words)} ${last > first ? t.up(by) : last < first ? t.down(by) : t.same}`;
  }, words = say(candles[now]);

  return (
    <div {...rest} className={`kui-candlestick ${className}`.trim()}>
      {controls}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      <ul className="key"><li><i className="up" />{t.rose}</li><li><i className="dn" />{t.fell}</li></ul>
      <div className="plot" {...plot} style={{ '--at': `${x(now)}%`, '--side': room(axis.map(format), 2.9), '--n': Math.max(end, 1) } as CSSProperties}>
        <div className="dr" aria-hidden="true">
          {axis.map(v => <i key={v} className="g" style={{ top: `${y(v)}%` }}><b>{format(v)}</b></i>)}
          {candles.map((c, i) => {
            if (!c.prices) return null;
            const [first, , , last] = c.prices, up = last >= first ? 'up' : '', top = y(Math.max(...c.prices)), body = y(Math.max(first, last)), left = `${x(i)}%`;
            return [<i key={`w${i}`} className={`w ${up}`} style={{ left, top: `${top}%`, height: `${y(Math.min(...c.prices)) - top}%` }} />, <i key={`b${i}`} className={`b ${up}`} style={{ left, top: `${body}%`, height: `${Math.max(1, y(Math.min(first, last)) - body)}%` }} />];
          })}
          {candles.map((c, i) => { const label = c.label ?? (auto.includes(i) ? c.name : ''); return label && <span key={i} className={i === end ? 'x z' : i && i < end * 0.7 ? 'x o' : 'x'} style={{ left: `${x(i)}%`, ...shift(label, i, candles.length) }}>{label}</span>; })}
        </div>
        {candles.length > 0 && <i className="cur" />}
        <input type="range" className="at" aria-label={t.read} aria-describedby={id} aria-valuetext={words} {...input} />
      </div>
      <p className="rd">{words}</p>
      {finding && <p className="say" role="status">{finding}</p>}
    </div>
  );
}
