// Prompt box, from kindofui: https://kindofui.suryapratik.dev/patterns/promptbox
// SPDX-License-Identifier: MIT-0
'use client';
import { useLayoutEffect, useRef, useState } from 'react';
import type { ComponentProps, FormEvent, ReactNode } from 'react';
import './promptbox.css';

export type PromptFile = { id: string; name: string };

const TEXTS = {
  field: 'Message',
  attach: 'Attach file',
  remove: (name: string) => `Remove ${name}`,
  send: 'Send',
  sending: 'Sending…',
  failed: 'Not sent. Your text and files are still here.',
  again: 'Try again'
};

export type PromptBoxProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue'> & {
  /** Gets the text. The box empties when this is done. When the promise fails, the text stays and the box offers to try again. */
  onSend: (text: string) => void | Promise<void>;
  /** The text. Leave it out, and the component keeps it itself. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (text: string) => void;
  placeholder?: string;
  files?: readonly PromptFile[];
  onRemoveFile?: (file: PromptFile) => void;
  /** Shows the button that adds a file. Open your file picker here. */
  onAttach?: () => void;
  /** The model or the mode, for example "Fast" or a model picker. */
  model?: ReactNode;
  /** Shows under the box, for example "Sent". A screen reader reads it. */
  status?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Enter sends, and Shift+Enter starts a new line. The field grows with the text, up to 114 pixels. */
export function PromptBox({ onSend, value, defaultValue = '', onValueChange, placeholder, files = [], onRemoveFile, onAttach, model, status, texts, className = '', ...rest }: PromptBoxProps) {
  const t = { ...TEXTS, ...texts };
  const [own, setOwn] = useState(defaultValue);
  const [state, setState] = useState<'ready' | 'sending' | 'failed'>('ready');
  const text = value ?? own;
  const field = useRef<HTMLTextAreaElement>(null);
  const attach = useRef<HTMLButtonElement>(null);
  const busy = useRef(false);

  useLayoutEffect(() => {
    const f = field.current;
    if (!f) return;
    f.style.height = 'auto';
    if (f.value) f.style.height = `${Math.min(f.scrollHeight, 114)}px`;
  }, [text]);

  const write = (next: string) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  const send = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!text.trim() || busy.current) return;
    busy.current = true;
    field.current?.focus({ preventScroll: true });
    setState('sending');
    try {
      await onSend(text.trim());
      write('');
      setState('ready');
    } catch {
      setState('failed');
    }
    busy.current = false;
  };

  return (
    <div {...rest} className={`kui-promptbox ${className}`.trim()}>
      <form className="box" onSubmit={send}>
        {files.length > 0 && (
          <div className="att">
            {files.map(f => (
              <span key={f.id} className="fchip">{f.name}{onRemoveFile && (
                <button type="button" aria-label={t.remove(f.name)} onClick={() => { onRemoveFile(f); (attach.current ?? field.current)?.focus(); }}>
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" /></svg>
                </button>
              )}</span>
            ))}
          </div>
        )}
        <textarea ref={field} rows={2} value={text} readOnly={state === 'sending'} placeholder={placeholder} aria-label={t.field}
          onChange={e => write(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(); } }} />
        <div className="tools">
          {onAttach && (
            <button ref={attach} type="button" className="ic" aria-label={t.attach} onClick={e => { if (e.detail < 2) onAttach(); }}>
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10" /></svg>
            </button>
          )}
          <span className="model">{model}</span>
          <button className="send" aria-label={t.send} disabled={!text.trim() || state === 'sending'}>
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" /></svg>
          </button>
        </div>
      </form>
      <div className="after">
        <small className={state === 'failed' ? 'st err' : 'st'} role="status">{state === 'failed' ? t.failed : state === 'sending' ? t.sending : status}</small>
        {state === 'failed' && <button type="button" className="b" onClick={() => void send()}>{t.again}</button>}
      </div>
    </div>
  );
}
