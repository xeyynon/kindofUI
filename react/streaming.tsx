// Streaming response, from kindofui: https://kindofui.suryapratik.dev/patterns/streaming
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import './streaming.css';

const TEXTS = {
  writing: 'Writing the answer', done: 'The answer is complete.', stopped: 'You stopped the answer.', broken: 'The connection dropped. This is only the first part.',
  stop: 'Stop', more: 'Continue', again: 'Regenerate', copy: 'Copy', copied: 'Copied', failed: 'Not copied'
};

export type StreamingAnswerProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The text so far. Add to it while the answer comes. */
  text: string;
  state: 'writing' | 'done' | 'stopped' | 'broken';
  onStop: () => void;
  /** Goes on where the text ended. Leave it out, and there is no such button. */
  onContinue?: () => void;
  onRegenerate: () => void;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** An answer that appears word by word. If it stops half way, the first part stays. */
export function StreamingAnswer({ text, state, onStop, onContinue, onRegenerate, texts, className = '', ...rest }: StreamingAnswerProps) {
  const t = { ...TEXTS, ...texts };
  const writing = state === 'writing', part = state === 'stopped' || state === 'broken';
  const [copy, setCopy] = useState<'copied' | 'failed'>();
  const main = useRef<HTMLButtonElement>(null), had = useRef(false), was = useRef(state);

  // Stop, Continue and Regenerate take the place of each other. When the focus was on one of them, it goes to the next one.
  useEffect(() => {
    if (was.current !== state && had.current) main.current?.focus({ preventScroll: true });
    was.current = state;
  }, [state]);
  useEffect(() => {
    if (!copy) return;
    const timer = setTimeout(() => setCopy(undefined), 1400);
    return () => clearTimeout(timer);
  }, [copy]);

  const hold = { onFocus: () => { had.current = true; }, onBlur: () => { had.current = false; } };

  return (
    <div {...rest} className={`kui-streaming ${className}`.trim()}>
      <div className="a">{text}{writing && <span className="crt" />}</div>
      <div className="ft">
        <small role="status" className={state === 'broken' ? 'err' : undefined}>{t[state]}</small>
        <div className="ctl">
          {writing ? <button key="stop" {...hold} ref={main} type="button" onClick={e => { if (e.detail < 2) onStop(); }}>{t.stop}</button> : <>
            {part && onContinue && <button key="more" {...hold} ref={main} type="button" onClick={onContinue}>{t.more}</button>}
            <button key="again" {...hold} ref={part && onContinue ? undefined : main} type="button" onClick={onRegenerate}>{t.again}</button></>}
          <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopy('copied'); } catch { setCopy('failed'); } }}>{copy ? t[copy] : t.copy}</button>
        </div>
      </div>
    </div>
  );
}
