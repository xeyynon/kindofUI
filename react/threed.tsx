// 3D / hyperrealism, from kindofui: https://kindofui.suryapratik.dev/patterns/threed
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, PointerEvent } from 'react';
import './threed.css';

export type TiltCardProps = ComponentProps<'div'>;

const names = ['--rx', '--ry', '--gx'];

/** A card with depth. It turns to the pointer and a light runs over it. With reduced motion, it stands still. */
export function TiltCard({ className = '', children, onPointerMove, onPointerLeave, ...rest }: TiltCardProps) {
  // The place of the pointer goes to CSS, so React does not draw again on each move.
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget, r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    [`${(-y * 34).toFixed(1)}deg`, `${(x * 40).toFixed(1)}deg`, `${((x + .5) * 100).toFixed(0)}%`].forEach((v, i) => box.style.setProperty(names[i] ?? '', v));
  };

  return (
    <div {...rest} className={`kui-threed ${className}`.trim()}
      onPointerMove={e => { onPointerMove?.(e); move(e); }}
      onPointerLeave={e => { onPointerLeave?.(e); names.forEach(n => e.currentTarget.style.removeProperty(n)); }}>
      <div className="cd">{children}</div>
    </div>
  );
}
