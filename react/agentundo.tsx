// Activity log with undo, from kindofui: https://kindofui.suryapratik.dev/patterns/agentundo
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './agentundo.css';

export type LogEntry = {
  id: string | number;
  text: string;
  /** For example "9:20". */
  time: ReactNode;
  undone?: boolean;
  /** Nobody can take it back, for example an email that is out. */
  final?: boolean;
  /** A person changed the same thing later. Undo stops, and asks first. */
  conflict?: { text: string; keep: string; undo: string };
};

const TEXTS = { undo: 'Undo', redo: 'Redo', final: 'Cannot undo' };

export type ActivityLogProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  entries: readonly LogEntry[];
  /** Runs for Undo, and also for Redo. The second value says which one. */
  onUndoneChange: (id: LogEntry['id'], undone: boolean) => void;
  /** Runs when somebody keeps the later change of a person. */
  onKeep?: (id: LogEntry['id']) => void;
  /** What happened, for example "Undone. The review is at 2 PM again." */
  message?: string;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Each thing that the assistant did, with its own Undo button. */
export function ActivityLog({ title, entries, onUndoneChange, onKeep, message = '', texts, className = '', ...rest }: ActivityLogProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId();
  const [asked, setAsked] = useState<LogEntry['id']>();
  const keep = useRef<HTMLButtonElement>(null), buttons = useRef(new Map<LogEntry['id'], HTMLButtonElement>()), was = useRef(asked);
  const ask = entries.find(e => e.id === asked && e.conflict && !e.undone)?.conflict;

  // The focus goes to the safe answer, and then back to the line.
  useEffect(() => {
    if (was.current !== asked) (asked === undefined ? buttons.current.get(was.current ?? '') : keep.current)?.focus({ preventScroll: true });
    was.current = asked;
  }, [asked]);

  const press = (e: LogEntry) => { if (e.conflict && !e.undone) setAsked(e.id); else { setAsked(undefined); onUndoneChange(e.id, !e.undone); } };

  return (
    <div {...rest} className={`kui-agentundo ${className}`.trim()}>
      <b>{title}</b>
      <ul>
        {entries.map(e => (
          <li key={e.id} className={e.undone ? 'un' : undefined}>
            <span><span className="tx">{e.text}</span><span className="sm">{e.time}</span></span>
            {e.final ? <em>{t.final}</em> : <button ref={b => { if (b) buttons.current.set(e.id, b); else buttons.current.delete(e.id); }} type="button" className="b" aria-label={`${e.undone ? t.redo : t.undo}: ${e.text}`} onClick={x => { if (x.detail < 2) press(e); }}>{e.undone ? t.redo : t.undo}</button>}
          </li>
        ))}
      </ul>
      {ask && asked !== undefined && (
        <div className="er">
          <p id={`${id}-w`}>{ask.text}</p>
          <div className="row">
            <button ref={keep} type="button" className="b p" aria-describedby={`${id}-w`} onClick={() => { setAsked(undefined); onKeep?.(asked); }}>{ask.keep}</button>
            <button type="button" className="b" onClick={() => { setAsked(undefined); onUndoneChange(asked, true); }}>{ask.undo}</button>
          </div>
        </div>
      )}
      <p className="st" role="status">{ask ? '' : message}</p>
    </div>
  );
}
