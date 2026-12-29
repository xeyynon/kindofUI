// Image gallery, from kindofui: https://kindofui.suryapratik.dev/patterns/gallery
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, SyntheticEvent } from 'react';
import './gallery.css';

const TEXTS = { open: (name: string, alt: string) => `${name}: ${alt}. Open large`, count: (n: number, all: number) => `${n} of ${all}`, close: 'Close', previous: 'Previous', next: 'Next' };

export type Picture = { src: string; /** A larger file for the large view. */ large?: string; name: string; /** What the picture shows. */ alt: string };
export type GalleryProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The name of the list for a screen reader. */
  label: string;
  /** Each name one time. */
  pictures: readonly Picture[];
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

/* the arrow keys and a swipe follow the direction of the page */
const way = (e: Element) => getComputedStyle(e).direction === 'rtl' ? -1 : 1;

/** Small pictures. A press opens a large view, and the arrow keys or a swipe go to the next picture. When it closes, the focus is on the last picture that people saw. */
export function Gallery({ label, pictures, texts, className = '', ...rest }: GalleryProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), list = useRef<HTMLUListElement>(null), from = useRef<number>(undefined), seen = useRef(false);
  const [open, setOpen] = useState(false), [place, setPlace] = useState(0), all = pictures.length, at = Math.min(place, all - 1), now = pictures[at], shown = open && !!now;
  const dialog = useDialog(shown, () => setOpen(false)), go = (step: number) => setPlace((at + step + all) % all);

  useEffect(() => {
    if (seen.current && !shown) list.current?.querySelectorAll('button')[at]?.focus({ preventScroll: true });
    seen.current = shown;
  }, [shown, at]);

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    dialog.onKeyDown(e);
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    go((e.key === 'ArrowLeft' ? -1 : 1) * way(e.currentTarget));
  };

  return (
    <div {...rest} className={`kui-gallery ${className}`.trim()}>
      <div className="pg"><ul ref={list} aria-label={label}>{pictures.map((p, i) => <li key={p.name}><button type="button" aria-label={t.open(p.name, p.alt)} onClick={() => { setPlace(i); setOpen(true); }}><img src={p.src} alt="" /></button></li>)}</ul></div>
      <dialog className="ov" aria-labelledby={id} {...dialog} onKeyDown={onKeyDown}>
        {now && <div className="fv">
          <div className="tp"><b id={id}>{now.name}</b><span role="status"><span className="n">{t.count(at + 1, all)}</span><span className="vh">. {now.name}: {now.alt}</span></span><button type="button" className="cl" data-first onClick={() => setOpen(false)}>{t.close}</button></div>
          <img src={now.large ?? now.src} alt={now.alt} draggable={false} onPointerDown={e => { from.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerUp={e => { const moved = e.clientX - (from.current ?? e.clientX); from.current = undefined; if (Math.abs(moved) > 40) go((moved < 0 ? 1 : -1) * way(e.currentTarget)); }} />
          <div className="bt"><button type="button" onClick={() => go(-1)}>{t.previous}</button><button type="button" onClick={() => go(1)}>{t.next}</button></div>
        </div>}
      </dialog>
    </div>
  );
}
