// None, unknown or not applicable, from kindofui: https://kindofui.suryapratik.dev/patterns/emptyreason
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, ReactNode } from 'react';
import './emptyreason.css';

/**
 * value: somebody asked, and this is the answer.
 * none: somebody asked, and there is nothing.
 * unknown: nobody knows yet. Say why.
 * notApplicable: the question does not fit. Say why.
 */
export type Answer = { value: ReactNode } | { none: true } | { unknown: string } | { notApplicable: string };

const TEXTS = { none: 'None', unknown: 'Unknown.', notApplicable: 'Not applicable.' };

export type AnswersTableProps = Omit<ComponentProps<'div'>, 'children'> & {
  caption: ReactNode;
  /** The names of the two columns. */
  columns: readonly [ReactNode, ReactNode];
  rows: readonly { name: string; answer: Answer }[];
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** A cell without a value says which kind of empty it is. */
export function AnswersTable({ caption, columns, rows, texts, className = '', ...rest }: AnswersTableProps) {
  const t = { ...TEXTS, ...texts };
  const words = (a: Answer) => 'value' in a ? a.value : 'none' in a ? t.none : 'unknown' in a ? `${t.unknown} ${a.unknown}` : `${t.notApplicable} ${a.notApplicable}`;
  return (
    <div {...rest} className={`kui-emptyreason ${className}`.trim()}>
      <table>
        <caption>{caption}</caption>
        <thead><tr><th scope="col">{columns[0]}</th><th scope="col">{columns[1]}</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.name}><th scope="row">{r.name}</th><td>{words(r.answer)}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
