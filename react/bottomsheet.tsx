// Bottom sheet, from kindofui: https://kindofui.suryapratik.dev/patterns/bottomsheet
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, PointerEvent, ReactNode, SyntheticEvent } from 'react';
import './bottomsheet.css';

const TEXTS = { close: 'Close', full: 'Full height' };

export type BottomSheetProps = Omit<ComponentProps<'dialog'>, 'title' | 'open' | 'onClose' | 'ref'> & {
  open: boolean;
  /** Runs on Close, on Escape, on a press on the dark page and on a drag down. */
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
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

/** Starts at half height. The short line makes it taller. A drag on the top does the same, but nobody needs to drag. */
export function BottomSheet({ open, onClose, title, children, texts, className = '', ...rest }: BottomSheetProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), dialog = useDialog(open, onClose), sheet = useRef<HTMLDivElement>(null), [full, setFull] = useState(false);
  const drag = useRef<AbortController>(undefined), dragged = useRef(false);
  const [was, setWas] = useState(open);
  if (was !== open) { setWas(open); setFull(false); }
  useEffect(() => () => drag.current?.abort(), []);

  const start = (e: PointerEvent<HTMLDivElement>) => {
    const box = sheet.current, from = e.clientY;
    dragged.current = false;
    if (!box || e.button || (e.target as Element).closest('.cl')) return;
    const height = box.offsetHeight, most = (box.parentElement?.clientHeight ?? height) * 0.94, stop = new AbortController(), id = e.pointerId;
    drag.current?.abort();
    drag.current = stop;
    window.addEventListener('pointermove', m => {
      const way = m.clientY - from;
      if (m.pointerId !== id || !dragged.current && Math.abs(way) < 5) return;
      dragged.current = true;
      box.classList.add('pull');
      box.style.height = way < 0 ? `${Math.min(height - way, most)}px` : '';
      box.style.transform = way > 0 ? `translateY(${way}px)` : '';
    }, { signal: stop.signal });
    const end = (u: globalThis.PointerEvent) => {
      if (u.pointerId !== id) return;
      const way = u.clientY - from;
      stop.abort();
      box.classList.remove('pull');
      box.style.height = box.style.transform = '';
      if (!dragged.current || u.type === 'pointercancel') return;
      if (way < -30) setFull(true);
      else if (way > 50) { if (full && way < 130) setFull(false); else onClose(); }
    };
    window.addEventListener('pointerup', end, { signal: stop.signal });
    window.addEventListener('pointercancel', end, { signal: stop.signal });
  };

  return (
    <div className="kui-bottomsheet">
      <dialog aria-labelledby={id} {...rest} {...dialog} className={`ov ${className}`.trim()} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
        <div ref={sheet} className={full ? 'sh full' : 'sh'}>
          <div className="hd" onPointerDown={start}>
            <button type="button" className="gr" aria-expanded={full} aria-label={t.full} onClick={() => { if (!dragged.current) setFull(!full); dragged.current = false; }}><i /></button>
            <b id={id}>{title}</b><button type="button" className="cl" onClick={onClose}>{t.close}</button>
          </div>
          <div className="in">{children}</div>
        </div>
      </dialog>
    </div>
  );
}

export type SheetChoicesProps = {
  /** Each value one time. */
  options: readonly { value: string; label: string; note?: string }[];
  value?: string;
  onChoose: (value: string) => void;
};

/** A list of choices for the sheet. The chosen one has a check mark and gets the focus when the sheet opens. */
export function SheetChoices({ options, value, onChoose }: SheetChoicesProps) {
  return <ul>{options.map(o => <li key={o.value}><button type="button" aria-pressed={o.value === value} data-first={o.value === value || undefined} onClick={() => onChoose(o.value)}><b>{o.label}</b>{o.note && <small>{o.note}</small>}</button></li>)}</ul>;
}
