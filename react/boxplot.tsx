// Box plot, from kindofui: https://kindofui.suryapratik.dev/patterns/boxplot
// SPDX-License-Identifier: MIT-0
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './boxplot.css';

const TEXTS = {
  /** What a screen reader says about a group. */
  all: (low: string, q1: string, middle: string, q3: string, high: string) => `Lowest ${low}, middle half ${q1} to ${q3}, middle ${middle}, highest ${high}.`,
  range: (from: string, to: string) => `${from} to ${to}`, lost: (count: number, all: number) => `${count} of ${all}`
};

/** Five numbers of a group. The middle half of the values lies between q1 and q3. */
export type Box = { low: number; q1: number; middle: number; q3: number; high: number };

export type BoxPlotProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. Use boxOf to work out the numbers. */
  finding?: ReactNode;
  /** Your own fields above the chart. */
  controls?: ReactNode;
  /** More fields or words below the axis. */
  children?: ReactNode;
  /** The values as you measured them, in any order. A null is not counted, and the row says how many there are. */
  groups: readonly { name: string; values: readonly (number | null)[] }[];
  /** The numbers next to each box. */
  show?: 'middle' | 'half' | 'range';
  /** The name of the group that answers the question. */
  highlight?: string;
  /** Shows each value as a dot, and the list of values. */
  dots?: boolean;
  /** The axis has 0. Turn this off for values that never come near 0. */
  fromZero?: boolean;
  /** Writes a value next to a box, for example n => `${n} min`. */
  format?: (value: number) => string;
  /** Writes a number of the axis and of a range. */
  formatShort?: (value: number) => string;
  /** The words for a value of null, and for a group with no values. */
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

const middleOf = (sorted: readonly number[]) => { const half = sorted.length >> 1, high = sorted[half] ?? 0; return sorted.length % 2 ? high : ((sorted[half - 1] ?? 0) + high) / 2; };

/** The numbers of a box. q1 and q3 are the middles of the lower and the upper half, without the middle value itself. */
export function boxOf(values: readonly (number | null)[]): Box | null {
  const l = values.filter((v): v is number => v !== null).sort((a, b) => a - b), half = l.length >> 1, low = l[0], high = l.at(-1);
  if (low === undefined || high === undefined) return null;
  return { low, q1: half ? middleOf(l.slice(0, half)) : low, middle: middleOf(l), q3: half ? middleOf(l.slice(-half)) : low, high };
}

export function BoxPlot({ title, note, finding, controls, children, groups, show = 'middle', highlight, dots = false, fromZero = true, formatShort = n => n.toLocaleString('en'), format = formatShort, missing = 'No value', texts, className = '', ...rest }: BoxPlotProps) {
  const t = { ...TEXTS, ...texts }, id = useId();
  const rows = groups.map(g => { const values = g.values.filter((v): v is number => v !== null).sort((a, b) => a - b); return { name: g.name, values, lost: g.values.length - values.length, all: g.values.length, box: boxOf(values) }; });
  const axis = ticks(rows.flatMap(r => r.box ? [r.box.low, r.box.high] : []), fromZero), low = axis[0] ?? 0, span = (axis.at(-1) ?? 1) - low, at = (v: number) => `${(v - low) / span * 100}%`, long = axis.some(v => formatShort(v).length > 6), wide = (a: number, b: number) => `${(b - a) / span * 100}%`;
  const say = (b: Box) => show === 'middle' ? format(b.middle) : show === 'half' ? t.range(formatShort(b.q1), formatShort(b.q3)) : t.range(formatShort(b.low), formatShort(b.high));

  return (
    <div {...rest} className={`kui-boxplot ${className}`.trim()}>
      {controls}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      <ul className="rows" aria-labelledby={id}>
        {rows.map(r => (
          <li key={r.name} className={`${r.name === highlight ? 'on' : ''}${dots ? ' all' : ''}`.trim() || undefined}>
            <span>{r.name}</span>
            <span className="t">{r.box && <>
              <span className="vh">{t.all(...([r.box.low, r.box.q1, r.box.middle, r.box.q3, r.box.high].map(formatShort) as [string, string, string, string, string]))}</span>
              <i className="w" style={{ left: at(r.box.low), width: wide(r.box.low, r.box.high) }} /><i className="b" style={{ left: at(r.box.q1), width: wide(r.box.q1, r.box.q3) }} /><i className="m" style={{ left: at(r.box.middle) }} />
              {dots && r.values.map((v, i) => <i key={i} className="v" style={{ left: at(v) }} />)}
            </>}</span>
            <b>{r.box ? say(r.box) : missing}</b>
            {dots && r.values.length > 0 && <small>{r.values.map(formatShort).join(', ')}</small>}
            {r.box && r.lost > 0 && <span className="lost">{missing}: {t.lost(r.lost, r.all)}</span>}
          </li>))}
        <li aria-hidden="true"><span /><span className="ax">{axis.map((v, i) => { const inside = i > 0 && i < axis.length - 1; return !(inside && long) && <span key={v} className={inside ? 'x o' : 'x'} style={{ left: at(v) }}>{formatShort(v)}</span>; })}</span><b /></li>
      </ul>
      {children}
      {finding && <p className="say" role="status">{finding}</p>}
    </div>
  );
}
