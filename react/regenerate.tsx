// Regenerate and refine, from kindofui: https://kindofui.suryapratik.dev/patterns/regenerate
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './regenerate.css';

const TEXTS = {
  previous: 'Previous version', next: 'Next version', edited: 'Your edit is saved in this version.',
  count: (n: number, all: number) => `${n} of ${all}`, version: (n: number) => `Version ${n}`
};

export type VersionedTextProps = Omit<ComponentProps<'div'>, 'children'> & {
  label: ReactNode;
  /** The first text, then each new version. The old ones stay. */
  versions: readonly string[];
  /** The version that shows. The first one is 0. Leave it out, and the component keeps it itself and shows a new version when it comes. */
  version?: number;
  defaultVersion?: number;
  onVersionChange?: (version: number) => void;
  /** Runs while somebody types. Save the text in that version. */
  onEdit: (version: number, text: string) => void;
  /** Short buttons that change one thing. Add the new text to "versions". */
  changes: readonly { label: string; onClick: () => void }[];
  /** What the last change did, for example "Shorter. The old version is still here." */
  message?: string;
  /** Something is worse in this version, for example "This version lost the Thursday deadline." */
  problem?: { text: string; fixes: readonly { label: string; onClick: () => void }[] };
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** A text that people and the assistant change together. One press brings an old version back. */
export function VersionedText({ label, versions, version, defaultVersion = 0, onVersionChange, onEdit, changes, message = '', problem, texts, className = '', ...rest }: VersionedTextProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId();
  const all = versions.length;
  const [own, setOwn] = useState(defaultVersion);
  const [said, setSaid] = useState<string>();
  const at = Math.max(0, Math.min(all - 1, version ?? own));
  const field = useRef<HTMLTextAreaElement>(null), previous = useRef<HTMLButtonElement>(null), next = useRef<HTMLButtonElement>(null);

  const turned = useRef(false);
  // An arrow at the end is off, so the focus goes to the other one.
  useEffect(() => {
    if (turned.current) (at === 0 ? next : at === all - 1 ? previous : undefined)?.current?.focus({ preventScroll: true });
    turned.current = false;
  }, [at, all]);

  const go = (step: number) => {
    const n = at + step;
    if (n < 0 || n >= all) return;
    if (version === undefined) setOwn(n);
    onVersionChange?.(n);
    setSaid(t.version(n + 1));
    turned.current = true;
  };
  const arrow = (d: string) => <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

  return (
    <div {...rest} className={`kui-regenerate ${className}`.trim()}>
      <div className="hd">
        <label htmlFor={id}>{label}</label>
        <div className="vs">
          <button ref={previous} type="button" aria-label={t.previous} disabled={at === 0} onClick={() => go(-1)}>{arrow('m10 4-4 4 4 4')}</button>
          <span>{t.count(at + 1, all)}</span>
          <button ref={next} type="button" aria-label={t.next} disabled={at >= all - 1} onClick={() => go(1)}>{arrow('m6 4 4 4-4 4')}</button>
        </div>
      </div>
      <textarea ref={field} id={id} rows={5} value={versions[at] ?? ''} onChange={e => { onEdit(at, e.target.value); setSaid(t.edited); }} />
      {!problem && <div className="row">{changes.map(c => <button key={c.label} type="button" className="b" onClick={e => { if (e.detail > 1) return; setSaid(undefined); if (version === undefined) setOwn(all); c.onClick(); }}>{c.label}</button>)}</div>}
      <p className={problem ? 'st err' : 'st'} role="status">{problem?.text ?? said ?? message}</p>
      {problem && <div className="row">{problem.fixes.map((f, i) => <button key={f.label} type="button" className={i ? 'b' : 'b p'} onClick={() => { setSaid(undefined); f.onClick(); field.current?.focus({ preventScroll: true }); }}>{f.label}</button>)}</div>}
    </div>
  );
}
