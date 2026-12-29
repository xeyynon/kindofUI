// Table total, from kindofui: https://kindofui.suryapratik.dev/patterns/tabletotal
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, ReactNode } from 'react';
import './tabletotal.css';

export type TotalsTableProps = Omit<ComponentProps<'div'>, 'children'> & {
  caption: ReactNode;
  /** The names of the two columns. */
  columns: readonly [ReactNode, ReactNode];
  /** The rows on the screen, after the filter. */
  rows: readonly { name: string; value: number }[];
  /** Names the total of the rows on the screen, for example "These 3 stores". The table adds it up. */
  shown: ReactNode;
  /** The total of everything. Say what it counts, for example "All 8 stores, all areas". */
  all?: { name: ReactNode; value: number };
  /** Writes a number, for example as money. */
  format?: (value: number) => string;
};

/** Each total says what it adds up. */
export function TotalsTable({ caption, columns, rows, shown, all, format = String, className = '', ...rest }: TotalsTableProps) {
  return (
    <div {...rest} className={`kui-tabletotal ${className}`.trim()}>
      <table>
        <caption>{caption}</caption>
        <thead><tr><th scope="col">{columns[0]}</th><th scope="col">{columns[1]}</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.name}><th scope="row">{r.name}</th><td>{format(r.value)}</td></tr>)}</tbody>
        <tfoot>
          <tr><th scope="row">{shown}</th><td>{format(rows.reduce((sum, r) => sum + r.value, 0))}</td></tr>
          {all && <tr><th scope="row">{all.name}</th><td>{format(all.value)}</td></tr>}
        </tfoot>
      </table>
    </div>
  );
}
