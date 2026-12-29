// Parallax scrolling, from kindofui: https://kindofui.suryapratik.dev/patterns/parallax
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, CSSProperties } from 'react';
import './parallax.css';

export type ParallaxProps = ComponentProps<'div'> & {
  label?: string;
  /** How far a person can scroll, in pixels. */
  distance?: number;
};

/** A scene of layers. Each <ParallaxLayer> moves at its own speed while the box scrolls. The box is 290 pixels high: change that with style. */
export function Parallax({ label = 'Scene', distance = 520, className = '', children, ...rest }: ParallaxProps) {
  return (
    <div {...rest} className={`kui-parallax ${className}`.trim()}>
      {/* The scroll place goes to CSS, so React does not draw again while a person scrolls. */}
      <div className="scr" tabIndex={0} role="region" aria-label={label} onScroll={e => e.currentTarget.style.setProperty('--y', `${e.currentTarget.scrollTop}px`)}>
        <div className="pin">{children}</div>
        <div style={{ height: distance }} />
      </div>
    </div>
  );
}

export type ParallaxLayerProps = ComponentProps<'div'> & {
  /** 0 stands still. 1 goes down as fast as a person scrolls. A number under 0 goes up. */
  speed?: number;
};

/** With reduced motion, all layers stand still. */
export function ParallaxLayer({ speed = 0, className = '', style, ...rest }: ParallaxLayerProps) {
  return <div {...rest} className={`ly ${className}`.trim()} style={{ '--speed': speed, ...style } as CSSProperties} />;
}
