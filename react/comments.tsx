// Comments thread, from kindofui: https://kindofui.suryapratik.dev/patterns/comments
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useRef, useState } from 'react';
import type { ComponentProps, FormEvent, ReactNode } from 'react';
import './comments.css';

const TEXTS = {
  reply: 'Reply', replyTo: (name: string) => `Reply to ${name}`, answer: (name: string) => `Your answer to ${name}`, send: 'Send', cancel: 'Cancel',
  empty: 'Write something first.', sent: 'Your answer is under the comment.', failed: 'We could not send your answer. Your words are still here.'
};

export type Comment = {
  id: string;
  author: string;
  /** Stands after the name, for example "city council". */
  role?: string;
  /** In the circle. Leave it out, and the first letters of the name stand there. */
  initials?: string;
  /** For example "2 hours ago". */
  time: ReactNode;
  text: ReactNode;
  replies?: readonly Omit<Comment, 'replies'>[];
};

export type CommentsProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The name of the list for a screen reader. */
  label: string;
  comments: readonly Comment[];
  /** Add the answer to your list here. Give back a promise, and the words stay in the field until it is done, or when it fails. */
  onReply: (id: string, text: string) => unknown;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

const letters = (name: string) => { const w = name.trim().split(/\s+/); return [w[0], w.length > 1 ? w.at(-1) : ''].map(x => [...x ?? ''][0] ?? '').join('').toUpperCase(); };

function Words({ of: c, children }: { of: Omit<Comment, 'replies'>; children?: ReactNode }) {
  return <li><i aria-hidden="true">{c.initials ?? letters(c.author)}</i><div><b>{c.author}{c.role && `, ${c.role}`}</b> <time>{c.time}</time><p>{c.text}</p>{children}</div></li>;
}

/** One field to answer at a time, right below the comment. Words that people did not send stay when the field closes. Escape closes it. */
export function Comments({ label, comments, onReply, texts, className = '', ...rest }: CommentsProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), root = useRef<HTMLDivElement>(null), busy = useRef(false);
  const [open, setOpen] = useState<string>(), [drafts, setDrafts] = useState<Record<string, string>>({}), [said, setSaid] = useState(''), [empty, setEmpty] = useState(false);
  const say = (words: string, wrong = false) => { setSaid(words); setEmpty(wrong); };
  const shut = (c: Comment) => { setOpen(undefined); setEmpty(false); [...root.current?.querySelectorAll<HTMLElement>('.re') ?? []].find(b => b.dataset.id === c.id)?.focus(); };

  const send = async (e: FormEvent, c: Comment) => {
    e.preventDefault();
    const text = (drafts[c.id] ?? '').trim();
    if (!text) { say(t.empty, true); root.current?.querySelector('textarea')?.focus(); return; }
    if (busy.current) return;
    busy.current = true;
    try { await onReply(c.id, text); setDrafts(d => ({ ...d, [c.id]: '' })); shut(c); say(t.sent); }
    catch { say(t.failed); }
    finally { busy.current = false; }
  };

  return (
    <div {...rest} ref={root} className={`kui-comments ${className}`.trim()}>
      <ul aria-label={label}>{comments.map(c => <Words key={c.id} of={c}>
        <button type="button" className="re" data-id={c.id} aria-expanded={open === c.id} aria-label={t.replyTo(c.author)} onClick={() => { setOpen(open === c.id ? undefined : c.id); say(''); }}>{t.reply}</button>
        {open === c.id && <form className="fm" noValidate onSubmit={e => void send(e, c)} onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(c); } }}>
          <label><span>{t.answer(c.author)}</span><textarea autoFocus aria-invalid={empty || undefined} aria-describedby={empty ? id : undefined} value={drafts[c.id] ?? ''} onChange={e => { setDrafts({ ...drafts, [c.id]: e.target.value }); setEmpty(false); }} /></label>
          <div><button className="go">{t.send}</button><button type="button" onClick={() => shut(c)}>{t.cancel}</button></div>
        </form>}
        {!!c.replies?.length && <ul>{c.replies.map(r => <Words key={r.id} of={r} />)}</ul>}
      </Words>)}</ul>
      <p className="st" id={id} role="status">{said}</p>
    </div>
  );
}
