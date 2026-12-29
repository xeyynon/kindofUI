// Percentage with its base, from kindofui: https://kindofui.suryapratik.dev/patterns/smallbase
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './smallbase.css';

const TEXTS = { base: (yes: number, of: number) => `${yes} of ${of} people`, few: 'Too few.', nobody: 'Nobody answered.' };

export type SharesTableProps = Omit<ComponentProps<'div'>, 'children'> & {
  caption: ReactNode;
  /** The names of the two columns. */
  columns: readonly [ReactNode, ReactNode];
  /** The counts. The table works out the percentage. */
  rows: readonly { name: string; yes: number; of: number }[];
  /** With fewer answers than this, the table says that they are too few. */
  few?: number;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Each percentage stands next to the number of people behind it. */
export function SharesTable({ caption, columns, rows, few = 30, texts, className = '', ...rest }: SharesTableProps) {
  const t = { ...TEXTS, ...texts };
  return (
    <div {...rest} className={`kui-smallbase ${className}`.trim()}>
      <table>
        <caption>{caption}</caption>
        <thead><tr><th scope="col">{columns[0]}</th><th scope="col">{columns[1]}</th></tr></thead>
        <tbody>
          {rows.map(r => {
            const share = `${Math.round(r.yes / r.of * 100)}%`;
            return (
              <tr key={r.name}>
                <th scope="row">{r.name}{r.of > 0 && <small>{t.base(r.yes, r.of)}{r.of < few && `. ${t.few}`}</small>}</th>
                <td>{r.of > 0 ? <>{share}<i className="br" style={{ '--p': share } as CSSProperties} /></> : t.nobody}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
