// Banner, from kindofui: https://kindofui.suryapratik.dev/patterns/banner
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './banner.css';

const TEXTS = { close: 'Close the notice' };

export type BannerProps = ComponentProps<'div'> & {
  /** The name of the notice for a screen reader, for example "Library notice". */
  label: string;
  /** The words on the small button that brings the notice back. */
  reopen: string;
  /** What stands in the row below the notice, for example the name of your site. */
  header: ReactNode;
  /** Leave it out, and the component keeps this itself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** A notice over the page. When people close it, a small button in the header brings it back, and the focus goes there. */
export function Banner({ label, reopen, header, open, defaultOpen = true, onOpenChange, texts, children, className = '', ...rest }: BannerProps) {
  const t = { ...TEXTS, ...texts }, [kept, setKept] = useState(defaultOpen), shown = open ?? kept;
  const close = useRef<HTMLButtonElement>(null), back = useRef<HTMLButtonElement>(null), pressed = useRef(false);

  // The button that people pressed goes away, so the focus goes to the other one.
  useEffect(() => {
    if (pressed.current) (shown ? close : back).current?.focus();
    pressed.current = false;
  }, [shown]);

  const show = (next: boolean) => { pressed.current = true; if (open === undefined) setKept(next); onOpenChange?.(next); };

  return (
    <div {...rest} className={`kui-banner ${className}`.trim()}>
      {shown && <div className="bn" role="region" aria-label={label}>
        <div className="tx">{children}</div>
        <button type="button" className="x" ref={close} aria-label={t.close} onClick={() => show(false)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button>
      </div>}
      <div className="hd">{header}{!shown && <button type="button" className="nt" ref={back} onClick={() => show(true)}>{reopen}</button>}</div>
    </div>
  );
}
