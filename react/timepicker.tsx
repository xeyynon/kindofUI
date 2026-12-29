// Time picker, from kindofui: https://kindofui.suryapratik.dev/patterns/timepicker
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './timepicker.css';

const TEXTS = {
  list: 'Times', open: 'Show the times', wrong: 'Enter a time, such as 09:30 or 2 pm.',
  outside: (time: string, from: string, to: string) => `${time} is not possible. Choose a time from ${from} to ${to}.`
};

export type TimePickerProps = Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'size' | 'step'> & {
  label: ReactNode;
  hint?: ReactNode;
  /** The first and the last time, for example "08:00" and "18:00". */
  from?: string;
  to?: string;
  /** The minutes between two times in the list. People can type other times. */
  step?: number;
  /** A time such as "09:30", or null. Leave it out, and the component keeps the time itself. */
  value?: string | null;
  defaultValue?: string | null;
  /** Gets null when the field is empty or has no possible time. */
  onValueChange?: (time: string | null) => void;
  /** The line below the field for a good time, for example "See you at 09:30." */
  message?: (time: string) => ReactNode;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

const two = (n: number) => String(n).padStart(2, '0'), minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

/** Reads what people type: "9:30", "930", "9.30", "9h30", "17h", "2 pm". Gives "09:30" or null. */
function read(text: string) {
  const x = /^(\d{1,2})(?:[\s:.h]*(\d{2}))?\s*h?\s*(am|pm|a|p)?\.?$/i.exec(text.trim());
  if (!x) return null;
  const half = x[3]?.[0]?.toLowerCase(), hour = Number(x[1]), minute = Number(x[2] ?? 0);
  if (half && (hour < 1 || hour > 12)) return null;
  const h = half ? hour % 12 + (half === 'p' ? 12 : 0) : hour;
  return h < 24 && minute < 60 ? `${two(h)}:${two(minute)}` : null;
}

/** A text field with a list of usual times. The arrow keys go through the list, Enter takes a time, Escape closes the list. */
export function TimePicker({ label, hint, from = '00:00', to = '23:59', step = 30, value, defaultValue = null, onValueChange, message, texts, id, className = '', ...rest }: TimePickerProps) {
  const t = { ...TEXTS, ...texts }, own = useId(), field = id ?? own, input = useRef<HTMLInputElement>(null), list = useRef<HTMLUListElement>(null);
  const [text, setText] = useState(value ?? defaultValue ?? ''), [checked, setChecked] = useState(text), [shown, setShown] = useState<readonly string[]>([]), [at, setAt] = useState(-1), [seen, setSeen] = useState(value);
  if (value !== seen) { setSeen(value); if (value !== undefined && (value ?? '') !== (read(checked) ?? '')) { setText(value ?? ''); setChecked(value ?? ''); } }
  const times = Array.from({ length: Math.max(0, Math.floor((minutes(to) - minutes(from)) / step) + 1) }, (_, i) => { const m = minutes(from) + i * step; return `${two(Math.floor(m / 60))}:${two(m % 60)}`; });
  const judge = (words: string) => {
    const time = read(words), outside = !!time && (time < from || time > to);
    if (!words.trim() && !rest.required) return { time: null, bad: false, say: null };
    return !time ? { time: null, bad: true, say: t.wrong } : outside ? { time: null, bad: true, say: t.outside(time, from, to) } : { time, bad: false, say: message?.(time) };
  };
  const now = judge(checked), open = shown.length > 0;

  useEffect(() => { const box = list.current, row = box?.children[at] as HTMLElement | undefined; if (box && row) box.scrollTop = row.offsetTop - 50; }, [at, shown]);

  const show = (words?: string) => {
    const digits = words?.replace(/\D/g, ''), hit = digits ? times.filter(x => x.replace(':', '').startsWith(digits) || x.replace(':', '').startsWith(`0${digits}`)) : times;
    setShown(hit);
    setAt(words === undefined ? hit.indexOf(read(text) ?? '') : -1);
  };
  const close = () => { setShown([]); setAt(-1); };
  const done = (words: string) => { close(); setText(read(words) ?? words); setChecked(words); const next = judge(words).time; if (next !== now.time) onValueChange?.(next); };
  const onKeyDown = (e: KeyboardEvent) => {
    const n = shown.length;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!open) show(); else setAt(e.key === 'ArrowDown' ? (at + 1) % n : at <= 0 ? n - 1 : at - 1); }
    else if (e.key === 'Enter') { if (open || text !== checked) e.preventDefault(); done(shown[at] ?? text); }
    else if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); close(); }
  };

  return (
    <div className={`kui-timepicker ${className}`.trim()}>
      <label htmlFor={field}>{label}</label>
      {hint && <p className="hi" id={`${field}-h`}>{hint}</p>}
      <div className={now.bad ? 'f bad' : 'f'}>
        <input {...rest} id={field} ref={input} role="combobox" aria-expanded={open} aria-controls={`${field}-l`} aria-autocomplete="list" aria-activedescendant={at < 0 ? undefined : `${field}-${at}`} aria-invalid={now.bad || undefined} aria-describedby={`${hint ? `${field}-h ` : ''}${field}-m`} autoComplete="off" value={text}
          onChange={e => { setText(e.target.value); show(e.target.value); }} onBlur={() => done(text)} onKeyDown={onKeyDown} />
        <button type="button" className="op" tabIndex={-1} aria-label={t.open} onMouseDown={e => e.preventDefault()} onClick={() => { if (open) close(); else { input.current?.focus(); show(); } }}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 5.5V10l3 2M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
        <ul role="listbox" id={`${field}-l`} ref={list} aria-label={t.list} hidden={!open} onMouseDown={e => e.preventDefault()}>{shown.map((x, i) => <li key={x} id={`${field}-${i}`} role="option" aria-selected={i === at} onClick={() => done(x)}>{x}</li>)}</ul>
      </div>
      <p className="m" id={`${field}-m`} role="status">{now.say}</p>
    </div>
  );
}
