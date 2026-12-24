// Page transitions, from kindofui: https://kindofui.vercel.app/patterns/transitions
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps } from 'react';
import './transitions.css';

export type PageTransitionProps = ComponentProps<'div'> & {
  /** The name of the page that shows. When it changes, the new page comes in with a movement. */
  page: string;
  kind?: 'slide' | 'fade' | 'scale';
  /** True when the person goes back: the page then slides in from the left. */
  back?: boolean;
};

/** Put autoFocus on the first control of the new page, so the keyboard does not start from the top again. With reduced motion, the page changes at once. */
export function PageTransition({ page, kind = 'slide', back = false, className = '', children, ...rest }: PageTransitionProps) {
  // The first page is there without a movement.
  const [seen, setSeen] = useState({ page, moved: false });
  if (seen.page !== page) setSeen({ page, moved: true });
  const anim = kind === 'slide' && back ? 'anim-back' : { slide: 'anim-slide', fade: 'anim-fade', scale: 'anim-scale' }[kind];

  return (
    <div {...rest} className={`kui-transitions ${className}`.trim()}>
      <div key={page} className={seen.moved ? `pg2 ${anim}` : 'pg2'}>{children}</div>
    </div>
  );
}
