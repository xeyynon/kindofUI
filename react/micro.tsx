// Microinteractions, from kindofui: https://kindofui.suryapratik.dev/patterns/micro
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './micro.css';

export type LikeButtonProps = Omit<ComponentProps<'button'>, 'children'> & {
  /** The name of the button, for a screen reader. */
  label: string;
  /** How many other people like it. The component adds this person. */
  others?: number;
  /** Leave it out, and the component keeps it itself. */
  liked?: boolean;
  defaultLiked?: boolean;
  onLikedChange?: (liked: boolean) => void;
};

/** A heart that pops when it turns on. */
export function LikeButton({ label, others = 0, liked, defaultLiked = false, onLikedChange, onClick, className = '', ...rest }: LikeButtonProps) {
  const [own, setOwn] = useState(defaultLiked);
  const now = liked ?? own;
  const count = others + (now ? 1 : 0);

  return (
    <span className="kui-micro">
      <button type="button" aria-label={`${label}, ${count}`} aria-pressed={now} {...rest} className={`like ${now ? 'on' : ''} ${className}`.trim()}
        onClick={e => { onClick?.(e); if (e.defaultPrevented) return; if (liked === undefined) setOwn(!now); onLikedChange?.(!now); }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" /></svg>
        <span>{count.toLocaleString()}</span>
      </button>
    </span>
  );
}

export type CopyButtonProps = Omit<ComponentProps<'button'>, 'children'> & {
  /** What goes to the clipboard. */
  text: string;
  children: ReactNode;
  /** The button shows this for a moment after it copied the text. */
  done?: string;
  /** The button shows this when the browser does not let the page copy. */
  failed?: string;
};

/** A button that says when it copied. */
export function CopyButton({ text, children, done = 'Copied ✓', failed = 'Not copied', onClick, className = '', ...rest }: CopyButtonProps) {
  const [state, setState] = useState<'ready' | 'done' | 'failed'>('ready');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let next: 'done' | 'failed' = 'done';
    try { await navigator.clipboard.writeText(text); } catch { next = 'failed'; }
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('ready'), 1500);
  };

  return (
    <span className="kui-micro">
      <button type="button" {...rest} className={`cp ${state === 'done' ? 'ok' : ''} ${className}`.trim()} onClick={e => { onClick?.(e); if (!e.defaultPrevented) void copy(); }}>
        {state === 'done' ? done : state === 'failed' ? failed : children}
      </button>
      <span className="sr" role="status">{state === 'done' ? done : state === 'failed' ? failed : ''}</span>
    </span>
  );
}
