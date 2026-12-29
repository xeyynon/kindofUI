// Gantt chart, from kindofui: https://kindofui.suryapratik.dev/patterns/gantt
// SPDX-License-Identifier: MIT-0
import { useId } from 'react';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './gantt.css';

const TEXTS = {
  when: (from: string, to: string, after: readonly string[]) => `day ${from} to ${to}${after.length ? `, after ${after.join(' and ')}` : ''}`,
  planned: 'As planned', moved: 'Moved', late: 'Days late', plan: (day: string) => `Plan: day ${day}`
};

export type Task = {
  id: string;
  name: string;
  /** How many days it takes in the plan. Null when nobody knows. Then the tasks that wait for it have no days either. */
  days: number | null;
  /** The ids of the tasks that must end first. */
  after?: readonly string[];
  /** How many days more it takes than in the plan. */
  late?: number;
};

export type GanttChartProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Small text next to the title, for example the source. */
  note?: ReactNode;
  /** One sentence that says what the chart shows. The function gets the last day of the plan and the last day now. */
  finding?: ReactNode | ((planned: number, end: number) => ReactNode);
  /** Your own fields above the title. */
  controls?: ReactNode;
  /** More fields, below the title. */
  children?: ReactNode;
  /** A task starts on the day after the last task that it waits for. */
  tasks: readonly Task[];
  /** How many days the chart shows. It shows more when the tasks need more. */
  span?: number;
  /** Writes a day. Day 1 is the first one, so this can also write a date. */
  formatDay?: (day: number) => string;
  /** The words for days that nobody knows. */
  missing?: string;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** The first and the last day of each task, or null. A task that waits for itself, also through other tasks, does not wait. */
function plan(tasks: readonly Task[], withLate: boolean) {
  const byId = new Map(tasks.map(t => [t.id, t])), done = new Map<string, { from: number; to: number } | null>(), open = new Set<string>();
  const days = (task: Task): { from: number; to: number } | null => {
    const known = done.get(task.id);
    if (known !== undefined) return known;
    open.add(task.id);
    const before = (task.after ?? []).flatMap(id => { const t = byId.get(id); return t && !open.has(id) ? [days(t)] : []; }), from = 1 + Math.max(0, ...before.map(b => b?.to ?? 0));
    open.delete(task.id);
    const result = task.days === null || before.includes(null) ? null : { from, to: from + Math.max(task.days, 0) + (withLate ? Math.max(task.late ?? 0, 0) : 0) - 1 };
    done.set(task.id, result);
    return result;
  };
  return tasks.map(days);
}

export function GanttChart({ title, note, finding, controls, children, tasks, span = 0, formatDay = String, missing = 'No value', texts, className = '', ...rest }: GanttChartProps) {
  const t = { ...TEXTS, ...texts }, id = useId(), first = plan(tasks, false), now = plan(tasks, true), last = (l: typeof now) => Math.max(0, ...l.map(d => d?.to ?? 0));
  const planned = last(first), end = last(now), days = Math.max(span, planned, end, 1), at = (day: number) => `${day / days * 100}%`, names = new Map(tasks.map(x => [x.id, x.name]));
  const size = 10 ** Math.floor(Math.log10(days / 4)), step = Math.max(1, size * ([1, 2, 5].find(k => k * size * 4 >= days) ?? 10)), axis = Array.from({ length: Math.ceil(days / step) }, (_, i) => 1 + i * step);

  return (
    <div {...rest} className={`kui-gantt ${className}`.trim()} style={{ '--step': at(step), ...rest.style } as CSSProperties}>
      {controls}
      <div className="tt"><p className="cp" id={id}>{title}</p>{note && <p className="sub">{note}</p>}</div>
      {children}
      <ul className="key"><li><i />{t.planned}</li><li><i className="up" />{t.moved}</li><li><i className="dn" />{t.late}</li><li><u />{t.plan(formatDay(planned))}</li></ul>
      <ol className="gn" aria-labelledby={id}>
        {tasks.map((task, i) => { const d = now[i] ?? null, late = Math.max(task.late ?? 0, 0), length = d ? d.to - d.from + 1 - late : 0; return (
          <li key={task.id} className={d && d.from !== first[i]?.from ? 'mv' : undefined}>
            <span>{task.name}</span> <small>{d ? t.when(formatDay(d.from), formatDay(d.to), (task.after ?? []).flatMap(a => names.get(a) ?? [])) : missing}</small>
            <span className="t">{d && <i style={{ left: at(d.from - 1), width: at(length) }} />}{d && late > 0 && <i className="lt" style={{ left: at(d.from - 1 + length), width: at(late) }} />}<u style={{ left: at(planned) }} /></span>
          </li>); })}
      </ol>
      <div className="ax" aria-hidden="true">{axis.map((day, i) => <span key={day} className={i && i < axis.length - 1 ? 'x o' : 'x'} style={{ left: at(day - 0.5) }}>{formatDay(day)}</span>)}</div>
      {finding && <p className="say" role="status">{typeof finding === 'function' ? finding(planned, end) : finding}</p>}
    </div>
  );
}
