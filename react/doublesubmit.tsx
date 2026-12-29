// Double-submit protection, from kindofui: https://kindofui.suryapratik.dev/patterns/doublesubmit
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './doublesubmit.css';

export type SubmitOnceButtonProps = Omit<ComponentProps<'button'>, 'onClick' | 'disabled'> & {
  /**
   * Sends the request. More presses do nothing until it ends.
   * Send the key with it, so the server can drop a second copy. After an error the key stays the same, and after a success it is new.
   */
  onPress: (key: string) => Promise<void>;
  /** Runs when the request fails. Say what happened next to the button. */
  onFail?: (error: unknown) => void;
  /** Shows while the request runs. */
  pending: ReactNode;
  /** A status line that the eye does not see gets this text when the request worked, for example "Paid". It gets the pending text too. */
  done?: ReactNode;
};

/** A button that is safe to press twice. It keeps the focus while the request runs. */
export function SubmitOnceButton({ onPress, onFail, pending, done, children, className = '', ...rest }: SubmitOnceButtonProps) {
  const [busy, setBusy] = useState(false);
  const [worked, setWorked] = useState(false);
  const running = useRef(false); // the state is too late for two quick presses
  const key = useRef('');

  const press = async () => {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setWorked(false);
    key.current ||= crypto.randomUUID();
    try {
      await onPress(key.current);
      key.current = '';
      setWorked(true);
    } catch (error) {
      onFail?.(error);
    }
    running.current = false;
    setBusy(false);
  };

  return (
    <span className="kui-doublesubmit">
      <button type="button" {...rest} className={`act ${className}`.trim()} aria-disabled={busy || undefined} onClick={() => void press()}>{busy ? pending : children}</button>
      <span className="vh" role="status">{busy ? pending : worked && done}</span>
    </span>
  );
}
