// Holy grail layout, from kindofui: https://kindofui.vercel.app/patterns/holygrail
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './holygrail.css';

export type HolyGrailProps = ComponentProps<'div'> & {
  header: ReactNode;
  nav: ReactNode;
  /** The name of the navigation for a screen reader. */
  navLabel?: string;
  aside: ReactNode;
  footer: ReactNode;
  /** Widths of the two side columns, in pixels. The middle takes the rest. */
  navWidth?: number;
  asideWidth?: number;
  /** The space between the parts, in pixels. */
  gap?: number;
};

/** Header, footer and three columns. The children are the middle. The height is 290 pixels or more: use style={{ minHeight: '100dvh' }} for a full page. */
export function HolyGrail({ header, nav, navLabel = 'Main', aside, footer, navWidth = 60, asideWidth = 70, gap = 6, className = '', style, children, ...rest }: HolyGrailProps) {
  return (
    <div {...rest} className={`kui-holygrail ${className}`.trim()}
      style={{ '--nav': `${navWidth}px`, '--aside': `${asideWidth}px`, gap, ...style } as CSSProperties}>
      <header className="h">{header}</header>
      <nav className="n" aria-label={navLabel}>{nav}</nav>
      <main className="m">{children}</main>
      <aside className="a">{aside}</aside>
      <footer className="f">{footer}</footer>
    </div>
  );
}
