// Results count for a cut list, from kindofui: https://kindofui.suryapratik.dev/patterns/cutlist
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './cutlist.css';

const TEXTS = { count: (shown: number, all: number) => `Showing ${shown} of ${all}`, more: (all: number) => `Show all ${all}`, less: (first: number) => `Show only ${first}` };

export type CutTableProps = Omit<ComponentProps<'div'>, 'children'> & {
  caption: ReactNode;
  columns: readonly string[];
  /** The rows that you have. The first cell names the row. */
  rows: readonly (readonly ReactNode[])[];
  /** How many rows there are in all. Leave it out when "rows" has all of them. */
  total?: number;
  /** How many rows show at the start. */
  first?: number;
  /** Loads the rows that are missing. It runs when "rows" is shorter than "total". */
  onLoadRest?: () => void;
  /** Your own words, for example (n, all) => `Showing ${n} of ${all} orders`. */
  texts?: Partial<typeof TEXTS>;
};

/** A table that says how much of the list is on the screen, with a way to see the rest. */
export function CutTable({ caption, columns, rows, total = rows.length, first = 4, onLoadRest, texts, className = '', ...rest }: CutTableProps) {
  const t = { ...TEXTS, ...texts };
  const [all, setAll] = useState(false);
  const shown = all ? rows : rows.slice(0, first);
  const press = () => { if (!all && rows.length < total) onLoadRest?.(); setAll(!all); };

  return (
    <div {...rest} className={`kui-cutlist ${className}`.trim()}>
      <table>
        <caption>{caption}</caption>
        <thead><tr>{columns.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{shown.map((r, i) => <tr key={i}>{r.map((c, k) => k ? <td key={k}>{c}</td> : <th key={k} scope="row">{c}</th>)}</tr>)}</tbody>
      </table>
      <div className="ft">
        <span role="status">{t.count(shown.length, total)}</span>
        {total > first && (rows.length > first || onLoadRest) && <button type="button" className="more" aria-expanded={all} onClick={press}>{all ? t.less(first) : t.more(total)}</button>}
      </div>
    </div>
  );
}
