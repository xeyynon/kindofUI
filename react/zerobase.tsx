// Bar chart from zero, from kindofui: https://kindofui.suryapratik.dev/patterns/zerobase
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './zerobase.css';

export type BarsFromZeroProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** The change in words, for example "Up 7% since September". */
  note?: ReactNode;
  /** Values of 0 or more. */
  bars: readonly { label: string; value: number }[];
  /** The top of the axis. Leave it out, and the chart takes the next round number. The bottom is always 0. */
  max?: number;
  /** Writes a number. */
  format?: (value: number) => string;
  /** What a screen reader says about the axis. */
  axisText?: (max: string) => string;
};

const round = (n: number) => { const step = 10 ** Math.floor(Math.log10(n)); return Math.ceil(n / step) * step; };

/** People compare the lengths of the bars, so the axis starts at zero. */
export function BarsFromZero({ title, note, bars, max, format = String, axisText = m => `The axis goes from 0 to ${m}.`, style, className = '', ...rest }: BarsFromZeroProps) {
  const most = Math.max(...bars.map(b => b.value), 0), top = Math.max(max ?? 0, most > 0 && (max ?? 0) < most ? round(most) : 0) || 1;
  return (
    <div {...rest} className={`kui-zerobase ${className}`.trim()} style={{ '--a': 0, '--b': top, ...style } as CSSProperties}>
      <p className="cp">{title}{note && <span>{note}</span>}</p>
      <div className="ch">
        <p className="vh">{axisText(format(top))}</p>
        <div className="ax" aria-hidden="true"><span>{format(top)}</span><span>{format(0)}</span></div>
        <ol>{bars.map(b => <li key={b.label} style={{ '--v': b.value } as CSSProperties}><b>{format(b.value)}</b><i /><span>{b.label}</span></li>)}</ol>
      </div>
    </div>
  );
}
