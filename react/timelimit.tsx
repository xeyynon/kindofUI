// Time limit warning, from kindofui: https://kindofui.suryapratik.dev/patterns/timelimit
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode, SyntheticEvent } from 'react';
import './timelimit.css';

const TEXTS = { more: 'Give me more time', leave: 'Stop here', left: (n: number) => `${n} seconds left` };

export type TimeLimitProps = Omit<ComponentProps<'dialog'>, 'title' | 'open' | 'children' | 'ref'> & {
  /** Open it when the time is almost over. */
  open: boolean;
  /** The seconds that people still have. Give at least 20. */
  seconds?: number;
  title: ReactNode;
  /** What happens at the end. It gets the seconds that are left. */
  children: (left: number) => ReactNode;
  /** Close the warning here and give more time. Escape does the same. */
  onMore: () => void;
  /** Close it here. People do not want more time. */
  onLeave: () => void;
  /** Close it here. The time is over. Keep what people wrote or chose. */
  onTimeUp: () => void;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** A dialog over the page. The Tab key stays in it, and the browser gives the focus back when it closes. "data-first" marks the part that gets the focus. */
function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[data-first]')?.focus({ preventScroll: true });
    return () => dialog.close();
  }, [open]);
  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== 'Tab') return;
    const all = [...e.currentTarget.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [tabindex]')].filter(x => x.tabIndex >= 0 && !x.matches(':disabled') && x.getClientRects().length > 0);
    const end = e.shiftKey ? all[0] : all.at(-1);
    if (document.activeElement !== end && all.length) return;
    e.preventDefault();
    (e.shiftKey ? all.at(-1) : all[0])?.focus();
  };
  return { ref, onKeyDown, onCancel: (e: SyntheticEvent) => { e.preventDefault(); onClose(); }, onClose: (e: SyntheticEvent<HTMLDialogElement>) => { if (open && !e.currentTarget.open) onClose(); } };
}

/** A question before the time is over. The clock is always right, also when the page was asleep. A screen reader hears the time only at 30 and at 10 seconds. */
export function TimeLimit({ open, seconds = 60, title, children, onMore, onLeave, onTimeUp, texts, className = '', ...rest }: TimeLimitProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), dialog = useDialog(open, onMore), [left, setLeft] = useState(seconds), [was, setWas] = useState(open), up = useRef(onTimeUp);
  if (was !== open) { setWas(open); setLeft(seconds); }
  useEffect(() => { up.current = onTimeUp; });

  useEffect(() => {
    if (!open) return;
    const end = Date.now() + seconds * 1000, timer = setInterval(() => {
      const now = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(now);
      if (!now) { clearInterval(timer); up.current(); }
    }, 250);
    return () => clearInterval(timer);
  }, [open, seconds]);

  const spoken = left <= 10 ? 10 : left <= 30 ? 30 : 0;
  return (
    <div className="kui-timelimit">
      <dialog role="alertdialog" aria-labelledby={id} aria-describedby={`${id}-d`} {...rest} {...dialog} className={`ov ${className}`.trim()}>
        <div className="dg">
          <b id={id}>{title}</b><p id={`${id}-d`}>{children(left)}</p>
          <div className="r"><button type="button" className="yes" data-first onClick={onMore}>{t.more}</button><button type="button" onClick={onLeave}>{t.leave}</button></div>
          <span className="vh" role="status">{spoken > 0 && spoken < seconds && t.left(spoken)}</span>
        </div>
      </dialog>
    </div>
  );
}
