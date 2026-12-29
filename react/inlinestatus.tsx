// Inline message vs toast, from kindofui: https://kindofui.suryapratik.dev/patterns/inlinestatus
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './inlinestatus.css';

export type SaveButtonProps = Omit<ComponentProps<'button'>, 'onClick' | 'disabled'> & {
  /** Saves. When the promise fails, the message shows under the button and stays. */
  onSave: () => Promise<void>;
  /** Shows on the button while it saves. */
  saving: ReactNode;
  /** What went wrong, for example "Couldn’t save your name." */
  failed: ReactNode;
  /** The button inside the message. It saves again. */
  again: ReactNode;
  /** Shows after a save that worked, until the next one. */
  saved?: ReactNode;
};

/** The result stands next to the button and stays there. A message at the edge of the screen is easy to miss. */
export function SaveButton({ onSave, saving, failed, again, saved, children, className = '', ...rest }: SaveButtonProps) {
  const [state, setState] = useState<'ready' | 'saving' | 'saved' | 'failed'>('ready');
  const running = useRef(false);
  const button = useRef<HTMLButtonElement>(null);
  const latest = useRef(onSave);
  useEffect(() => { latest.current = onSave; });

  const save = async () => {
    if (running.current) return;
    running.current = true;
    setState('saving');
    button.current?.focus();
    try { await latest.current(); setState('saved'); } catch { setState('failed'); }
    running.current = false;
  };

  return (
    <div className="kui-inlinestatus">
      <button type="button" {...rest} ref={button} className={`act ${className}`.trim()} aria-disabled={state === 'saving' || undefined} onClick={() => void save()}>{state === 'saving' ? saving : children}</button>
      <div role="alert">{state === 'failed' && <p className="im">{failed} <button type="button" onClick={() => void save()}>{again}</button></p>}</div>
      <div role="status">{state === 'saved' && saved && <p className="im ok">{saved}</p>}</div>
    </div>
  );
}
