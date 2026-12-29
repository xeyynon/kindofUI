// Dashboard, from kindofui: https://kindofui.suryapratik.dev/patterns/dashboard
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './dashboard.css';

export type DashboardLink = {
  label: string;
  href: string;
  /** A small icon, 18 by 18 pixels or less. */
  icon?: ReactNode;
};

export type DashboardProps = Omit<ComponentProps<'div'>, 'title'> & {
  links: readonly DashboardLink[];
  /** The href of the page that is open now. */
  current?: string;
  navLabel?: string;
  title: ReactNode;
  /** On the right of the title, for example the choice of a period. */
  tools?: ReactNode;
};

/** The frame: links on the left, a title on top, and your <Kpis> and <BarChart> under it. */
export function Dashboard({ links, current, navLabel = 'Main', title, tools, className = '', children, ...rest }: DashboardProps) {
  return (
    <div {...rest} className={`kui-dashboard ${className}`.trim()}>
      <nav className="side" aria-label={navLabel}>
        {links.map(l => (
          <a key={l.href} href={l.href} aria-label={l.label} title={l.label} aria-current={l.href === current ? 'page' : undefined}>
            <i className={l.href === current ? 'on' : undefined}>{l.icon}</i>
          </a>
        ))}
      </nav>
      <div className="main">
        <div className="tbar"><b>{title}</b>{tools}</div>
        {children}
      </div>
    </div>
  );
}

/** A row for the <Kpi> parts. */
export function Kpis({ className = '', ...rest }: ComponentProps<'div'>) {
  return <div {...rest} className={`kpis ${className}`.trim()} />;
}

export type KpiProps = Omit<ComponentProps<'div'>, 'children'> & {
  name: ReactNode;
  value: ReactNode;
  /** How much it changed, for example "12%". */
  change?: ReactNode;
  trend?: 'up' | 'down';
  /** Green or red. More refunds go up, and that is not good. */
  good?: boolean;
  /** What a screen reader says for the arrow. */
  trendLabel?: string;
};

export function Kpi({ name, value, change, trend = 'up', good = trend === 'up', trendLabel = trend === 'up' ? 'Up' : 'Down', className = '', ...rest }: KpiProps) {
  return (
    <div {...rest} className={`kpi bx ${className}`.trim()}>
      <span className="name">{name}</span>
      <strong>{value}</strong>
      {change !== undefined && (
        <span className={good ? 'up' : 'dn'}><span aria-hidden="true">{trend === 'up' ? '▲' : '▼'} </span><span className="sr">{trendLabel} </span>{change}</span>
      )}
    </div>
  );
}

export type BarChartProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** What the bars show. A screen reader says it, and then every value. */
  label: string;
  data: readonly { label: string; value: number }[];
  /** The value of a bar with the full height. Without it, that is the largest value. */
  max?: number;
};

export function BarChart({ label, data, max = Math.max(1, ...data.map(d => d.value)), className = '', ...rest }: BarChartProps) {
  return (
    <div {...rest} role="img" aria-label={`${label}: ${data.map(d => `${d.label} ${d.value}`).join(', ')}`} className={`chart bx ${className}`.trim()}>
      {data.map(d => <i key={d.label} title={`${d.label}: ${d.value}`} style={{ height: `${Math.max(0, Math.min(100, d.value / max * 100))}%` }} />)}
    </div>
  );
}
