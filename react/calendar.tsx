// Calendar view, from kindofui: https://kindofui.suryapratik.dev/patterns/calendar
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent } from 'react';
import './calendar.css';

const TEXTS = { previous: 'Previous month', next: 'Next month', nothing: 'Nothing planned', events: (n: number) => `${n} ${n === 1 ? 'event' : 'events'}`, /** The short name of a day of the week. */ day: (name: string) => name.slice(0, 2) };

export type CalendarEvent = { name: string; /** For example "18:30". */ time?: string };
export type EventCalendarProps = Omit<ComponentProps<'div'>, 'defaultValue' | 'children'> & {
  /** Gives the events of one day, in their order. */
  events: (day: Date) => readonly CalendarEvent[];
  /** The chosen day. Leave both out, and the calendar starts today. Give one when a server draws the page, because its day can be another one. */
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (day: Date) => void;
  /** The first day of the week: 1 is Monday, 0 is Sunday, 6 is Saturday. */
  weekStart?: 0 | 1 | 6;
  /** For the names of the days and months. */
  locale?: string;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

const plus = (d: Date, days: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);
/** The same day in another month. The 31st becomes the last day of a shorter month. */
const month = (d: Date, months: number) => { const last = new Date(d.getFullYear(), d.getMonth() + months + 1, 0); return new Date(last.getFullYear(), last.getMonth(), Math.min(d.getDate(), last.getDate())); };

/** A month with a mark on each day that has events, and the events of the chosen day. The arrow keys, Home, End, Page Up and Page Down go through the days. */
export function EventCalendar({ events, value, defaultValue, onValueChange, weekStart = 1, locale = 'en-GB', texts, className = '', ...rest }: EventCalendarProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), body = useRef<HTMLTableSectionElement>(null), move = useRef(false), [today, setToday] = useState('');
  const [kept, setKept] = useState(() => defaultValue ?? new Date()), day = value ?? kept, y = day.getFullYear(), m = day.getMonth();
  const inWeek = (d: Date) => (d.getDay() - weekStart + 7) % 7, gap = inWeek(new Date(y, m, 1)), count = new Date(y, m + 1, 0).getDate();
  const write = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(locale, o), full = (d: Date) => write(d, { weekday: 'long', day: 'numeric', month: 'long' });
  const go = (next: Date, focus = false) => { move.current = focus; if (!value) setKept(next); onValueChange?.(next); };

  // The server can be in another time zone, so only the browser marks today.
  useEffect(() => setToday(new Date().toDateString()), []);
  useEffect(() => { if (move.current) body.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus({ preventScroll: true }); move.current = false; }, [day]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const page = e.shiftKey ? 12 : 1, keys: Record<string, () => Date> = {
      ArrowLeft: () => plus(day, -1), ArrowRight: () => plus(day, 1), ArrowUp: () => plus(day, -7), ArrowDown: () => plus(day, 7),
      Home: () => plus(day, -inWeek(day)), End: () => plus(day, 6 - inWeek(day)), PageUp: () => month(day, -page), PageDown: () => month(day, page)
    }, to = keys[e.key];
    if (!to) return;
    e.preventDefault();
    go(to(), true);
  };
  const cell = (n: number) => {
    if (n < 1 || n > count) return <td key={n} />;
    const d = new Date(y, m, n), on = n === day.getDate(), all = events(d).length;
    return <td key={n} tabIndex={on ? 0 : -1} aria-selected={on} aria-label={full(d) + (all ? `, ${t.events(all)}` : '')} aria-current={d.toDateString() === today ? 'date' : undefined} onClick={() => go(d, true)}>{n}{all > 0 && <i />}</td>;
  };
  const plans = events(day), arrow = (name: string, path: string, way: number) => <button type="button" aria-label={name} onClick={() => go(month(day, way))}><svg viewBox="0 0 16 16" aria-hidden="true"><path d={path} fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></button>;

  return (
    <div {...rest} className={`kui-calendar ${className}`.trim()}>
      <div className="mo">
        <div className="hd"><b id={id} aria-live="polite">{write(day, { month: 'long', year: 'numeric' })}</b>{arrow(t.previous, 'M10 3 5 8l5 5', -1)}{arrow(t.next, 'm6 3 5 5-5 5', 1)}</div>
        <table role="grid" aria-labelledby={id}>
          <thead><tr>{[0, 1, 2, 3, 4, 5, 6].map(i => { const name = write(new Date(2024, 0, 7 + weekStart + i), { weekday: 'long' }); return <th key={i} abbr={name}>{t.day(name)}</th>; })}</tr></thead>
          <tbody ref={body} onKeyDown={onKeyDown}>{Array.from({ length: Math.ceil((gap + count) / 7) }, (_, w) => <tr key={w}>{[1, 2, 3, 4, 5, 6, 7].map(i => cell(w * 7 + i - gap))}</tr>)}</tbody>
        </table>
      </div>
      <div className="ag"><b>{full(day)}</b><ul>{plans.length ? plans.map((p, i) => <li key={i}>{p.time && <time>{p.time}</time>}<span>{p.name}</span></li>) : <li><span>{t.nothing}</span></li>}</ul></div>
    </div>
  );
}
