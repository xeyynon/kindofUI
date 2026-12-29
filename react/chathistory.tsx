// Chat history and search, from kindofui: https://kindofui.suryapratik.dev/patterns/chathistory
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './chathistory.css';

export type PastChat = { id: string | number; title: string; date: ReactNode; messages: readonly string[] };

/** The text with a word marked in it. Use it in the open chat too, so people find the word again. */
export function Marked({ text, word }: { text: string; word: string }) {
  const at = word ? text.toLowerCase().indexOf(word.toLowerCase()) : -1;
  return at < 0 ? text : <>{text.slice(0, at)}<mark>{text.slice(at, at + word.length)}</mark>{text.slice(at + word.length)}</>;
}

const TEXTS = {
  missing: 'Older chats are missing.',
  none: (word: string) => `No chat has "${word}".`,
  found: (n: number, word: string) => `${n} ${n === 1 ? 'chat has' : 'chats have'} "${word}".`
};

export type ChatHistoryProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** The name of the search field. */
  searchLabel: string;
  /** Newest first. */
  chats: readonly PastChat[];
  /** Runs when somebody opens a chat. The second value is the word in the search field. */
  onOpen: (id: PastChat['id'], word: string) => void;
  /** Shows when a part of the list did not load. */
  missing?: { text: ReactNode; button: string; onLoad: () => void };
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Past chats with a search that reads every message, not only the titles. */
export function ChatHistory({ title, searchLabel, chats, onOpen, missing, texts, className = '', ...rest }: ChatHistoryProps) {
  const t = { ...TEXTS, ...texts };
  const [query, setQuery] = useState('');
  const [said, setSaid] = useState('');
  const word = query.trim(), low = word.toLowerCase();
  const found = chats.filter(c => [c.title, ...c.messages].some(x => x.toLowerCase().includes(low)));
  const result = !word ? '' : (missing ? t.missing + ' ' : '') + (found.length ? t.found(found.length, word) : t.none(word));

  // A screen reader hears the number after a pause, not after every letter.
  useEffect(() => {
    const timer = setTimeout(() => setSaid(result), 400);
    return () => clearTimeout(timer);
  }, [result]);

  return (
    <div {...rest} className={`kui-chathistory ${className}`.trim()}>
      <div className="ls">
        <b>{title}</b>
        <input type="search" aria-label={searchLabel} placeholder={searchLabel} autoComplete="off" value={query} onChange={e => setQuery(e.target.value)} />
        <ul>
          {found.map(c => {
            const line = low ? c.messages.find(m => m.toLowerCase().includes(low)) : undefined;
            return (
              <li key={c.id}>
                <button type="button" onClick={() => onOpen(c.id, word)}>
                  <b><Marked text={c.title} word={word} /></b><span className="sm">{c.date}</span>
                  {line && <span className="in"><Marked text={line} word={word} /></span>}
                </button>
              </li>
            );
          })}
        </ul>
        {missing && <div className="er"><p>{missing.text}</p><button type="button" className="b" onClick={missing.onLoad}>{missing.button}</button></div>}
      </div>
      <p className="st" role="status">{said}</p>
    </div>
  );
}
