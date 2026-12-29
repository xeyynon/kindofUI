// Heat map, from kindofui: https://kindofui.suryapratik.dev/patterns/heatmap
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, CSSProperties, PointerEvent, ReactNode } from 'react';
import './heatmap.css';

const TEXTS = {
  under: (to: string) => `Under ${to}`, between: (from: string, to: string) => `${from} to under ${to}`, more: (from: string) => `${from} or more`,
  /** For whole numbers. The second number is in the step. */
  whole: (from: string, to: string) => `${from} to ${to}`
};

/** The full name, and a short one for the picture. A screen reader gets the full name. */
export type HeatName = { label: string; short?: string };

export type HeatMapProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. */
  finding?: ReactNode;
  /** Your own fields above the chart. */
  controls?: ReactNode;
  columns: readonly HeatName[];
  /** One value for each column. A value that nobody knows is null, never 0. */
  rows: readonly (HeatName & { values: readonly (number | null)[] })[];
  /** Where a darker color starts, from low to high: up to 4 numbers. Leave it out for round numbers. */
  steps?: readonly number[];
  /** Puts a frame around each value above this number, and shows the number. */
  markOver?: number;
  /** Shows every number, because a color does not give an exact value. */
  numbers?: boolean;
  /** Comes after each number that people read, for example "visitors". */
  unit?: string;
  format?: (value: number) => string;
  /** The words for a value of null. */
  missing?: string;
  hint?: ReactNode;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

const SHADES = ['h0', 'h1', 'h2', 'h3', 'h4'];

/** Up to 4 round numbers between the lowest and the highest value. */
function roundSteps(low: number, high: number) {
  if (!(high > low)) return [];
  const size = 10 ** Math.floor(Math.log10((high - low) / 4)), inside = (step: number) => Math.floor(high / step) - Math.floor(low / step);
  const step = size * ([1, 2, 5].find(k => inside(k * size) <= 4) ?? 10), first = Math.floor(low / step) + 1;
  return Array.from({ length: 4 }, (_, i) => Number(((first + i) * step).toPrecision(12))).filter(s => s <= high);
}

/** A real table, so a screen reader reads each value with its row and its column. */
export function HeatMap({ title, note, finding, controls, columns, rows, steps, markOver = Infinity, numbers = false, unit = '', format = n => n.toLocaleString('en'), missing = 'No value', hint = 'Point at a square or tap it to read it.', texts, className = '', ...rest }: HeatMapProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId(), [over, setOver] = useState<readonly [row: number, column: number]>();
  const known = rows.flatMap(r => r.values.filter((v): v is number => v != null)), low = Math.min(...known), from = (steps ?? roundSteps(low, Math.max(...known))).slice(0, 4);
  const shade = (v: number) => SHADES[Math.round(from.filter(s => v >= s).length * 4 / (from.length || 1))];
  // Whole numbers read as "15 to 29". Other numbers read as "1.5 to under 3".
  const whole = [...from, ...known].every(Number.isInteger), between = (a: number, b: number) => whole ? t.whole(format(a), format(b - 1)) : t.between(format(a), format(b));
  const names = from.length ? [!steps || low < 0 ? t.under(format(from[0]!)) : between(0, from[0]!), ...from.map((s, i) => { const next = from[i + 1]; return next === undefined ? t.more(format(s)) : between(s, next); })] : [];

  const row = over && rows[over[0]], column = over && columns[over[1]], value = row && over ? row.values[over[1]] ?? null : null;
  const point = (e: PointerEvent) => { const td = (e.target as Element).closest('td'); setOver(td ? [(td.parentElement as HTMLTableRowElement).rowIndex - 1, td.cellIndex - 1] : undefined); };
  // The width that the table needs, in its text size. A wide table can scroll to the side, so the keyboard can reach it.
  const first = Math.min(8, Math.max(...rows.map(r => (r.short ?? r.label).length), 1) * 0.6 + 0.7), cell = Math.max(1.9, ...known.map(v => format(v).length * 0.6 + 0.3)), needs = first + columns.length * cell, wide = needs > 23;

  return (
    <div {...rest} className={`kui-heatmap ${className}`.trim()}>
      {controls && <div className="ct">{controls}</div>}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      {finding && <p className="fi" role="status">{finding}</p>}
      <div className={wide ? 'scroll' : undefined} {...wide && { tabIndex: 0, role: 'region', 'aria-labelledby': id }}>
        <table aria-labelledby={id} className={numbers ? 'nu' : undefined} style={{ '--name': `${first}em`, minWidth: `${needs}em` } as CSSProperties}>
          <thead><tr><td />{columns.map(c => <th key={c.label} scope="col" aria-label={c.label}>{c.short ?? c.label}</th>)}</tr></thead>
          <tbody onPointerOver={point} onPointerLeave={e => { if (e.pointerType !== 'touch') setOver(undefined); }}>{rows.map(r => (
            <tr key={r.label}>
              <th scope="row" aria-label={r.label}>{r.short ?? r.label}</th>
              {columns.map((c, i) => { const v = r.values[i] ?? null; return v === null
                ? <td key={c.label} className="no"><i aria-hidden="true">–</i><span>{missing}</span></td>
                : <td key={c.label} className={`${shade(v)}${v > markOver ? ' ov' : ''}`}><span>{format(v)}</span></td>; })}
            </tr>))}</tbody>
        </table>
      </div>
      <div className="lg">{names.map((n, i) => <span key={n}><i className={`ky ${SHADES[Math.round(i * 4 / from.length)]}`} />{n}</span>)}{rows.some(r => columns.some((_, i) => r.values[i] == null)) && <span><i className="ky no" />{missing}</span>}</div>
      <p className="rd">{row && column ? `${row.label}, ${column.label}: ${value === null ? missing : `${format(value)} ${unit}`.trim()}` : hint}</p>
    </div>
  );
}
