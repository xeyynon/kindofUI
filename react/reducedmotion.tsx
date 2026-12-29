// Reduced motion, from kindofui: https://kindofui.suryapratik.dev/patterns/reducedmotion
// SPDX-License-Identifier: MIT-0
'use client';
import { Fragment, useSyncExternalStore } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './reducedmotion.css';

const ask = '(prefers-reduced-motion: reduce)';
const listen = (changed: () => void) => {
  const m = matchMedia(ask);
  m.addEventListener('change', changed);
  return () => m.removeEventListener('change', changed);
};

/** True when the person asked the device for less motion. For movement that JavaScript makes: CSS can ask by itself. */
export function useReducedMotion() {
  return useSyncExternalStore(listen, () => matchMedia(ask).matches, () => false);
}

type StillProps = {
  /** Stops the movement, for example from a setting of your app. With reduced motion on the device, it always stops. */
  still?: boolean;
};

export type TickerProps = Omit<ComponentProps<'div'>, 'children'> & StillProps & {
  children: ReactNode;
  /** How often the text repeats before it starts again. A short text on a wide screen needs more. */
  copies?: number;
};

/** A line that runs to the left without a gap. When it stops, the text stands in the middle, once. */
export function Ticker({ still = false, copies = 2, className = '', children, ...rest }: TickerProps) {
  const again = Array.from({ length: Math.max(0, copies - 1) }, (_, i) => <Fragment key={i}>{children} ·&nbsp;</Fragment>);

  return (
    <div {...rest} className={`kui-reducedmotion ${still ? 'red ' : ''}${className}`.trim()}>
      <div className="tk2"><span>
        <b className="half">{children}<i aria-hidden="true"> ·&nbsp;{again}</i></b>
        <i className="half" aria-hidden="true">{children} ·&nbsp;{again}</i>
      </span></div>
    </div>
  );
}

export type FloatingBannerProps = ComponentProps<'div'> & StillProps;

/** Two shapes float behind your text. */
export function FloatingBanner({ still = false, className = '', children, ...rest }: FloatingBannerProps) {
  return (
    <div {...rest} className={`kui-reducedmotion ${still ? 'red ' : ''}${className}`.trim()}>
      <div className="hero2"><span className="bl1" aria-hidden="true" /><span className="bl2" aria-hidden="true" />{children}</div>
    </div>
  );
}
