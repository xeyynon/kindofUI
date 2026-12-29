// Cookie banner, from kindofui: https://kindofui.suryapratik.dev/patterns/cookies
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode, RefObject } from 'react';
import './cookies.css';

const TEXTS = { accept: 'Accept', reject: 'Reject', accepted: 'You accepted.', rejected: 'You rejected.', hide: 'Hide this message' };

export type CookieBannerProps = Omit<ComponentProps<'div'>, 'title'> & {
  /** Open it until people have an answer in your store, and again from the cookie settings. */
  open: boolean;
  title: string;
  /** What you want to do, and why. */
  children: ReactNode;
  /** Runs at once when people press a button. Keep the answer, and set no other cookie before it. */
  onAnswer: (accepted: boolean) => void;
  /** Runs when people hide the message after their answer. */
  onClose: () => void;
  /** The button for the cookie settings. It gets the focus when the message closes. */
  returnTo?: RefObject<HTMLElement | null>;
  /** Your own words. Say exactly what people accept, and where they can change it later. */
  texts?: Partial<typeof TEXTS>;
};

/** Two equal buttons, and nothing is chosen in advance. The page stays free. After the answer, a message says what happens now. */
export function CookieBanner({ open, title, children, onAnswer, onClose, returnTo, texts, className = '', ...rest }: CookieBannerProps) {
  const t = { ...TEXTS, ...texts }, [answer, setAnswer] = useState<boolean>(), message = useRef<HTMLParagraphElement>(null), accept = useRef<HTMLButtonElement>(null), again = useRef(false);

  useEffect(() => { if (answer !== undefined) message.current?.focus({ preventScroll: true }); }, [answer]);
  // The focus moves only when people open the question again, not when the page loads.
  useEffect(() => { if (open && again.current) accept.current?.focus(); }, [open]);

  if (!open) return null;
  const choose = (yes: boolean) => { setAnswer(yes); onAnswer(yes); };
  const hide = () => { again.current = true; setAnswer(undefined); onClose(); returnTo?.current?.focus(); };

  return (
    <div {...rest} className={`kui-cookies ${className}`.trim()}>
      <div className="bn" role="region" aria-label={title}>
        {answer === undefined ? <>
          <b>{title}</b><div className="tx">{children}</div>
          <div className="r"><button type="button" ref={accept} onClick={() => choose(true)}>{t.accept}</button><button type="button" onClick={() => choose(false)}>{t.reject}</button></div>
        </> : <>
          <p tabIndex={-1} ref={message}>{answer ? t.accepted : t.rejected}</p>
          <div className="r"><button type="button" onClick={hide}>{t.hide}</button></div>
        </>}
      </div>
    </div>
  );
}
