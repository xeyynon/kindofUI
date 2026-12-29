// Sortable data table, from kindofui: https://kindofui.suryapratik.dev/patterns/datatable
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './datatable.css';

export type Column<Row> = {
  id: string;
  label: ReactNode;
  /** The value to sort by. Numbers stand on the right, and the largest comes first. */
  value: (row: Row) => string | number;
  /** What the cell shows. Leave it out to show the value. */
  cell?: (row: Row) => ReactNode;
};

export type Sort = { column: string; direction: 'ascending' | 'descending' };

export type DataTableProps<Row> = Omit<ComponentProps<'div'>, 'children'> & {
  /** The name of the table, for a screen reader. */
  label: string;
  columns: readonly Column<Row>[];
  rows: readonly Row[];
  rowKey: (row: Row) => string | number;
  /** Leave it out, and the component keeps the order itself. */
  sort?: Sort | null;
  defaultSort?: Sort | null;
  onSortChange?: (sort: Sort) => void;
};

export function DataTable<Row>({ label, columns, rows, rowKey, sort, defaultSort = null, onSortChange, className = '', ...rest }: DataTableProps<Row>) {
  const [own, setOwn] = useState(defaultSort);
  const now = sort === undefined ? own : sort;

  const by = columns.find(c => c.id === now?.column);
  const turn = now?.direction === 'descending' ? -1 : 1;
  const sorted = !by ? rows : [...rows].sort((a, b) => {
    const x = by.value(a), y = by.value(b);
    return turn * (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y)));
  });

  const isNumber = (c: Column<Row>) => rows[0] !== undefined && typeof c.value(rows[0]) === 'number';
  const press = (c: Column<Row>) => {
    const down = now?.column === c.id ? now.direction === 'ascending' : isNumber(c);
    const next: Sort = { column: c.id, direction: down ? 'descending' : 'ascending' };
    if (sort === undefined) setOwn(next);
    onSortChange?.(next);
  };

  return (
    <div {...rest} className={`kui-datatable ${className}`.trim()}>
      <table aria-label={label}>
        <thead>
          <tr>
            {columns.map(c => (
              <th key={c.id} scope="col" className={isNumber(c) ? 'n' : undefined} aria-sort={now?.column === c.id ? now.direction : 'none'}>
                <button type="button" onClick={() => press(c)}>{c.label}</button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map(row => (
            <tr key={rowKey(row)}>
              {columns.map(c => <td key={c.id} className={isNumber(c) ? 'n' : undefined}>{c.cell ? c.cell(row) : c.value(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
