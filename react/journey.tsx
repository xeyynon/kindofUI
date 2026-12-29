// Customer journey map, from kindofui: https://kindofui.suryapratik.dev/patterns/journey
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './journey.css';

export type JourneyStage = {
  name: string;
  doing: ReactNode;
  /** One word for the feeling. */
  feeling: ReactNode;
  /** The place of the feeling on the line: 0 is very bad, 100 is very good. */
  mood: number;
  pain?: ReactNode;
  idea?: ReactNode;
};

const rows = { stage: 'Stage', doing: 'Doing', feeling: 'Feeling', pain: 'Pain', idea: 'Idea' };

export type JourneyMapProps = Omit<ComponentProps<'div'>, 'children'> & {
  label: string;
  stages: readonly JourneyStage[];
  /** The names of the five rows. */
  rowNames?: typeof rows;
};

/** What a customer does, feels and misses in each stage. On a small screen, the map scrolls to the side. */
export function JourneyMap({ label, stages, rowNames = rows, className = '', ...rest }: JourneyMapProps) {
  const n = stages.length, x = (i: number) => (i + .5) / n * 100, y = (s: JourneyStage) => 100 - Math.max(0, Math.min(100, s.mood));

  return (
    <div {...rest} role="region" aria-label={label} tabIndex={0} className={`kui-journey ${className}`.trim()}>
      <div className="g5" role="table" aria-label={label} style={{ gridTemplateColumns: `46px repeat(${n}, minmax(54px, 1fr))` }}>
        <div role="row"><span className="rl" role="columnheader">{rowNames.stage}</span>{stages.map(s => <span key={s.name} className="st" role="columnheader">{s.name}</span>)}</div>
        <div role="row"><span className="rl" role="rowheader">{rowNames.doing}</span>{stages.map(s => <span key={s.name} className="cell" role="cell">{s.doing}</span>)}</div>
        <div role="row"><span className="rl" role="rowheader">{rowNames.feeling}</span>
          <div className="cvw" role="presentation">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={stages.map((s, i) => `${x(i)},${y(s)}`).join(' ')} fill="none" stroke="#3557e0" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>
            {stages.map((s, i) => <span key={s.name} className="dt2" role="cell" style={{ left: `${x(i)}%`, top: `${y(s)}%` }}>{s.feeling}</span>)}
          </div>
        </div>
        {(['pain', 'idea'] as const).map(k => (
          <div key={k} role="row"><span className="rl" role="rowheader">{rowNames[k]}</span>{stages.map(s => <span key={s.name} className={s[k] ? `cell ${k === 'pain' ? 'pn' : 'id'}` : 'cell'} role="cell">{s[k]}</span>)}</div>
        ))}
      </div>
    </div>
  );
}
