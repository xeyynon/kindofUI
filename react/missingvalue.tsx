// Missing value, not zero, from kindofui: https://kindofui.suryapratik.dev/patterns/missingvalue
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, ReactNode } from 'react';
import './missingvalue.css';

/** A row has a value, or a reason why there is none. */
export type Reading = { name: string; value: number; reason?: undefined } | { name: string; value: null; /** For example "No reading. The sensor is off." */ reason: string };

export type ReadingsTableProps = Omit<ComponentProps<'div'>, 'children'> & {
  caption: ReactNode;
  /** The names of the two columns. */
  columns: readonly [ReactNode, ReactNode];
  rows: readonly Reading[];
  /** Writes a number, for example n => `${n.toFixed(1)} °C`. */
  format?: (value: number) => string;
};

/** A value that nobody measured is null, never 0. The table writes the reason in its place. */
export function ReadingsTable({ caption, columns, rows, format = String, className = '', ...rest }: ReadingsTableProps) {
  return (
    <div {...rest} className={`kui-missingvalue ${className}`.trim()}>
      <table>
        <caption>{caption}</caption>
        <thead><tr><th scope="col">{columns[0]}</th><th scope="col">{columns[1]}</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.name}><th scope="row">{r.name}</th><td>{r.value === null ? r.reason : format(r.value)}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
