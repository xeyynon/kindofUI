// What the assistant remembers, from kindofui: https://kindofui.suryapratik.dev/patterns/aimemory
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './aimemory.css';

export type MemoryFact = { id: string | number; text: string; /** Where the fact comes from, for example a chat and a day. */ from: ReactNode };

const TEXTS = {
  use: 'Use this list in new answers', on: 'On. New answers use this list.', off: 'Off. New answers do not use this list. Nothing was deleted.',
  edit: 'Edit', remove: 'Delete', undo: 'Undo', save: 'Save', cancel: 'Cancel', field: 'Correct this fact',
  removed: 'Deleted. New answers do not use it.', back: 'The fact is back.', saved: 'Saved. New answers use the new fact.', same: 'Nothing changed.'
};

export type MemoryListProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  facts: readonly MemoryFact[];
  onEdit: (id: MemoryFact['id'], text: string) => void;
  onDelete: (id: MemoryFact['id']) => void;
  /** Undo after a delete: put the fact back at this place. */
  onRestore: (fact: MemoryFact, index: number) => void;
  /** The switch for the whole list. It deletes nothing. */
  used: boolean;
  onUsedChange: (used: boolean) => void;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Each fact that the assistant keeps about a person, and where it comes from. */
export function MemoryList({ title, facts, onEdit, onDelete, onRestore, used, onUsedChange, texts, className = '', ...rest }: MemoryListProps) {
  const t = { ...TEXTS, ...texts };
  const [draft, setDraft] = useState<{ id: MemoryFact['id']; text: string }>();
  const [gone, setGone] = useState<{ fact: MemoryFact; index: number }>();
  const [said, setSaid] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const next = useRef('');

  // After each change the focus goes to the part that comes next.
  useEffect(() => {
    if (!next.current) return;
    const target = box.current?.querySelector<HTMLElement>(`[data-at="${CSS.escape(next.current)}"]`);
    next.current = '';
    target?.focus({ preventScroll: true });
  });

  const shut = (id: MemoryFact['id'], message: string) => { next.current = `edit-${id}`; setDraft(undefined); setSaid(message); };
  const save = (f: MemoryFact) => {
    const text = draft?.text.trim();
    if (!text || text === f.text) return shut(f.id, t.same);
    onEdit(f.id, text);
    shut(f.id, t.saved);
  };

  return (
    <div {...rest} ref={box} className={`kui-aimemory ${className}`.trim()}>
      <div className="hd"><b>{title}</b>{gone && <button type="button" className="b" data-at="undo" onClick={() => { onRestore(gone.fact, gone.index); next.current = `delete-${gone.fact.id}`; setGone(undefined); setSaid(t.back); }}>{t.undo}</button>}</div>
      <label className="use"><input type="checkbox" checked={used} onChange={e => { onUsedChange(e.target.checked); setSaid(e.target.checked ? t.on : t.off); }} /> {t.use}</label>
      <ul>
        {facts.map((f, i) => (
          <li key={f.id}>
            {draft?.id === f.id ? (
              <form onSubmit={e => { e.preventDefault(); save(f); }}>
                <input data-at="field" aria-label={t.field} autoComplete="off" value={draft.text} onChange={e => setDraft({ id: f.id, text: e.target.value })} onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(f.id, t.same); } }} />
                <button className="b p">{t.save}</button><button type="button" className="b" onClick={() => shut(f.id, t.same)}>{t.cancel}</button>
              </form>
            ) : (
              <>
                <span>{f.text}<span className="sm">{f.from}</span></span>
                <button type="button" className="b" data-at={`edit-${f.id}`} aria-label={`${t.edit}: ${f.text}`} onClick={() => { next.current = 'field'; setSaid(''); setDraft({ id: f.id, text: f.text }); }}>{t.edit}</button>
                <button type="button" className="b" data-at={`delete-${f.id}`} aria-label={`${t.remove}: ${f.text}`} onClick={e => { if (e.detail > 1) return; next.current = 'undo'; onDelete(f.id); setGone({ fact: f, index: i }); setSaid(t.removed); }}>{t.remove}</button>
              </>
            )}
          </li>
        ))}
      </ul>
      <p className="st" role="status">{said}</p>
    </div>
  );
}
