// Feedback on an answer, from kindofui: https://kindofui.suryapratik.dev/patterns/aifeedback
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import './aifeedback.css';

export type Vote = 'good' | 'bad' | null;

const TEXTS = {
  good: 'Good answer',
  bad: 'Bad answer',
  ask: 'What was wrong? You can skip this.',
  skip: 'Skip',
  thanks: 'Thank you. Your vote is saved.',
  gone: 'Your vote is gone.',
  /** Says what the report does and does not do. */
  sent: (reason: string | null) => `${reason ? `Report sent: ${reason.toLowerCase()}.` : 'Vote sent with no reason.'} It does not change this answer.`,
  check: 'Check the answer again'
};

export type AnswerFeedbackProps = Omit<ComponentProps<'div'>, 'children' | 'defaultValue'> & {
  /** The vote. Leave it out, and the component keeps it itself. */
  value?: Vote;
  defaultValue?: Vote;
  /** A second press takes the vote back: then it is null. */
  onValueChange?: (vote: Vote) => void;
  /** Short reasons for a bad vote. Without them, the component does not ask. */
  reasons?: readonly string[];
  /** Runs after a bad vote, with the reason, or with null when the person skips it. */
  onReport?: (reason: string | null) => void;
  /** Shows a button after a report. Return what a new check found: the component shows it and takes the vote back. */
  onCheckAgain?: () => string | Promise<string>;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

export function AnswerFeedback({ value, defaultValue = null, onValueChange, reasons = [], onReport, onCheckAgain, texts, className = '', ...rest }: AnswerFeedbackProps) {
  const t = { ...TEXTS, ...texts };
  const [own, setOwn] = useState<Vote>(defaultValue);
  const [step, setStep] = useState<'none' | 'ask' | 'sent'>('none');
  const [said, setSaid] = useState('');
  const down = useRef<HTMLButtonElement>(null);
  const busy = useRef(false);
  const now = value === undefined ? own : value;

  const vote = (next: Vote) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  const press = (v: 'good' | 'bad') => {
    const next = now === v ? null : v;
    vote(next);
    setStep(next === 'bad' && reasons.length ? 'ask' : 'none');
    setSaid(next === null ? t.gone : next === 'good' || !reasons.length ? t.thanks : '');
  };

  // The buttons with the reasons go away, so the focus moves to a place that stays.
  const report = (reason: string | null) => {
    setStep('sent');
    setSaid(t.sent(reason));
    down.current?.focus({ preventScroll: true });
    onReport?.(reason);
  };

  const check = async () => {
    if (busy.current || !onCheckAgain) return;
    busy.current = true;
    try {
      const result = await onCheckAgain();
      vote(null);
      setStep('none');
      setSaid(result);
      down.current?.focus({ preventScroll: true });
    } finally {
      busy.current = false;
    }
  };

  return (
    <div {...rest} className={`kui-aifeedback ${className}`.trim()}>
      <div className="th">
        <button type="button" aria-pressed={now === 'good'} aria-label={t.good} onClick={() => press('good')}>
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M7 11v9H3v-9zM7 11l4-8a2.5 2.5 0 0 1 2.5 2.5V9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7" /></svg>
        </button>
        <button ref={down} type="button" aria-pressed={now === 'bad'} aria-label={t.bad} onClick={() => press('bad')}>
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M7 13V4H3v9zM7 13l4 8a2.5 2.5 0 0 0 2.5-2.5V15H19a2 2 0 0 0 2-2.3l-1.2-7A2 2 0 0 0 17.8 4H7" /></svg>
        </button>
      </div>
      {step === 'ask' && now === 'bad' && (
        <div className="why" role="group" aria-label={t.ask}>
          <p>{t.ask}</p>
          <div className="row">
            {reasons.map(r => <button key={r} type="button" className="b" onClick={() => report(r)}>{r}</button>)}
            <button type="button" className="b skip" onClick={() => report(null)}>{t.skip}</button>
          </div>
        </div>
      )}
      <p className="st" role="status">{said}</p>
      {step === 'sent' && now === 'bad' && onCheckAgain && <div className="row"><button type="button" className="b p" onClick={() => void check()}>{t.check}</button></div>}
    </div>
  );
}
