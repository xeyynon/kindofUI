// Funnel chart, from kindofui: https://kindofui.suryapratik.dev/patterns/funnel
// SPDX-License-Identifier: MIT-0
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './funnel.css';

const TEXTS = {
  lost: (count: string, things: string, percent: number) => `${count} ${things} stopped before this step, ${percent}%`,
  more: (count: string, things: string) => `${count} more ${things} than at the step before`
};

/** A number that nobody knows is null, never 0. */
export type FunnelStep = { label: string; value: number | null };
/** The step that loses the largest share. "kept" is the last step as a part of the first one, from 0 to 1. */
export type LargestLoss = { from: string; to: string; share: number; kept: number | null };

export type FunnelChartProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. The function gets the largest loss, or null when there is no loss. */
  finding?: ReactNode | ((loss: LargestLoss | null) => ReactNode);
  /** Your own fields above the chart. */
  controls?: ReactNode;
  /** From the first step to the last. Numbers of 0 or more. */
  steps: readonly FunnelStep[];
  /** What you count, for example "people". */
  things?: string;
  format?: (value: number) => string;
  /** The words for a value of null. */
  missing?: string;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** All bars start on one line, so people compare their lengths. The step with the largest loss has a color and a bold line of text. */
export function FunnelChart({ title, note, finding, controls, steps, things = 'people', format = n => n.toLocaleString('en'), missing = 'No value', texts, className = '', ...rest }: FunnelChartProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), top = Math.max(0, ...steps.map(s => s.value ?? 0)) || 1;
  // A loss needs two numbers that stand next to each other.
  const rows = steps.map((s, i) => { const before = steps[i - 1]?.value ?? null; return { ...s, before, share: s.value !== null && before ? 1 - s.value / before : 0 }; });
  const largest = rows.reduce((a, r, i) => r.share > (rows[a]?.share ?? 0) ? i : a, -1), main = rows[largest], first = steps[0]?.value, last = steps.at(-1)?.value;
  const loss = main ? { from: steps[largest - 1]?.label ?? '', to: main.label, share: main.share, kept: first && last != null ? last / first : null } : null;

  return (
    <div {...rest} className={`kui-funnel ${className}`.trim()}>
      {controls}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      <ol className="fn" aria-labelledby={id}>
        {rows.map((r, i) => (
          <li key={r.label} className={i === largest ? 'big' : undefined}>
            <span>{r.label}</span><b className={r.value === null ? 'no' : undefined}>{r.value === null ? missing : format(r.value)}</b>
            <span className="t">{r.value !== null && <i style={{ width: `${Math.max(r.value, 0) / top * 100}%` }} />}</span>
            {r.value !== null && r.before !== null && <small>{r.value > r.before ? t.more(format(r.value - r.before), things) : t.lost(format(r.before - r.value), things, Math.round(r.share * 100))}</small>}
          </li>))}
      </ol>
      {finding && <p className="say" role="status">{typeof finding === 'function' ? finding(loss) : finding}</p>}
    </div>
  );
}
