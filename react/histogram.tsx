// Histogram, from kindofui: https://kindofui.suryapratik.dev/patterns/histogram
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, CSSProperties, FocusEvent, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import './histogram.css';

const TEXTS = { bin: (from: string, to: string) => `${from} to under ${to}`, count: (count: string, all: string, things: string) => `${count} of ${all} ${things}` };

/** A bin counts the values from "from" to just under "to". */
export type Bin = { from: number; to: number; count: number };

export type HistogramProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. It can depend on the bins. */
  finding?: ReactNode | ((bins: Bin[]) => ReactNode);
  /** Your own fields above the chart, for example for the bin width. */
  controls?: ReactNode;
  /** The values as you measured them. The component counts them. A null is not counted, and a line under the chart says how many there are. */
  values: readonly (number | null)[];
  /** How wide each bin is. Leave it out for a round width with about ten bins. There are never more than about 100 bins. */
  binWidth?: number;
  /** The ends of the axis. The axis gets longer when a value lies outside, so no value is lost. */
  from?: number;
  to?: number;
  /** The unit of the values, for example "minutes". */
  unit?: string;
  /** What you counted, for example "orders". */
  things?: string;
  format?: (value: number) => string;
  /** Writes how many there are. */
  formatCount?: (count: number) => string;
  /** The words for a value of null. */
  missing?: string;
  hint?: ReactNode;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** A round step that cuts "span" into at most "parts" pieces. */
function roundStep(span: number, parts: number) {
  const size = 10 ** Math.floor(Math.log10(span / parts));
  return size * ([1, 2, 5].find(k => k * size * parts >= span) ?? 10);
}
const clean = (n: number) => Number(n.toPrecision(12));

function countBins(values: readonly number[], binWidth?: number, from = Infinity, to = -Infinity): Bin[] {
  if (!values.length) return [];
  const low = values.reduce((a, v) => Math.min(a, v), from), most = values.reduce((a, v) => Math.max(a, v), -Infinity), high = Math.max(most, to), span = high - low || 1;
  const width = Math.max(binWidth ?? roundStep(span, 10), span / 100), start = low === from ? from : Math.floor(low / width + 1e-9) * width;
  const place = (v: number) => Math.floor((v - start) / width + 1e-9), last = Math.max(place(most), Math.ceil((high - start) / width - 1e-9) - 1);
  const bins = Array.from({ length: last + 1 }, (_, i) => ({ from: clean(start + i * width), to: clean(start + (i + 1) * width), count: 0 }));
  values.forEach(v => { const bin = bins[place(v)]; if (bin) bin.count++; });
  return bins;
}

/** The width of the box, in units of a twelfth of its text size. The server does not know it, so it starts with a guess. */
function useWidth() {
  const ref = useRef<HTMLDivElement>(null), [width, setWidth] = useState(340);
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const watch = new ResizeObserver(() => { if (box.clientWidth) setWidth(Math.round(box.clientWidth * 12 / parseFloat(getComputedStyle(box).fontSize))); });
    watch.observe(box);
    return () => watch.disconnect();
  }, []);
  return [ref, width] as const;
}

/** One Tab stop for all marks. The arrow keys, Home and End go from mark to mark. Escape hides the words of a mark. */
function useMarks(words: readonly string[], row = 1) {
  const [stop, setStop] = useState(0), [on, setOn] = useState(-1), tab = Math.min(stop, words.length - 1);
  const find = (e: Element | null) => Number(e?.closest('[data-mark]')?.getAttribute('data-mark') ?? -1);
  const held = (box: Element) => find(box.querySelector('[data-mark]:focus'));
  const box = {
    onPointerOver: (e: PointerEvent<HTMLDivElement>) => { const i = find(e.target as Element); setOn(i < 0 ? held(e.currentTarget) : i); },
    onPointerLeave: (e: PointerEvent<HTMLDivElement>) => setOn(held(e.currentTarget)),
    onFocus: (e: FocusEvent<HTMLDivElement>) => { const i = find(e.target); if (i >= 0) { setStop(i); setOn(i); } },
    onBlur: () => setOn(-1),
    onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Escape') setOn(-1);
      const keys: Record<string, number> = { ArrowRight: tab + 1, ArrowLeft: tab - 1, ArrowDown: tab + row, ArrowUp: tab - row, Home: 0, End: words.length - 1 }, to = keys[e.key];
      if (to === undefined || e.ctrlKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      e.currentTarget.querySelector<HTMLElement>(`[data-mark="${to}"]`)?.focus();
    }
  };
  return { on, box, mark: (i: number) => ({ 'data-mark': i, role: 'img', 'aria-label': words[i], tabIndex: i === tab ? 0 : -1 }) };
}

