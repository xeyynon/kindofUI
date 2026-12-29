// Compare two answers, from kindofui: https://kindofui.suryapratik.dev/patterns/compareanswers
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './compareanswers.css';

export type ComparedAnswer = {
  id: string;
  text: ReactNode;
  /** The name of the model. It shows only after the choice, so that a name does not decide. */
  model: string;
  /** The answer broke off half way. Its button changes to Finish. */
  broken?: boolean;
};

const TEXTS = {
  answer: (letter: string) => `Answer ${letter}`, use: (letter: string) => `Use ${letter}`, finish: (letter: string) => `Finish ${letter}`,
  neither: 'Use neither', again: 'Compare again', noChoice: 'The chat uses neither answer. Say what was wrong, then ask again.',
  chosen: (letter: string, who: string) => `The chat goes on with ${letter}. ${who}.`, wrote: (model: string, letter: string) => `${model} wrote ${letter}`,
  broke: (letter: string) => `Answer ${letter} broke off. Finish it before you compare.`
};

export type CompareAnswersProps = Omit<ComponentProps<'div'>, 'children'> & {
  answers: readonly ComparedAnswer[];
  /** The id of the answer that somebody chose, or null for neither. */
  onChoose: (id: string | null) => void;
  /** Runs for an answer that broke off. */
  onFinish?: (id: string) => void;
  /** Takes the choice back. Leave it out, and there is no such button. */
  onAgain?: () => void;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Two answers to one question, side by side, without the names of the models. */
export function CompareAnswers({ answers, onChoose, onFinish, onAgain, texts, className = '', ...rest }: CompareAnswersProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId();
  const [choice, setChoice] = useState<string | null>();
  const result = useRef<HTMLParagraphElement>(null), again = useRef<HTMLButtonElement>(null), first = useRef<HTMLButtonElement>(null), was = useRef(choice);
  const letter = (i: number) => String.fromCharCode(65 + i);
  const done = choice !== undefined;

  // The buttons go away, so the focus goes to the next one, or to the result.
  useEffect(() => {
    if (was.current !== choice) (done ? again.current ?? result.current : first.current)?.focus({ preventScroll: true });
    was.current = choice;
  }, [choice, done]);

  const choose = (next: string | null) => { setChoice(next); onChoose(next); };
  const at = answers.findIndex(a => a.id === choice), cut = answers.findIndex(a => a.broken);
  const said = choice === null ? t.noChoice : done ? t.chosen(letter(at), answers.map((a, i) => t.wrote(a.model, letter(i))).join(', and ')) : cut >= 0 ? t.broke(letter(cut)) : '';

  return (
    <div {...rest} className={`kui-compareanswers ${className}`.trim()}>
      <div className="two">
        {answers.map((a, i) => (
          <div key={a.id} role="group" aria-labelledby={`${id}-${i}`} className={a.id === choice ? 'on' : undefined}>
            <b id={`${id}-${i}`}>{t.answer(letter(i))}</b>
            <p>{a.text}</p>
            {!done && <button ref={i ? undefined : first} type="button" className="b" onClick={() => a.broken ? onFinish?.(a.id) : choose(a.id)}>{a.broken ? t.finish(letter(i)) : t.use(letter(i))}</button>}
          </div>
        ))}
      </div>
      <p ref={result} tabIndex={-1} className={!done && cut >= 0 ? 'st err' : 'st'} role="status">{said}</p>
      <div className="row">
        {!done && <button type="button" className="b" onClick={() => choose(null)}>{t.neither}</button>}
        {done && onAgain && <button ref={again} type="button" className="b" onClick={() => { setChoice(undefined); onAgain(); }}>{t.again}</button>}
      </div>
    </div>
  );
}
