// Estimated value, from kindofui: https://kindofui.suryapratik.dev/patterns/estimate
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, ReactNode } from 'react';
import './estimate.css';

/** An estimate says how you made it, and between which numbers the real value can be. */
export type MeasuredOrEstimated = { name: string; value: number; estimate?: { method: string; from: number; to: number } };

const TEXTS = { measured: 'Measured:', estimate: 'Estimate:', range: (from: string, to: string) => `Range: ${from} to ${to}.` };

export type EstimatesTableProps = Omit<ComponentProps<'div'>, 'children'> & {
  caption: ReactNode;
  /** The names of the two columns. */
  columns: readonly [ReactNode, ReactNode];
  rows: readonly MeasuredOrEstimated[];
  /** Goes after each value, for example "kWh". */
  unit?: string;
  /** Writes a number. */
  format?: (value: number) => string;
  /** Your own words, for example { measured: 'Meter read:' }. */
  texts?: Partial<typeof TEXTS>;
};

/** Each number says if somebody measured it. */
export function EstimatesTable({ caption, columns, rows, unit, format = String, texts, className = '', ...rest }: EstimatesTableProps) {
  const t = { ...TEXTS, ...texts };
  return (
    <div {...rest} className={`kui-estimate ${className}`.trim()}>
      <table>
        <caption>{caption}</caption>
        <thead><tr><th scope="col">{columns[0]}</th><th scope="col">{columns[1]}</th></tr></thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.name}>
              <th scope="row">{r.name}</th>
              <td>{r.estimate ? t.estimate : t.measured} {format(r.value)}{unit && `\u00a0${unit}`}{r.estimate && <small>{r.estimate.method} {t.range(format(r.estimate.from), format(r.estimate.to))}</small>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
