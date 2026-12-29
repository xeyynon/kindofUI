// Backdrop (scrim), from kindofui: https://kindofui.suryapratik.dev/patterns/scrim
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './scrim.css';

export type SheetProps = Omit<ComponentProps<'dialog'>, 'title' | 'open' | 'onClose' | 'ref'> & {
  open: boolean;
  /** Runs on Escape and on a press on the backdrop. Your own buttons call it too. */
  onClose: () => void;
  title: ReactNode;
  /** What covers the page behind the sheet. */
  backdrop?: 'none' | 'dim' | 'blur';
  /** The buttons. */
  children: ReactNode;
};

/** A sheet at the bottom of the window. The browser keeps the focus inside and gives it back when the sheet closes. */
export function Sheet({ open, onClose, title, backdrop = 'dim', children, className = '', ...rest }: SheetProps) {
  const id = useId();
  const box = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = box.current;
    if (!open || !dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  // Without this, Tab after the last button goes to the browser's own buttons.
  const keepFocus = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== 'Tab') return;
    const all = [...e.currentTarget.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [tabindex]')]
      .filter(x => x.tabIndex >= 0 && !x.matches(':disabled') && x.getClientRects().length > 0);
    const end = e.shiftKey ? all[0] : all.at(-1);
    if (document.activeElement !== end) return;
    e.preventDefault();
    (e.shiftKey ? all.at(-1) : all[0])?.focus();
  };

  return (
    <dialog aria-labelledby={id} {...rest} ref={box} data-m={backdrop} className={`kui-scrim ${className}`.trim()} onKeyDown={keepFocus}
      onCancel={e => { e.preventDefault(); onClose(); }} onClose={e => { if (open && !e.currentTarget.open) onClose(); }}>
      <div className="bk" onClick={onClose} />
      <div className="sh"><b id={id}>{title}</b>{children}</div>
    </dialog>
  );
}
