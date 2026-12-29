// Action sheet, from kindofui: https://kindofui.suryapratik.dev/patterns/actionsheet
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode, SyntheticEvent } from 'react';
import './actionsheet.css';

export type SheetAction = { /** Says what happens, for example "Delete draft", not "Yes". */ label: string; onSelect: () => void; /** Red text, for a choice that takes something away. */ danger?: boolean };

export type ActionSheetProps = Omit<ComponentProps<'dialog'>, 'title' | 'open' | 'onClose' | 'ref' | 'children'> & {
  open: boolean;
  /** Runs after each choice, on the safe button, on Escape and on a press on the dark page. */
  onClose: () => void;
  /** A short question, for example "Keep this draft?". */
  title: ReactNode;
  /** Two or three choices. */
  actions: readonly SheetAction[];
  /** The safe choice. It changes nothing and gets the focus first. */
  cancelLabel?: string;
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

export function ActionSheet({ open, onClose, title, actions, cancelLabel = 'Cancel', className = '', ...rest }: ActionSheetProps) {
  const id = useId(), dialog = useDialog(open, onClose);

  return (
    <div className="kui-actionsheet">
      <dialog aria-labelledby={id} {...rest} {...dialog} className={`ov ${className}`.trim()} onClick={e => { if (e.target === e.currentTarget || (e.target as Element).matches('.sh')) onClose(); }}>
        <div className="sh">
          <div className="g"><b id={id}>{title}</b>{actions.map(a => <button key={a.label} type="button" className={a.danger ? 'del' : undefined} onClick={() => { onClose(); a.onSelect(); }}>{a.label}</button>)}</div>
          <button type="button" className="no" data-first onClick={onClose}>{cancelLabel}</button>
        </div>
      </dialog>
    </div>
  );
}
