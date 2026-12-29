// Inline citations, from kindofui: https://kindofui.suryapratik.dev/patterns/citations
// SPDX-License-Identifier: MIT-0
'use client';
import { createContext, useContext, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './citations.css';

export type Source = { title: ReactNode; /** Shows above the title. */ address: string; /** The words in the source that back the claim. */ quote: ReactNode; /** Makes the title a link. */ href?: string };

const Context = createContext<{ now: number; show: (n: number) => void; name: (n: number) => string }>({ now: 0, show: () => {}, name: n => `Source ${n}` });

/** A small number after a claim. It shows the source with this number. The first one is 1. */
export function Cite({ source }: { source: number }) {
  const { now, show, name } = useContext(Context);
  return <button type="button" className={now === source ? 'cn on' : 'cn'} aria-label={name(source)} aria-pressed={now === source} onClick={() => show(source)} onMouseEnter={() => show(source)}>{source}</button>;
}

/** Marks words that a source does not back. */
export function WrongClaim({ children }: { children: ReactNode }) {
  return <span className="wrong">{children}</span>;
}

export type CitedAnswerProps = Omit<ComponentProps<'div'>, 'title'> & {
  title?: ReactNode;
  sources: readonly Source[];
  /** The number of the source that shows. The first one is 1. Leave it out, and the component keeps it itself. */
  source?: number;
  defaultSource?: number;
  onSourceChange?: (source: number) => void;
  /** The result of a check, for example 'Source 2 does not say "mostly".' */
  check?: { text: string; wrong?: boolean; /** For example "Correct the answer" or "Undo". */ action?: { label: string; onClick: () => void } };
  /** The name of a number, for a screen reader. */
  sourceName?: (n: number) => string;
  /** The answer, with a <Cite> after each claim. */
  children: ReactNode;
};

/** An answer that people can check: each number shows the source and the words in it. */
export function CitedAnswer({ title, sources, source, defaultSource = 1, onSourceChange, check, sourceName = n => `Source ${n}`, children, className = '', ...rest }: CitedAnswerProps) {
  const [own, setOwn] = useState(defaultSource);
  const now = source ?? own, open = sources[now - 1];
  const show = (n: number) => { if (n === now) return; if (source === undefined) setOwn(n); onSourceChange?.(n); };

  return (
    <div {...rest} className={`kui-citations ${className}`.trim()}>
      {title && <small>{title}</small>}
      <p><Context value={{ now, show, name: sourceName }}>{children}</Context></p>
      {open && <div className="src"><em>[{now}] {open.address}</em><b>{open.href ? <a href={open.href}>{open.title}</a> : open.title}</b><span>{open.quote}</span></div>}
      <div className="chk"><p role="status" className={check?.wrong ? 'err' : undefined}>{check?.text}</p>{check?.action && <button type="button" className="b" onClick={check.action.onClick}>{check.action.label}</button>}</div>
    </div>
  );
}