export function Histogram({ title, note, finding, controls, values, binWidth, from, to, unit = '', things = 'values', format = n => n.toLocaleString('en'), formatCount: times = n => n.toLocaleString('en'), missing = 'No value', hint = 'Point at a bar or tap it to read it. With the keyboard, use the arrow keys.', texts, className = '', ...rest }: HistogramProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId(), [ref, width] = useWidth();
  const known = values.filter((v): v is number => v !== null), bins = countBins(known, binWidth, from, to), most = bins.reduce((a, b) => Math.max(a, b.count), 0);
  const { on, box, mark } = useMarks(bins.map(b => `${t.bin(format(b.from), format(b.to))} ${unit}`.trim() + `: ${t.count(times(b.count), times(known.length), things)}`));

  const step = most ? Math.max(1, roundStep(most, 4)) : 1, axis = Array.from({ length: Math.ceil(most / step) + 1 }, (_, i) => i * step), top = axis.at(-1) || 1;
  const low = bins[0]?.from ?? 0, span = (bins.at(-1)?.to ?? 1) - low, at = (v: number) => (v - low) / span * 100;
  const left = Math.max(2.8, times(top).length * 0.62 + 0.8), plot = width - left * 12, long = Math.max(format(low).length, format(low + roundStep(span, 6)).length) * 6.6;
  const gap = roundStep(span, Math.max(1, Math.min(6, Math.floor(plot / (long + 10))))), first = Math.ceil(low / gap - 1e-9);
  const labels = Array.from({ length: Math.floor((low + span) / gap + 1e-9) - first + 1 }, (_, i) => clean((first + i) * gap)).filter(v => at(v) / 100 * plot + long / 2 < plot + 9);

  return (
    <div {...rest} className={`kui-histogram ${className}`.trim()}>
      {controls && <div className="ct">{controls}</div>}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      {finding && <p className="fi" role="status">{typeof finding === 'function' ? finding(bins) : finding}</p>}
      <div ref={ref} className="pl" role="group" aria-labelledby={id} {...box}>
        {!bins.length ? <p className="no">{missing}</p> : <div className="up" style={{ '--left': `${left}em` } as CSSProperties}>
          <div className="gr" aria-hidden="true">{axis.map(v => <i key={v} style={{ bottom: `${v / top * 100}%` }}><b>{times(v)}</b></i>)}</div>
          <div className="bn">{bins.map((b, i) => (
            <span key={b.from} {...mark(i)} className={on === i ? 'mk on' : 'mk'} style={{ left: `${at(b.from)}%`, width: `${100 / bins.length}%` }}>
              <i className={b.count === most ? 'c1' : 'c0'} style={{ height: `${b.count / top * 100}%` }} />
            </span>))}</div>
          <div className="xs" aria-hidden="true">{labels.map(v => <b key={v} style={{ left: `${at(v)}%` }}>{format(v)}</b>)}</div>
        </div>}
      </div>
      {known.length > 0 && known.length < values.length && <p className="no">{missing}: {t.count(times(values.length - known.length), times(values.length), things)}</p>}
      <p className="rd">{mark(on)['aria-label'] ?? hint}</p>
    </div>
  );
}
