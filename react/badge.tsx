// Badge, from kindofui: https://kindofui.suryapratik.dev/patterns/badge
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, ReactNode } from 'react';
import './badge.css';

export type BadgeProps = ComponentProps<'span'> & {
  /** Colour is only extra help: the word must say what the status is. */
  tone?: 'plain' | 'red' | 'amber' | 'green';
};
const tones = { plain: '', red: 'red', amber: 'amb', green: 'grn' };

/** A small label with one fact. It is not a button. */
export function Badge({ tone = 'plain', className = '', ...rest }: BadgeProps) {
  return <span className="kui-badge"><span {...rest} className={`bg ${tones[tone]} ${className}`.trim()} /></span>;
}

export type CountButtonProps = Omit<ComponentProps<'button'>, 'children'> & {
  /** What the button opens, for example "Inbox". */
  label: string;
  count: number;
  /** The words for the count. A screen reader reads the real number. */
  countText: (n: number) => string;
  /** A higher count shows as "99+". */
  max?: number;
  icon: ReactNode;
};

/** A button with a picture and a count. The count goes away at zero. */
export function CountButton({ label, count, countText, max = 99, icon, className = '', ...rest }: CountButtonProps) {
  const name = `${label}, ${countText(count)}`;
  return (
    <span className="kui-badge">
      <button type="button" aria-label={name} {...rest} className={`in ${className}`.trim()}>
        {icon}
        {count > 0 && <span className="c" aria-hidden="true">{count > max ? `${max}+` : count}</span>}
      </button>
      <span className="sr" role="status">{name}</span>
    </span>
  );
}
