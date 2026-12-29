// Color-blind safe design, from kindofui: https://kindofui.suryapratik.dev/patterns/colorblind
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps } from 'react';
import './colorblind.css';

export type GainLossChartProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** What the bars show. A screen reader says it, and then every value. */
  label: string;
  /** A value under 0 is a loss. */
  data: readonly { label: string; value: number }[];
  /** Writes a value on the page, for example with a currency. */
  format?: (value: number) => string;
};

const signed = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);

/** Gains and losses that people can read without colour: blue and orange, a pattern on each loss, and the number with its sign. */
export function GainLossChart({ label, data, format = signed, className = '', ...rest }: GainLossChartProps) {
  const top = Math.max(...data.map(d => Math.abs(d.value)), 0) || 1;

  return (
    <div {...rest} className={`kui-colorblind ${className}`.trim()}>
      <div className="ch" role="img" aria-label={`${label}: ${data.map(d => `${d.label} ${format(d.value)}`).join(', ')}`}>
        {data.map(d => (
          <i key={d.label} className={d.value < 0 ? 'loss' : 'gain'} title={`${d.label}: ${format(d.value)}`} style={{ height: `${Math.abs(d.value) / top * 100}%` }}><em>{format(d.value)}</em></i>
        ))}
      </div>
    </div>
  );
}
