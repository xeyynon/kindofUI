// E-ink / paper, from kindofui: https://kindofui.suryapratik.dev/patterns/eink
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './eink.css';

export type ReadingPageProps = Omit<ComponentProps<'article'>, 'title'> & {
  /** The small line at the top, for example the chapter. */
  title: ReactNode;
  /** The battery of the device, from 0 to 100. */
  battery?: number;
  batteryLabel?: string;
  /** The small line at the bottom: the page on the left, the time that is left on the right. */
  page?: ReactNode;
  left?: ReactNode;
};

/** A quiet page for long texts, like a book reader. Put paragraphs in it. */
export function ReadingPage({ title, battery, batteryLabel = 'Battery', page, left, className = '', children, ...rest }: ReadingPageProps) {
  return (
    <article {...rest} className={`kui-eink ${className}`.trim()}>
      <div className="tp"><span>{title}</span>
        {battery !== undefined && <span className="bat" role="img" aria-label={`${batteryLabel} ${battery}%`} style={{ backgroundImage: `linear-gradient(90deg,#333 ${battery}%,transparent ${battery}%)` }} />}
      </div>
      <div>{children}</div>
      {(page || left) && <div className="ft"><span>{page}</span><span>{left}</span></div>}
    </article>
  );
}
