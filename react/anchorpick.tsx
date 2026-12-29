// Anchor selector, from kindofui: https://kindofui.suryapratik.dev/patterns/anchorpick
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './anchorpick.css';

/** The nine places. Each one is also a value for "place-self" in CSS: first up or down, then left or right. */
export const PLACES = ['start start', 'start center', 'start end', 'center start', 'center center', 'center end', 'end start', 'end center', 'end end'] as const;
export type Place = (typeof PLACES)[number];

const NAMES = ['Top left', 'Top center', 'Top right', 'Middle left', 'Center', 'Middle right', 'Bottom left', 'Bottom center', 'Bottom right'];

export type AnchorPickerProps = Omit<ComponentProps<'div'>, 'defaultValue' | 'children'> & {
  /** What people place, for example "Place of the name". */
  label: ReactNode;
  /** Leave it out, and the component keeps the place itself. */
  value?: Place;
  defaultValue?: Place;
  onValueChange?: (place: Place) => void;
  /** The name of the field in a form. */
  name?: string;
  /** Nine names, row by row, for example for another language. */
  names?: readonly string[];
};

/** Nine radio buttons in three rows. One Tab stop. The up and down arrow keys move by a row. */
export function AnchorPicker({ label, value, defaultValue = 'center center', onValueChange, name, names = NAMES, className = '', ...rest }: AnchorPickerProps) {
  const own = useId(), [kept, setKept] = useState(defaultValue), now = value ?? kept;
  const set = (place: Place) => { if (value === undefined) setKept(place); onValueChange?.(place); };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>, i: number) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const x = i % 3, keys: Record<string, number> = { ArrowLeft: x ? i - 1 : i, ArrowRight: x < 2 ? i + 1 : i, ArrowUp: i > 2 ? i - 3 : i, ArrowDown: i < 6 ? i + 3 : i }, to = keys[e.key];
    if (to === undefined) return;
    e.preventDefault();
    if (to === i) return;
    set(PLACES[to]!);
    e.currentTarget.closest('.g')?.querySelectorAll('input')[to]?.focus();
  };

  return (
    <div {...rest} className={`kui-anchorpick ${className}`.trim()}>
      <fieldset>
        <legend>{label}</legend>
        <div className="g">{PLACES.map((place, i) => <label key={place}><input type="radio" name={name ?? own} value={place} aria-label={names[i]} checked={place === now} onChange={() => set(place)} onKeyDown={e => onKeyDown(e, i)} /><i /></label>)}</div>
        <span aria-hidden="true">{names[PLACES.indexOf(now)]}</span>
      </fieldset>
    </div>
  );
}
