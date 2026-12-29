// Voice & multimodal input, from kindofui: https://kindofui.suryapratik.dev/patterns/voice
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import './voice.css';

const TEXTS = { start: 'Start listening', stop: 'Stop listening', field: 'What you said', fix: 'Fix the text', again: 'Say it again', save: 'Save', help: 'Change the wrong word, then save.' };

export type VoiceInputProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The microphone is on. Start and stop your speech service when this changes. */
  listening: boolean;
  onListeningChange: (listening: boolean) => void;
  /** The words so far, so that people see what you hear. */
  transcript: string;
  /** For example "Listening…", or what you did with the words. */
  message: string;
  /** Runs with the words that somebody corrected. Leave it out, and people cannot change them. */
  onCorrect?: (text: string) => void;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** A microphone button, the words that you hear, and a way to correct a wrong word. */
export function VoiceInput({ listening, onListeningChange, transcript, message, onCorrect, texts, className = '', ...rest }: VoiceInputProps) {
  const t = { ...TEXTS, ...texts };
  const [draft, setDraft] = useState<string>();
  const field = useRef<HTMLInputElement>(null), mic = useRef<HTMLButtonElement>(null);
  const editing = draft !== undefined && !listening;
  const was = useRef(editing);

  // The focus goes into the field, and then to the microphone.
  useEffect(() => {
    if (was.current !== editing) (editing ? field : mic).current?.focus({ preventScroll: true });
    was.current = editing;
  }, [editing]);

  const turn = (on: boolean) => { setDraft(undefined); onListeningChange(on); };

  return (
    <div {...rest} className={`kui-voice ${className}`.trim()}>
      {editing ? (
        <form className="fx" onSubmit={e => { e.preventDefault(); const text = draft.trim(); if (!text) return; onCorrect?.(text); setDraft(undefined); }}>
          <input ref={field} aria-label={t.field} autoComplete="off" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setDraft(undefined); } }} />
          <button className="b">{t.save}</button>
        </form>
      ) : <>
        <div className="tr2">{transcript}</div>
        <div className={listening ? 'wave on' : 'wave'} aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ animationDelay: `${(i * -0.07).toFixed(2)}s` }} />)}</div>
      </>}
      <button ref={mic} type="button" className="mic" aria-pressed={listening} aria-label={listening ? t.stop : t.start} onClick={() => turn(!listening)}>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
      </button>
      <small role="status">{editing ? t.help : message}</small>
      {onCorrect && transcript && !listening && !editing && (
        <div className="row">
          <button type="button" className="b" onClick={() => setDraft(transcript)}>{t.fix}</button>
          <button type="button" className="b" onClick={() => { mic.current?.focus({ preventScroll: true }); turn(true); }}>{t.again}</button>
        </div>
      )}
    </div>
  );
}
