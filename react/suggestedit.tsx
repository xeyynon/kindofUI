// Suggested changes in the text, from kindofui: https://kindofui.suryapratik.dev/patterns/suggestedit
// SPDX-License-Identifier: MIT-0
'use client';
import { Fragment, useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './suggestedit.css';

export type TextChange = {
  id: string | number;
  old: string;
  new: string;
  /** Why, for example "Simpler words". */
  why: string;
  /** It changes a fact, such as a time. It gets a warning, and "Accept all" leaves it out. */
  fact?: boolean;
};

const TEXTS = {
  accept: 'Accept', reject: 'Reject', all: 'Accept all', undo: 'Undo',
  now: (n: number, count: number, c: TextChange) => `Change ${n} of ${count}: ${c.why}. Replace "${c.old}" with "${c.new}".`,
  done: (yes: number, no: number) => `All changes are done: ${yes} accepted, ${no} rejected.`
};

export type SuggestedEditsProps = Omit<ComponentProps<'div'>, 'title' | 'children' | 'onChange'> & {
  title: ReactNode;
  /** The text in pieces. A piece is fixed text or a change. For a new text, give the component a new key. */
  parts: readonly (string | TextChange)[];
  /** Runs after each choice. A change without a choice keeps the old words. */
  onChange?: (text: string, open: number) => void;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** The old words have a line through them, and the new words have a line under them. People choose for each change. */
export function SuggestedEdits({ title, parts, onChange, texts, className = '', ...rest }: SuggestedEditsProps) {
  const t = { ...TEXTS, ...texts };
  const [steps, setSteps] = useState<readonly { ids: readonly TextChange['id'][]; yes: boolean }[]>([]);
  const row = useRef<HTMLDivElement>(null), moved = useRef(false);
  const changes = parts.filter(p => typeof p !== 'string');
  const choices = (list: typeof steps) => new Map(list.flatMap(s => s.ids.map(id => [id, s.yes] as const)));
  const made = choices(steps), open = changes.filter(c => !made.has(c.id)), safe = open.filter(c => !c.fact), now = open[0];
  const yes = [...made.values()].filter(Boolean).length;

  // When the button that somebody pressed is gone, the focus goes to the first one.
  useEffect(() => {
    if (moved.current && document.activeElement === document.body) row.current?.querySelector('button')?.focus({ preventScroll: true });
    moved.current = false;
  }, [steps]);

  const set = (next: typeof steps) => {
    moved.current = true;
    setSteps(next);
    const all = choices(next);
    onChange?.(parts.map(p => typeof p === 'string' ? p : all.get(p.id) ? p.new : p.old).join(''), changes.filter(c => !all.has(c.id)).length);
  };
  const add = (list: readonly TextChange[], ok: boolean) => set([...steps, { ids: list.map(c => c.id), yes: ok }]);

  return (
    <div {...rest} className={`kui-suggestedit ${className}`.trim()}>
      <b>{title}</b>
      <p className="tx">
        {parts.map((p, i) => {
          if (typeof p === 'string') return <Fragment key={i}>{p}</Fragment>;
          if (made.has(p.id)) return <Fragment key={p.id}>{made.get(p.id) ? p.new : p.old}</Fragment>;
          const look = p === now ? 'cur' : undefined;
          return <Fragment key={p.id}><del className={look}>{p.old}</del> <ins className={look}>{p.new}</ins></Fragment>;
        })}
      </p>
      <p className={now?.fact ? 'now err' : 'now'} role="status">{now ? t.now(changes.indexOf(now) + 1, changes.length, now) : t.done(yes, changes.length - yes)}</p>
      {/* The second press of a double click must not answer the next change too. */}
      <div className="row" ref={row}>
        {now && <><button type="button" className="b p" onClick={e => { if (e.detail < 2) add([now], true); }}>{t.accept}</button><button type="button" className="b" onClick={e => { if (e.detail < 2) add([now], false); }}>{t.reject}</button></>}
        {safe.length > 1 && <button type="button" className="b" onClick={() => add(safe, true)}>{t.all}</button>}
        {steps.length > 0 && <button type="button" className="b" onClick={() => set(steps.slice(0, -1))}>{t.undo}</button>}
      </div>
    </div>
  );
}
