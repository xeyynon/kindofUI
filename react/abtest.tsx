// A/B testing, from kindofui: https://kindofui.suryapratik.dev/patterns/abtest
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './abtest.css';

export type Version = {
  name: ReactNode;
  /** What people saw, for example the button. */
  preview?: ReactNode;
  visitors: number;
  /** How many of them did the thing that you count. */
  successes: number;
};

export type TestResult = {
  /** How much better B is than A, in percent of A. */
  lift: number;
  /** The two-sided p-value of a z-test for two shares. */
  p: number;
  winner: 'a' | 'b' | null;
};

/** The normal curve from -infinity to x (Abramowitz and Stegun 26.2.17, the error is under 0.0000001). */
function normal(x: number) {
  const t = 1 / (1 + .2316419 * Math.abs(x));
  const tail = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x > 0 ? 1 - tail : tail;
}

/** There is a winner when p is under the limit. Decide the number of visitors before the test starts, and look at the result once. */
export function compareVersions(a: Version, b: Version, limit = .05): TestResult {
  const ra = a.successes / a.visitors, rb = b.successes / b.visitors, all = (a.successes + b.successes) / (a.visitors + b.visitors);
  const error = Math.sqrt(all * (1 - all) * (1 / a.visitors + 1 / b.visitors));
  const p = error > 0 ? 2 * (1 - normal(Math.abs(rb - ra) / error)) : 1;
  return { lift: (rb / ra - 1) * 100, p, winner: p < limit ? (rb > ra ? 'b' : 'a') : null };
}

const words = ({ lift, p, winner }: TestResult): ReactNode => {
  const change = Number.isFinite(lift) ? <b>{lift < 0 ? '−' : '+'}{Math.abs(lift).toFixed(1)}% lift</b> : null;
  return <>{change}{change && ' · '}{winner ? `about ${Math.min(99, Math.floor((1 - p) * 100))}% confidence` : 'no clear winner'} (two-sided z-test)</>;
};

export type ABResultProps = Omit<ComponentProps<'div'>, 'children'> & {
  a: Version;
  b: Version;
  /** The p-value under which there is a winner. */
  limit?: number;
  winnerLabel?: ReactNode;
  visitorsLabel?: string;
  successesLabel?: string;
  /** Writes the number of visitors and successes. */
  format?: (n: number) => string;
  /** The line at the bottom. */
  say?: (result: TestResult) => ReactNode;
};

/** Two versions next to each other. It works out the shares, the lift and the winner from your numbers. */
export function ABResult({ a, b, limit = .05, winnerLabel = 'Winner', visitorsLabel = 'visitors', successesLabel = 'sign-ups', format = n => n.toLocaleString('en'), say = words, className = '', ...rest }: ABResultProps) {
  const result = compareVersions(a, b, limit), best = Math.max(a.successes / a.visitors, b.successes / b.visitors) || 1;

  return (
    <div {...rest} className={`kui-abtest ${className}`.trim()}>
      {([['a', a], ['b', b]] as const).map(([key, v]) => {
        const share = v.successes / v.visitors, won = result.winner === key;
        return (
          <div key={key} className={won ? 'vr win' : 'vr'}>
            <div className="hd3"><b>{v.name}</b>{won && <em>{winnerLabel}</em>}</div>
            {v.preview}
            <div className="mt3"><span>{format(v.visitors)} {visitorsLabel}</span><span>{format(v.successes)} {successesLabel}</span></div>
            <div className="cr2"><i style={{ width: `${share / best * 52}%` }} /><b>{(share * 100).toFixed(1)}%</b></div>
          </div>
        );
      })}
      <div className={result.winner ? 'res yes' : 'res'}>{say(result)}</div>
    </div>
  );
}
