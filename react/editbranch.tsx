// Edit an earlier message, from kindofui: https://kindofui.suryapratik.dev/patterns/editbranch
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './editbranch.css';

export type MessageVersion = {
  text: string;
  /** Everything that came after this version of the message. */
  replies?: ReactNode;
  /** Says that no answer came. */
  error?: string;
};

const TEXTS = {
  edit: 'Edit', field: 'Edit your message', send: 'Send', cancel: 'Cancel', previous: 'Previous version', next: 'Next version', retry: 'Try again', first: 'Go to version 1', same: 'Nothing changed.',
  count: (n: number, all: number) => `${n} of ${all}`, version: (n: number, all: number) => `Version ${n} of ${all}`
};

export type EditableMessageProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The first message, then each edit. Every version keeps its own replies. */
  versions: readonly MessageVersion[];
  /** Runs with the new text. Add it to "versions", then ask for an answer. */
  onEdit: (text: string) => void;
  /** Runs for a version that has an error. The first version is 0. */
  onRetry?: (version: number) => void;
  /** The version that shows. The first one is 0. Leave it out, and the component keeps it itself. */
  version?: number;
  defaultVersion?: number;
  onVersionChange?: (version: number) => void;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** A message that people can change after they sent it. The old question and its replies stay. */
export function EditableMessage({ versions, onEdit, onRetry, version, defaultVersion = 0, onVersionChange, texts, className = '', ...rest }: EditableMessageProps) {
  const t = { ...TEXTS, ...texts };
  const all = versions.length;
  const [own, setOwn] = useState(defaultVersion);
  const [draft, setDraft] = useState<string>();
  const [said, setSaid] = useState('');
  const at = Math.max(0, Math.min(all - 1, version ?? own)), now = versions[at];
  const edit = useRef<HTMLButtonElement>(null), field = useRef<HTMLTextAreaElement>(null), previous = useRef<HTMLButtonElement>(null), next = useRef<HTMLButtonElement>(null);
  const editing = draft !== undefined;
  const was = useRef(editing);

  // The focus goes into the field, and back to Edit.
  useEffect(() => {
    if (was.current !== editing) (editing ? field : edit).current?.focus({ preventScroll: true });
    was.current = editing;
  }, [editing]);

  const turned = useRef(false);
  // An arrow at the end is off, so the focus goes to the other one.
  useEffect(() => {
    if (turned.current) (at === 0 ? next : at === all - 1 ? previous : undefined)?.current?.focus({ preventScroll: true });
    turned.current = false;
  }, [at, all]);

  const show = (n: number) => { if (version === undefined) setOwn(n); onVersionChange?.(n); };
  const go = (step: number) => {
    const n = at + step;
    if (n < 0 || n >= all) return;
    show(n);
    setSaid(t.version(n + 1, all));
    turned.current = true;
  };
  const shut = () => { setDraft(undefined); setSaid(t.same); };
  const send = () => {
    const text = draft?.trim();
    if (!text || text === now?.text) return shut();
    setDraft(undefined);
    onEdit(text);
    show(all);
    setSaid(t.version(all + 1, all + 1));
  };
  const arrow = (d: string) => <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

  return (
    <div {...rest} className={`kui-editbranch ${className}`.trim()}>
      <div className="u">
        {editing ? (
          <form onSubmit={e => { e.preventDefault(); send(); }}>
            <textarea ref={field} aria-label={t.field} value={draft} onChange={e => setDraft(e.target.value)}
              onKeyDown={e => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(); }
                else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
              }} />
            <div className="row"><button type="button" className="b" onClick={shut}>{t.cancel}</button><button className="b p">{t.send}</button></div>
          </form>
        ) : (
          <>
            <p className="q">{now?.text}</p>
            <div className="tl">
              <button ref={edit} type="button" className="b ed" onClick={() => { setDraft(now?.text ?? ''); setSaid(''); }}>{t.edit}</button>
              {all > 1 && (
                <span className="vs">
                  <button ref={previous} type="button" aria-label={t.previous} disabled={at === 0} onClick={() => go(-1)}>{arrow('M10 3 5 8l5 5')}</button>
                  <span>{t.count(at + 1, all)}</span>
                  <button ref={next} type="button" aria-label={t.next} disabled={at === all - 1} onClick={() => go(1)}>{arrow('m6 3 5 5-5 5')}</button>
                </span>
              )}
            </div>
          </>
        )}
      </div>
      <div className="lg">{now?.replies}</div>
      <p className={now?.error ? 'st err' : 'st'} role="status">{now?.error ?? said}</p>
      {now?.error && (
        <div className="row">
          {onRetry && <button type="button" className="b p" onClick={() => { onRetry(at); edit.current?.focus({ preventScroll: true }); }}>{t.retry}</button>}
          {at > 0 && <button type="button" className="b" onClick={() => { show(0); setSaid(t.version(1, all)); edit.current?.focus({ preventScroll: true }); }}>{t.first}</button>}
        </div>
      )}
    </div>
  );
}
