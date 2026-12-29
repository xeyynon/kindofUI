// Attachments and context, from kindofui: https://kindofui.suryapratik.dev/patterns/aicontext
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './aicontext.css';

export type ContextItem = {
  id: string | number;
  name: string;
  /** For example "4 pages". */
  detail: ReactNode;
  /** How much of the space it takes, in percent. */
  size: number;
  on: boolean;
  /** The model cannot read it. Say why, for example "No text found". */
  error?: ReactNode;
  /** What people can do about the error, for example "Read it as a picture". */
  fix?: { label: string; onClick: () => void };
};

const TEXTS = {
  add: 'Add a file', space: 'Space used', remove: (name: string) => `Remove ${name}`, removed: (name: string) => `${name} removed.`,
  part: (percent: number) => `${percent}% of the space`,
  uses: (n: number) => n ? `The answer uses ${n} ${n === 1 ? 'source' : 'sources'}.` : 'The answer uses no sources.',
  without: (names: string) => `The answer does not use ${names}.`
};

export type ContextListProps = Omit<ComponentProps<'div'>, 'title' | 'children' | 'onToggle'> & {
  title: ReactNode;
  /** Every file and message that the model can use. */
  items: readonly ContextItem[];
  onToggle: (id: ContextItem['id'], on: boolean) => void;
  onRemove: (id: ContextItem['id']) => void;
  onAdd: () => void;
  /** The list is full. */
  full?: boolean;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Shows what an answer is made from, and how much space it takes. */
export function ContextList({ title, items, onToggle, onRemove, onAdd, full = false, texts, className = '', ...rest }: ContextListProps) {
  const t = { ...TEXTS, ...texts };
  const heading = useRef<HTMLElement>(null);
  const [gone, setGone] = useState('');
  const used = items.filter(i => i.on && !i.error), broken = items.filter(i => i.error);
  const sum = used.reduce((n, i) => n + i.size, 0);

  const remove = (i: ContextItem) => { onRemove(i.id); setGone(t.removed(i.name) + ' '); heading.current?.focus({ preventScroll: true }); };

  return (
    <div {...rest} className={`kui-aicontext ${className}`.trim()}>
      <div className="hd"><b ref={heading} tabIndex={-1}>{title}</b><button type="button" className="b" disabled={full} onClick={() => { setGone(''); onAdd(); }}>{t.add}</button></div>
      <ul>
        {items.map(i => (
          <li key={i.id}>
            <label>
              <input type="checkbox" checked={i.on && !i.error} disabled={!!i.error} onChange={e => { setGone(''); onToggle(i.id, e.target.checked); }} />
              <b>{i.name}</b><span className={i.error ? 'err' : undefined}>{i.error ?? i.detail}</span>
            </label>
            <button type="button" className="x" aria-label={t.remove(i.name)} onClick={e => { if (e.detail < 2) remove(i); }}>
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" /></svg>
            </button>
          </li>
        ))}
      </ul>
      <div className="sp"><progress max={100} value={Math.min(100, sum)} aria-label={t.space} /><span>{t.part(sum)}</span></div>
      <p className={broken.length ? 'st err' : 'st'} role="status">{gone}{broken.length ? t.without(broken.map(i => i.name).join(', ')) : t.uses(used.length)}</p>
      {broken.some(i => i.fix) && <div className="row">{broken.map(i => i.fix && <button key={i.id} type="button" className="b p" onClick={() => { setGone(''); i.fix?.onClick(); heading.current?.focus({ preventScroll: true }); }}>{i.fix.label}</button>)}</div>}
    </div>
  );
}
