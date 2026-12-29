// Modals & toasts, from kindofui: https://kindofui.suryapratik.dev/patterns/modal
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './modal.css';

export type ModalProps = Omit<ComponentProps<'dialog'>, 'title' | 'open' | 'onClose' | 'ref'> & {
  open: boolean;
  /** Runs when the person presses Escape. Your own buttons call it too. */
  onClose: () => void;
  title: ReactNode;
  /** The buttons. The first one gets the focus, so put the safe choice first. */
  actions: ReactNode;
};

/** A dialog that covers the page. The browser keeps the focus inside and gives it back when the dialog closes. */
export function Modal({ open, onClose, title, actions, children, className = '', ...rest }: ModalProps) {
  const titleId = useId();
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
    <div className="kui-modal">
      <dialog aria-labelledby={titleId} {...rest} ref={box} className={`ov ${className}`.trim()} onKeyDown={keepFocus}
        onCancel={e => { e.preventDefault(); onClose(); }} onClose={e => { if (open && !e.currentTarget.open) onClose(); }}>
        <div className="dlg">
          <b id={titleId}>{title}</b>
          {children}
          <div className="acts">{actions}</div>
        </div>
      </dialog>
    </div>
  );
}

export type ToastProps = {
  open: boolean;
  onClose: () => void;
  /** Milliseconds. The time stands still while the pointer or the focus is on the message. */
  duration?: number;
  action?: { label: string; onClick: () => void };
  children: ReactNode;
};

/** A short message at the bottom of the page. A screen reader reads it. */
export function Toast({ open, onClose, duration = 10000, action, children }: ToastProps) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const latest = useRef(onClose);
  const stop = () => clearTimeout(timer.current);
  const start = () => { stop(); timer.current = setTimeout(() => latest.current(), duration); };

  // A new onClose function must not start the time again.
  useEffect(() => { latest.current = onClose; });
  useEffect(() => {
    if (!open) return;
    timer.current = setTimeout(() => latest.current(), duration);
    return () => clearTimeout(timer.current);
  }, [open, duration]);

  return (
    <div className="kui-modal" role="status">
      {open && (
        <div className="toast" onMouseEnter={stop} onMouseLeave={start} onFocus={stop} onBlur={start}>
          {children}
          {action && <button type="button" onClick={() => { onClose(); action.onClick(); }}>{action.label}</button>}
        </div>
      )}
    </div>
  );
}
