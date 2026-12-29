// Empty states & onboarding, from kindofui: https://kindofui.suryapratik.dev/patterns/empty
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, ReactNode } from 'react';
import './empty.css';

export type EmptyStateProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  /** A small drawing. Hide it from screen readers with aria-hidden. */
  picture?: ReactNode;
  title: ReactNode;
  /** What will show up here, and when. */
  children?: ReactNode;
  /** The button that starts it. */
  action?: { label: ReactNode; onClick: () => void };
};

/** Stands in the place of a list that has no items yet. */
export function EmptyState({ picture, title, children, action, className = '', ...rest }: EmptyStateProps) {
  return (
    <div {...rest} className={`kui-empty ${className}`.trim()}>
      {picture}
      <b>{title}</b>
      {children && <span>{children}</span>}
      {action && <button type="button" onClick={action.onClick}>{action.label}</button>}
    </div>
  );
}
