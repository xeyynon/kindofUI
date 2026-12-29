// Tool call with input and result, from kindofui: https://kindofui.suryapratik.dev/patterns/toolcall
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './toolcall.css';

export type ToolCallProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The tool and its state, for example "Looking up parcel KB-2071" and then "Looked up parcel KB-2071". */
  line: string;
  /** What the line opens to: which tool, what was sent, what came back. */
  details: readonly { label: string; value: ReactNode; /** The value is code. */ code?: boolean }[];
  /** The tool did not answer. Then the answer must not guess. */
  failed?: boolean;
  /** Leave it out, and the component opens and closes itself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** What a screen reader says when it changes, for example the answer. Leave it out, and it says the line. */
  announce?: string;
  /** The answer that the assistant made from the result. */
  children?: ReactNode;
};

/** One line in the chat for a tool that the assistant used. */
export function ToolCall({ line, details, failed = false, open, defaultOpen = false, onOpenChange, announce, children, className = '', ...rest }: ToolCallProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultOpen);
  const now = open ?? own;

  return (
    <div {...rest} className={`kui-toolcall ${className}`.trim()}>
      <button type="button" className={failed ? 'tg err' : 'tg'} aria-expanded={now} aria-controls={id} onClick={() => { if (open === undefined) setOwn(!now); onOpenChange?.(!now); }}>
        <span>{line}</span>
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      <dl id={id} hidden={!now}>{details.map(d => [<dt key={d.label}>{d.label}</dt>, <dd key={`${d.label}-v`}>{d.code ? <code>{d.value}</code> : d.value}</dd>])}</dl>
      {children && <p className="tx">{children}</p>}
      <p className="vh" role="status">{announce ?? line}</p>
    </div>
  );
}
