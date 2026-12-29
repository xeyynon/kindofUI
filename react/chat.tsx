// Conversational UI, from kindofui: https://kindofui.suryapratik.dev/patterns/chat
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './chat.css';

export type ChatMessage = { id: string | number; from: 'me' | 'other'; text: ReactNode };

export type ChatProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  messages: readonly ChatMessage[];
  onSend: (text: string) => void;
  /** Buttons under the last message. A press sends the text of the button. A double click sends it once. */
  quickReplies?: readonly string[];
  placeholder?: string;
  /** The button that sends the message. */
  sendLabel?: ReactNode;
  /** The name of the text field, for a screen reader. */
  fieldLabel?: string;
  /** The name of the list of messages, for a screen reader. */
  logLabel?: string;
  /** Hidden words before each message that say who wrote it. The eye sees the side and the colour. */
  names?: { me: string; other: string };
};

export function Chat({ title, messages, onSend, quickReplies = [], placeholder = 'Type a message', sendLabel = 'Send', fieldLabel = 'Message', logLabel = 'Messages', names = { me: 'You', other: 'Other person' }, className = '', ...rest }: ChatProps) {
  const [text, setText] = useState('');
  const log = useRef<HTMLDivElement>(null);

  // The last message is always in view.
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [messages.length]);

  return (
    <div {...rest} className={`kui-chat ${className}`.trim()}>
      <div className="hd"><i aria-hidden="true" />{title}</div>
      <div ref={log} className="log" role="log" aria-label={logLabel} tabIndex={0}>
        {messages.map(m => <div key={m.id} className={m.from === 'me' ? 'm u' : 'm b'}><span className="vh">{names[m.from]}: </span>{m.text}</div>)}
        {quickReplies.length > 0 && <div className="qr">{quickReplies.map(q => <button key={q} type="button" onClick={e => { if (e.detail < 2) onSend(q); }}>{q}</button>)}</div>}
      </div>
      <form onSubmit={e => { e.preventDefault(); if (text.trim()) { onSend(text.trim()); setText(''); } }}>
        <input value={text} onChange={e => setText(e.target.value)} placeholder={placeholder} aria-label={fieldLabel} autoComplete="off" />
        <button type="submit">{sendLabel}</button>
      </form>
    </div>
  );
}
