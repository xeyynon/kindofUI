// Slope chart, from kindofui: https://kindofui.suryapratik.dev/patterns/slopechart
// SPDX-License-Identifier: MIT-0
import { useId } from 'react';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './slopechart.css';

const TEXTS = { /** Between the two values, for a screen reader and in the list for narrow places. */ then: 'then' };

/** A value that nobody knows is null, never 0. */
export type SlopeRow = { name: string; before: number | null; after: number | null };

export type SlopeChartProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. */
  finding?: ReactNode;
  /** Your own fields above the chart. */
  controls?: ReactNode;
  /** The words above the two sides. */
  columns: readonly [before: string, after: string];
  /** Each name one time. */
  rows: readonly SlopeRow[];
  /** Tells which rows have a color. It gets the change and the name. Without it, all rows have one. */
  mark?: (change: number, name: string) => boolean;
  format?: (value: number) => string;
  /** The words for a value of null. */
  missing?: string;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

const HEIGHT = 12.5, LINE = 1.225;
/** Moves the labels apart that are too close, as little as possible. The places go from 0 to 100. */
function apart(places: readonly number[], gap: number) {
  const order = places.map((_, i) => i).sort((a, b) => places[a]! - places[b]! || a - b), groups: { sum: number; count: number }[] = [], free = 100 - places.length * gap;
  order.forEach((row, k) => {
    let group = { sum: places[row]! - (k + 0.5) * gap, count: 1 };
    for (let g = groups.at(-1); g && g.sum / g.count > group.sum / group.count; g = groups.at(-1)) { group = { sum: g.sum + group.sum, count: g.count + group.count }; groups.pop(); }
    groups.push(group);
  });
  const moved = groups.flatMap(g => Array<number>(g.count).fill(Math.max(0, Math.min(free, g.sum / g.count)))), result: number[] = [];
  order.forEach((row, k) => { result[row] = (moved[k] ?? 0) + (k + 0.5) * gap; });
  return result;
}

/** Each line goes from the value before to the value after. A thin line shows which end a label belongs to. */
export function SlopeChart({ title, note, finding, controls, columns, rows, mark = () => true, format = n => n.toLocaleString('en').replace('-', '−'), missing = 'No value', texts, className = '', ...rest }: SlopeChartProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), lost = rows.filter(r => r.before === null || r.after === null);
  const full = rows.flatMap(({ name, before, after }) => { if (before === null || after === null) return []; const change = Number((after - before).toPrecision(12)); return [{ name, before, after, on: mark(change, name) ? 'on' : '', left: format(before), right: `${format(after)} (${change < 0 ? '−' : change > 0 ? '+' : ''}${format(Math.abs(change))})` }]; });
  const all = full.flatMap(r => [r.before, r.after]), most = Math.max(...all), least = Math.min(...all), edge = (most - least) / 18 || 1, y = (v: number) => (most + edge - v) / (most - least + 2 * edge) * 100;
  const height = Math.max(HEIGHT, LINE * full.length), gap = LINE / height * 100, before = apart(full.map(r => y(r.before)), gap), after = apart(full.map(r => y(r.after)), gap), length = (l: string[]) => Math.max(0, ...l.map(w => w.length));
  const left = length(full.map(r => r.left)), right = length(full.map(r => r.right)), name = Math.max(4.4, 0.6 * length(full.map(r => r.name))), last = [...full.keys()].sort((a, b) => full[a]!.on.length - full[b]!.on.length);

  return (
    <div {...rest} className={`kui-slopechart ${className}`.trim()}>
      {controls}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      <div className={left + right > 16 ? 'long' : undefined} style={{ '--name': `${name}em`, '--left': `${1.28 + 0.56 * left}em`, '--right': `${1.12 + 0.56 * right}em`, '--high': `${height}em` } as CSSProperties}>
        <div className="hd" aria-hidden="true"><span>{columns[0]}</span><span>{columns[1]}</span></div>
        <div className="sp">
          <div className="dr" aria-hidden="true">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">{last.map(i => { const r = full[i]!; return <path key={i} className={r.on} d={`M0 ${y(r.before)}L100 ${y(r.after)}`} />; })}</svg>
            <svg className="le" viewBox="0 0 100 100" preserveAspectRatio="none">{full.map((r, i) => <path key={i} className="ld" d={`M100 ${y(r.before)}L0 ${before[i]}`} />)}</svg>
            <svg className="ri" viewBox="0 0 100 100" preserveAspectRatio="none">{full.map((r, i) => <path key={i} className="ld" d={`M0 ${y(r.after)}L100 ${after[i]}`} />)}</svg>
            {last.flatMap(i => { const r = full[i]!; return [<i key={`l${i}`} className={`d ${r.on}`} style={{ left: 0, top: `${y(r.before)}%` }} />, <i key={`r${i}`} className={`d ${r.on}`} style={{ left: '100%', top: `${y(r.after)}%` }} />]; })}
          </div>
          <ul aria-labelledby={id}>
            {full.map((r, i) => <li key={r.name} className={r.on}><span className="l" style={{ top: `${before[i]}%` }}><b className="nm" title={r.name}>{r.name}</b> {r.left}</span> <span className="r" style={{ top: `${after[i]}%` }}><i className="vh">{t.then} </i>{r.right}</span></li>)}
          </ul>
        </div>
      </div>
      {(lost.length > 0 || !rows.length) && <p className="sub">{lost.map(r => `${r.name}: ${r.before === null ? missing : format(r.before)} ${t.then} ${r.after === null ? missing : format(r.after)}`).join('; ') || missing}</p>}
      {finding && <p className="say" role="status">{finding}</p>}
    </div>
  );
}
