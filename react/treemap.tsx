// Treemap, from kindofui: https://kindofui.suryapratik.dev/patterns/treemap
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './treemap.css';

const TEXTS = { back: 'Back', small: (names: string) => `Too small for a name: ${names}.`, total: (name: string, size: string) => `${name}: ${size}` };

/** A part has a size of its own, or parts inside. A size that nobody knows is null, never 0. */
export type TreePart = { name: string; value: number | null; parts?: undefined } | { name: string; parts: readonly TreePart[]; value?: undefined };

export type TreemapProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  /** The total stands after it. */
  title: string;
  /** Small text under the title, for example the source. */
  note?: ReactNode;
  /** One sentence for the parts on the screen. It gets the largest part, its size and the total. */
  finding?: (name: string, size: number, total: number) => ReactNode;
  parts: readonly TreePart[];
  /** Writes a size, for example n => `${n} GB`. */
  format?: (size: number) => string;
  /** The words for a value of null. */
  missing?: string;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

const sizeOf = (p: TreePart): number => p.parts ? p.parts.reduce((a, x) => a + sizeOf(x), 0) : Math.max(p.value ?? 0, 0);
const isLost = (p: TreePart): boolean => p.parts ? p.parts.length > 0 && p.parts.every(isLost) : p.value === null;

/** Fills a rectangle row by row, and keeps each box as close to a square as it can. The sizes go from large to small. */
function place(sizes: readonly number[], width: number, height: number) {
  const boxes: { x: number; y: number; w: number; h: number }[] = [], scale = width * height / sizes.reduce((a, b) => a + b, 0), areas = sizes.map(s => s * scale);
  let x = 0, y = 0, w = width, h = height, i = 0;
  while (i < areas.length) {
    const side = Math.min(w, h), worst = (row: number[]) => { const depth = row.reduce((a, b) => a + b, 0) / side; return Math.max(...row.map(a => Math.max(depth * depth / a, a / (depth * depth)))); };
    let row = areas.slice(i, i + 1);
    while (i + row.length < areas.length && worst(areas.slice(i, i + row.length + 1)) <= worst(row)) row = areas.slice(i, i + row.length + 1);
    const depth = row.reduce((a, b) => a + b, 0) / side, across = w >= h;
    let at = 0;
    for (const area of row) { const long = area / depth; boxes.push(across ? { x, y: y + at, w: depth, h: long } : { x: x + at, y, w: long, h: depth }); at += long; }
    if (across) { x += depth; w -= depth; } else { y += depth; h -= depth; }
    i += row.length;
  }
  return boxes;
}

const HEIGHT = 162.5, LINE = 16.25;
/** About how wide a text is. Chinese and Japanese signs are twice as wide. */
const wide = (text: string) => [...text].reduce((a, c) => a + (c > '\u2e7f' ? 13 : 6.9), 0);
/** Tells if the name and the size fit in a box. Words go to the next line. A box with parts inside also has an arrow. */
function fits(name: string, size: string, arrow: boolean, w: number, h: number) {
  const room = w - 14; let lines = 1, used = 0;
  for (const word of name.split(' ')) { const n = wide(word); if (n > room) return false; if (used && used + 4 + n > room) { lines++; used = n; } else used += (used ? 4 : 0) + n; }
  return wide(size) + (arrow ? 12 : 0) <= room && (lines + 1) * LINE + 14 <= h;
}

/** A larger box is a larger part. A box with an arrow opens and shows the parts inside. */
export function Treemap({ title, note, finding, parts, format = n => n.toLocaleString('en'), missing = 'No value', texts, className = '', ...rest }: TreemapProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), map = useRef<HTMLUListElement>(null), back = useRef<HTMLButtonElement>(null), focus = useRef<string>(undefined);
  const [width, setWidth] = useState(340), [open, setOpen] = useState<readonly string[]>([]);
  useEffect(() => {
    const box = map.current;
    if (!box) return;
    const watch = new ResizeObserver(() => { if (box.clientWidth) setWidth(Math.round(box.clientWidth / box.clientHeight * HEIGHT)); });
    watch.observe(box);
    return () => watch.disconnect();
  }, []);
  // The box that had the focus is gone, so the focus goes to Back, and later to the box again.
  useEffect(() => {
    if (focus.current === undefined) return;
    if (focus.current) [...map.current?.querySelectorAll('button') ?? []].find(b => b.dataset.name === focus.current)?.focus(); else back.current?.focus();
    focus.current = undefined;
  }, [open]);

  const path: string[] = [];
  let now = parts;
  for (const name of open) { const next = now.find(p => p.name === name); if (!next?.parts) break; now = next.parts; path.push(name); }
  const lost = now.filter(p => isLost(p) || sizeOf(p) === 0), shown = now.filter(p => !lost.includes(p)).map(p => ({ part: p, size: sizeOf(p) })).sort((a, b) => b.size - a.size), total = shown.reduce((a, s) => a + s.size, 0), first = shown[0];
  const boxes = place(shown.map(s => s.size), width, HEIGHT).map((b, i) => ({ ...b, ...shown[i]!, named: fits(shown[i]!.part.name, format(shown[i]!.size), !!shown[i]!.part.parts, b.w, b.h) })), small = boxes.filter(b => !b.named);

  return (
    <div {...rest} className={`kui-treemap ${className}`.trim()}>
      <div className="hd">
        {path.length > 0 && <button ref={back} type="button" className="bk" onClick={() => { focus.current = path.at(-1); setOpen(path.slice(0, -1)); }}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>{t.back}</button>}
        <div><p className="cp" id={id}>{t.total(path.at(-1) ?? title, format(total))}</p>{note && <p className="sub">{note}</p>}</div>
      </div>
      <ul ref={map} className="tm" aria-labelledby={id}>
        {boxes.map(b => {
          const name = b.part.name, look = { className: b.named ? 'bo' : 'bo no', title: b.named ? undefined : t.total(name, format(b.size)), style: { background: `color-mix(in srgb, var(--c1) ${Math.round(12 + 50 * b.size / total)}%, transparent)` } };
          return (
            <li key={name} style={{ left: `${b.x / width * 100}%`, top: `${b.y / HEIGHT * 100}%`, width: `${b.w / width * 100}%`, height: `${b.h / HEIGHT * 100}%` }}>
              {b.part.parts
                ? <button type="button" {...look} data-name={name} onClick={() => { focus.current = ''; setOpen([...path, name]); }}><span>{name}</span> <b>{format(b.size)}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg></b></button>
                : <div {...look}><span>{name}</span> <b>{format(b.size)}</b></div>}
            </li>);
        })}
      </ul>
      {small.length > 0 && <p className="sub sm">{t.small(small.map(b => `${b.part.name} ${format(b.size)}`).join(', '))}</p>}
      {(lost.length > 0 || !now.length) && <p className="sub">{lost.map(p => `${p.name}: ${isLost(p) ? missing : format(0)}`).join(', ') || missing}</p>}
      {finding && first && <p className="say" role="status">{finding(first.part.name, first.size, total)}</p>}
    </div>
  );
}
