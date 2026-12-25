// Date picker, from kindofui: https://kindofui.vercel.app/patterns/datepicker
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './datepicker.css';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const two = (n: number) => String(n).padStart(2, '0');
const plus = (d: Date, days: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);
const same = (a: Date | null, b: Date) => a !== null && a.toDateString() === b.toDateString();

/** 31 January and one month is the last day of February. */
function plusMonths(d: Date, months: number) {
  const last = new Date(d.getFullYear(), d.getMonth() + months + 1, 0);
  return new Date(last.getFullYear(), last.getMonth(), Math.min(d.getDate(), last.getDate()));
}

/** 05/03/2027 */
export const shortDate = (d: Date) => `${two(d.getDate())}/${two(d.getMonth() + 1)}/${d.getFullYear()}`;
/** Friday 5 March 2027 */
export const longDate = (d: Date) => `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

/** Reads "5/3/2027", "05-03-2027" and "5 mar 2027". The day comes first. */
function readDate(text: string): Date | null {
  const [, day = '', month = '', year = ''] = /^(\d{1,2})[\s/.-]+(\d{1,2}|[a-z]{3,9})[\s/.-]+(\d{4})$/.exec(text.trim().toLowerCase()) ?? [];
  if (!day) return null;
  const m = /\d/.test(month) ? Number(month) - 1 : MONTHS.findIndex(x => x.toLowerCase().startsWith(month));
  const d = new Date(Number(year), m, Number(day));
  return m >= 0 && d.getMonth() === m && d.getDate() === Number(day) ? d : null;
}

/** The other attributes of an <input> work here too: name, required, ref. */
export type DatePickerProps = Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'type'> & {
  label: ReactNode;
  /** Leave it out, and the component keeps the date itself. */
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date | null) => void;
  /** Says why a day cannot be picked. Return nothing when the day is fine. */
  refuse?: (date: Date) => string | undefined;
  /** Shows under the field while there is no date. */
  hint?: ReactNode;
  /** Shows under the field when there is a date. */
  message?: (date: Date) => ReactNode;
};

export function DatePicker({ label, value, defaultValue = null, onValueChange, refuse, hint, message, id, className = '', ...rest }: DatePickerProps) {
  const own = useId();
  const field = id ?? own;
  const [kept, setKept] = useState(defaultValue);
  const now = value === undefined ? kept : value;
  // The text while somebody types, and the reason when it is not a date that we can take.
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState('');
  // The day that has the focus in the calendar. The calendar is open when there is one.
  const [day, setDay] = useState<Date | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  const open = day !== null;

  useEffect(() => {
    if (!day || !moveFocus.current) return;
    moveFocus.current = false;
    dialog.current?.querySelector<HTMLElement>('td[tabindex="0"]')?.focus({ preventScroll: true });
  }, [day]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (e.target instanceof Node && !dialog.current?.contains(e.target) && !button.current?.contains(e.target)) setDay(null);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const set = (next: Date | null) => {
    if (next ? same(now, next) : !now) return;
    if (value === undefined) setKept(next);
    onValueChange?.(next);
  };

  /** Checks the text when the person leaves the field or presses Enter. */
  const check = () => {
    if (draft === null) return;
    const date = readDate(draft);
    const why = !draft.trim() ? '' : date ? refuse?.(date) ?? '' : 'Enter a real date: day, month and year.';
    setError(why);
    if (!why) setDraft(null);
    set(why ? null : date);
  };

  const goTo = (next: Date) => { moveFocus.current = true; setDay(new Date(next)); };
  const close = () => { setDay(null); button.current?.focus(); };
  const pick = (date: Date) => {
    if (refuse?.(date)) { goTo(date); return; }
    set(date); setDraft(null); setError(''); close();
  };

  const onDialogKey = (e: KeyboardEvent) => {
    if (!day) return;
    const stop = () => { e.preventDefault(); e.stopPropagation(); };
    if (e.key === 'Escape') { stop(); close(); return; }
    if (e.key === 'Tab') {
      // The focus stays in the dialog.
      const all = [...(dialog.current?.querySelectorAll<HTMLElement>('button, td[tabindex="0"]') ?? [])];
      const i = all.findIndex(x => x === document.activeElement);
      stop(); all[(i + (e.shiftKey ? all.length - 1 : 1)) % all.length]?.focus();
      return;
    }
    if (!(e.target instanceof HTMLTableCellElement) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter' || e.key === ' ') { stop(); pick(day); return; }
    const weekday = (day.getDay() + 6) % 7, months = e.shiftKey ? 12 : 1;
    const moves: Record<string, Date> = {
      ArrowLeft: plus(day, -1), ArrowRight: plus(day, 1), ArrowUp: plus(day, -7), ArrowDown: plus(day, 7),
      Home: plus(day, -weekday), End: plus(day, 6 - weekday), PageUp: plusMonths(day, -months), PageDown: plusMonths(day, months)
    };
    const next = moves[e.key];
    if (next) { stop(); goTo(next); }
  };

  return (
    <div className={`kui-datepicker ${className}`.trim()}>
      <label htmlFor={field}>{label}</label>
      <div className={error ? 'f bad' : 'f'}>
        <input {...rest} id={field} autoComplete="off" value={draft ?? (now ? shortDate(now) : '')} aria-invalid={error ? true : undefined} aria-describedby={`${field}-m`}
          onChange={e => setDraft(e.target.value)} onBlur={e => { check(); rest.onBlur?.(e); }}
          onKeyDown={e => { if (e.key === 'Enter') check(); rest.onKeyDown?.(e); }} />
        <button ref={button} type="button" className="op" aria-haspopup="dialog" aria-expanded={open} aria-label={now ? `Change date, ${longDate(now)}` : 'Choose a date'}
          onClick={() => { if (day) close(); else goTo(now ?? new Date()); }}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 5h13v11.5h-13zM3.5 8.5h13M7 3v3.5M13 3v3.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        </button>
      </div>
      <p className="m" id={`${field}-m`} role="status">{error || (now && message ? message(now) : hint)}</p>

      {day && (
        <div ref={dialog} className="dlg" role="dialog" aria-modal="true" aria-label="Choose a date" onKeyDown={onDialogKey}>
          <div className="hd">
            <button type="button" aria-label="Previous month" onClick={() => setDay(plusMonths(day, -1))}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </button>
            <b id={`${field}-t`} aria-live="polite">{MONTHS[day.getMonth()]} {day.getFullYear()}</b>
            <button type="button" aria-label="Next month" onClick={() => setDay(plusMonths(day, 1))}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </button>
            <button type="button" className="cl" onClick={close}>Close</button>
          </div>
          <table role="grid" aria-labelledby={`${field}-t`}>
            <thead><tr>{WEEK.map(d => <th key={d} abbr={d}>{d.slice(0, 2)}</th>)}</tr></thead>
            <tbody>
              {weeksOf(day).map((week, w) => (
                <tr key={w}>
                  {week.map((d, i) => d
                    ? <td key={i} tabIndex={same(day, d) ? 0 : -1} aria-selected={same(now, d) || undefined} aria-current={same(new Date(), d) ? 'date' : undefined} aria-label={longDate(d)}
                        aria-disabled={refuse?.(d) ? true : undefined} onClick={() => pick(d)}>{d.getDate()}</td>
                    : <td key={i} />)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/** The weeks of the month, Monday first. A place without a day is null. */
function weeksOf(day: Date): (Date | null)[][] {
  const first = new Date(day.getFullYear(), day.getMonth(), 1), gap = (first.getDay() + 6) % 7;
  const count = new Date(day.getFullYear(), day.getMonth() + 1, 0).getDate();
  return Array.from({ length: Math.ceil((gap + count) / 7) }, (_, w) =>
    Array.from({ length: 7 }, (_, i) => { const n = w * 7 + i - gap; return n >= 0 && n < count ? plus(first, n) : null; }));
}
