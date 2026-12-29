// Share a chat with a link, from kindofui: https://kindofui.suryapratik.dev/patterns/aishare
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './aishare.css';

export type SharedMessage = { id: string | number; text: string; /** It has a private detail, such as a phone number. */ risky?: boolean; /** The link does not show it. */ out?: boolean };

const TEXTS = {
  create: 'Create a link', off: 'Turn it off', copy: 'Copy', link: 'Link to this chat', leave: (n: number) => `Leave out message ${n}`,
  copied: 'Link copied.', byHand: 'The browser did not copy it. The link is selected, so you can copy it.'
};

export type ShareChatProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** All messages that the link can show. */
  messages: readonly SharedMessage[];
  /** What the link shows and what stays private, in one or two sentences. */
  shows: ReactNode;
  /** The address. Leave it out when there is no link. */
  link?: string;
  onCreate: () => void;
  onTurnOff: () => void;
  onLeaveOut: (id: SharedMessage['id']) => void;
  /** Who can read it now, or which message has a private detail. */
  message?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Makes a link to a chat, and shows first what the link contains. */
export function ShareChat({ title, messages, shows, link, onCreate, onTurnOff, onLeaveOut, message, texts, className = '', ...rest }: ShareChatProps) {
  const t = { ...TEXTS, ...texts };
  const [copied, setCopied] = useState('');
  const main = useRef<HTMLButtonElement>(null), field = useRef<HTMLInputElement>(null);
  const risk = link ? messages.findIndex(m => m.risky && !m.out) : -1, bad = messages[risk];

  const copy = async () => {
    try { await navigator.clipboard.writeText(link ?? ''); setCopied(t.copied); }
    catch { field.current?.focus({ preventScroll: true }); field.current?.select(); setCopied(t.byHand); }
  };

  return (
    <div {...rest} className={`kui-aishare ${className}`.trim()}>
      <b>{title}</b>
      <ol>{messages.map(m => <li key={m.id} className={m.out ? 'out' : m === bad ? 'hit' : undefined}>{m.text}</li>)}</ol>
      <p className="wh">{shows}</p>
      {link && <div className="lk"><input ref={field} readOnly aria-label={t.link} value={link} /><button type="button" className="b" onClick={copy}>{t.copy}</button></div>}
      <p className={bad && !copied ? 'st err' : 'st'} role="status">{copied || message}</p>
      <div className="row">
        <button ref={main} type="button" className={link ? 'b' : 'b p'} onClick={e => { if (e.detail > 1) return; setCopied(''); if (link) onTurnOff(); else onCreate(); }}>{link ? t.off : t.create}</button>
        {bad && <button type="button" className="b p" onClick={() => { setCopied(''); onLeaveOut(bad.id); main.current?.focus({ preventScroll: true }); }}>{t.leave(risk + 1)}</button>}
      </div>
    </div>
  );
}
