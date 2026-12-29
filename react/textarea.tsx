// Textarea, from kindofui: https://kindofui.suryapratik.dev/patterns/textarea
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './textarea.css';

const TEXTS = {
  left: (n: number) => `${n} ${n === 1 ? 'character' : 'characters'} left`,
  over: (n: number) => `${n} ${n === 1 ? 'character' : 'characters'} too many`
};

export type TextareaProps = Omit<ComponentProps<'textarea'>, 'value' | 'defaultValue' | 'maxLength' | 'children'> & {
  label: ReactNode;
  /** Leave it out, and the component keeps the text itself. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (text: string) => void;
  /** The most characters. The field keeps longer text and says how much to remove, so check it again when the form is sent. */
  max?: number;
  /** What is wrong, for example "Make the text shorter." */
  error?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Grows with the text up to a limit (max-height in the CSS), and then it scrolls. */
export function Textarea({ label, value, defaultValue = '', onValueChange, max, error, texts, id, onChange, rows = 3, className = '', ...rest }: TextareaProps) {
  const t = { ...TEXTS, ...texts };
  const own = useId();
  const field = id ?? own;
  const [kept, setKept] = useState(defaultValue);
  const [said, setSaid] = useState('');
  const text = value ?? kept;
  const box = useRef<HTMLTextAreaElement>(null);
  const left = (max ?? 0) - text.length;
  const count = max === undefined ? '' : left < 0 ? t.over(-left) : t.left(left);

  const grow = () => {
    const b = box.current;
    if (!b || !b.offsetWidth) return;
    b.style.height = 'auto';
    b.style.height = `${b.scrollHeight + b.offsetHeight - b.clientHeight}px`;
  };
  useLayoutEffect(grow, [text]);
  useEffect(() => {
    let width = 0;
    const watch = new ResizeObserver(([b]) => { if (b && b.contentRect.width !== width) { width = b.contentRect.width; grow(); } });
    if (box.current) watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  // A screen reader hears the count after a pause, and not on each letter.
  const first = useRef(count);
  useEffect(() => {
    if (count === first.current) return;
    first.current = '';
    const timer = setTimeout(() => setSaid(count), 1000);
    return () => clearTimeout(timer);
  }, [count]);

  return (
    <div className={`kui-textarea ${error || (max !== undefined && left < 0) ? 'bad' : ''} ${className}`.trim()}>
      <label htmlFor={field}>{label}</label>
      <textarea {...rest} ref={box} id={field} rows={rows} value={text} aria-invalid={error ? true : undefined} aria-describedby={`${field}-c ${field}-e`}
        onChange={e => { onChange?.(e); if (value === undefined) setKept(e.target.value); onValueChange?.(e.target.value); }} />
      <div className="cn"><p className="er" id={`${field}-e`} role="alert">{error}</p><p className="ct" id={`${field}-c`}>{count}</p></div>
      <p className="sr" role="status">{said}</p>
    </div>
  );
}
