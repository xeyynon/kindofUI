// Back button closes overlays, from kindofui: https://kindofui.suryapratik.dev/patterns/backbutton
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './backbutton.css';

const MARK = 'kuiLayer';
let count = 0;

/**
 * The Back button closes a view that looks like a new page, and does not leave the page.
 * While "open" is true there is one more entry in the history. When the view closes in another way, that entry goes away again.
 */
export function useBackToClose(open: boolean, onClose: () => void) {
  const latest = useRef(onClose);
  useEffect(() => { latest.current = onClose; });

  useEffect(() => {
    if (!open) return;
    const mine = ++count;
    let added = false;
    // One moment later, so that a second run of this effect in development adds nothing.
    const timer = setTimeout(() => { history.pushState({ ...history.state, [MARK]: mine }, ''); added = true; }, 0);
    const back = () => {
      if (!added || Number(history.state?.[MARK] ?? 0) >= mine) return;   // a view above this one closed
      added = false;
      latest.current();
    };
    window.addEventListener('popstate', back);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('popstate', back);
      if (added && history.state?.[MARK] === mine) history.back();
    };
  }, [open]);
}

export type PhotoViewProps = Omit<ComponentProps<'dialog'>, 'open' | 'onClose' | 'ref'> & {
  open: boolean;
  /** Runs for the Back button, for Escape and for the button with the cross. */
  onClose: () => void;
  /** The name of the photo, for a screen reader. */
  label: string;
  closeLabel?: string;
  /** The photo. */
  children: ReactNode;
};

/** A photo over the whole page. Back closes it, and the focus goes back to the button that opened it. */
export function PhotoView({ open, onClose, label, closeLabel = 'Close', children, className = '', ...rest }: PhotoViewProps) {
  const box = useRef<HTMLDialogElement>(null);
  useBackToClose(open, onClose);

  useEffect(() => {
    const dialog = box.current;
    if (!open || !dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  return (
    <div className="kui-backbutton">
      <dialog aria-label={label} {...rest} ref={box} className={`lb ${className}`.trim()} onCancel={e => { e.preventDefault(); onClose(); }}>
        <button type="button" aria-label={closeLabel} onClick={onClose}>
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" /></svg>
        </button>
        {open && children}
      </dialog>
    </div>
  );
}
