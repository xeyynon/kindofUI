// Ratings & reviews, from kindofui: https://kindofui.suryapratik.dev/patterns/ratings
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './ratings.css';

const STARS = [1, 2, 3, 4, 5];

export type RatingSummaryProps = Omit<ComponentProps<'div'>, 'children'> & {
  average: number;
  /** For example "1,284 ratings". */
  note?: ReactNode;
  /** The share of each rating in percent, from 5 stars down to 1 star. */
  shares: readonly number[];
};

export function RatingSummary({ average, note, shares, className = '', ...rest }: RatingSummaryProps) {
  const full = Math.round(average);
  return (
    <div {...rest} className={`kui-ratings ${className}`.trim()}>
      <div className="sum">
        <b>{average.toFixed(1)}</b>
        <span className="st5" aria-hidden="true">{'★'.repeat(full)}{'☆'.repeat(5 - full)}</span>
        <small>{note}</small>
      </div>
      <div className="hist">
        {shares.map((share, i) => [
          <span key={`${i}-star`}>{5 - i}★</span>,
          <i key={`${i}-bar`}><b style={{ width: `${share}%` }} /></i>,
          <em key={`${i}-share`}>{share}%</em>
        ])}
      </div>
    </div>
  );
}

export type RatingInputProps = Omit<ComponentProps<'div'>, 'defaultValue' | 'children'> & {
  label: ReactNode;
  /** 1 to 5, and 0 for no rating. Leave it out, and the component keeps it itself. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (stars: number) => void;
  /** Shows under the stars. */
  message?: ReactNode;
  /** The name of the group of stars, for a screen reader. */
  groupLabel?: string;
  /** The name of each star, for a screen reader. */
  starLabel?: (stars: number) => string;
};

export function RatingInput({ label, value, defaultValue = 0, onValueChange, message, groupLabel = 'Your rating', starLabel = n => n === 1 ? '1 star' : `${n} stars`, className = '', ...rest }: RatingInputProps) {
  const [own, setOwn] = useState(defaultValue);
  const [preview, setPreview] = useState(0);
  const now = value ?? own;

  const pick = (stars: number) => {
    setPreview(0);
    if (value === undefined) setOwn(stars);
    onValueChange?.(stars);
  };

  return (
    <div {...rest} className={`kui-ratings ${className}`.trim()}>
      <div className="you">
        <span>{label}</span>
        <div className="stars" role="group" aria-label={groupLabel} onMouseLeave={() => setPreview(0)} onBlur={() => setPreview(0)}>
          {STARS.map(n => (
            <button key={n} type="button" aria-label={starLabel(n)} aria-pressed={n === now} className={n <= (preview || now) ? 'on' : undefined}
              onMouseEnter={() => setPreview(n)} onFocus={() => setPreview(n)} onClick={() => pick(n)}>★</button>
          ))}
        </div>
        <small role="status">{message}</small>
      </div>
    </div>
  );
}
