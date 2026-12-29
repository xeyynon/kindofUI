// Approve before the AI acts, from kindofui: https://kindofui.suryapratik.dev/patterns/approve
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './approve.css';

export type ApprovePanelProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  /** The question, for example "Send this email?" */
  title: ReactNode;
  /** The exact action: what, for whom, and what cannot go back. */
  details: readonly { label: ReactNode; value: ReactNode }[];
  /** Repeat the action and the number, for example "Send to 214 customers". */
  yes: string;
  no: string;
  /** While it returns a promise, the buttons do nothing. */
  onApprove: () => void | Promise<void>;
  onReject: () => void;
  /** Something looks wrong, for example "This list has every customer, not only late orders." */
  warning?: string;
  /** The panel takes the focus when it appears. The focus never goes to the button that acts. */
  takeFocus?: boolean;
};

/** The assistant stops and asks before it does something that matters. */
export function ApprovePanel({ title, details, yes, no, onApprove, onReject, warning, takeFocus = true, className = '', ...rest }: ApprovePanelProps) {
  const id = useId();
  const heading = useRef<HTMLParagraphElement>(null), running = useRef(false);
  const [busy, setBusy] = useState(false);
  const focus = useRef(takeFocus);

  useEffect(() => { if (focus.current) heading.current?.focus({ preventScroll: true }); }, []);

  const approve = async () => {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    try { await onApprove(); } finally { running.current = false; setBusy(false); }
  };

  return (
    <div {...rest} className={`kui-approve ${className}`.trim()}>
      <div className="pn" role="group" aria-labelledby={id} aria-busy={busy}>
        <p className="t" id={id} ref={heading} tabIndex={-1}>{title}</p>
        <dl>{details.map((d, i) => [<dt key={i}>{d.label}</dt>, <dd key={`${i}-v`}>{d.value}</dd>])}</dl>
        <div className="row">
          <button type="button" className="b" aria-disabled={busy} onClick={() => { if (!running.current) onReject(); }}>{no}</button>
          <button type="button" className="b p" aria-disabled={busy} onClick={() => void approve()}>{yes}</button>
        </div>
      </div>
      <p className={warning ? 'st err' : 'st'} role="status">{warning}</p>
    </div>
  );
}
