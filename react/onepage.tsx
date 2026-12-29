// One-page site, from kindofui: https://kindofui.suryapratik.dev/patterns/onepage
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import './onepage.css';

export type PageSection = {
  /** The address of the part: a link to "#prices" opens the page there. Use each id once on a page. */
  id: string;
  /** The words of the link in the bar. */
  label: string;
  /** The heading of the part. Leave it out, and it is the label. */
  title?: ReactNode;
  content: ReactNode;
};

export type OnePageProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  /** Stands on the left of the bar. */
  brand: ReactNode;
  /** The first words of the page. */
  title: ReactNode;
  /** The headings of the parts are one level lower. */
  titleAs?: 'h1' | 'h2' | 'h3';
  /** Text under the title. */
  intro?: ReactNode;
  sections: readonly PageSection[];
  /** The names of the links and of the part that scrolls, for a screen reader. */
  navLabel?: string;
  pageLabel?: string;
};

const LOWER = { h1: 'h2', h2: 'h3', h3: 'h4' } as const;

/** One long page. The links in the bar jump to a part of it, and the bar marks the part that people read now. For a whole site, give it the height of the screen: style={{ height: '100dvh' }}. */
export function OnePage({ brand, title, titleAs: Title = 'h2', intro, sections, navLabel = 'Parts of the page', pageLabel = 'The whole site', className = '', ...rest }: OnePageProps) {
  const box = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(-1);
  const Heading = LOWER[Title];

  const mark = () => {
    const area = box.current;
    if (!area) return;
    // At the very end the last part counts, also when it is too short to reach the top.
    const end = area.scrollTop > 0 && area.scrollTop + area.clientHeight > area.scrollHeight - 2, parts = [...area.querySelectorAll<HTMLElement>(':scope > section')];
    setNow(end ? parts.length - 1 : parts.filter(p => p.offsetTop <= area.scrollTop + 60).length - 1);
  };
  // The browser can start at a part, from the address of the page.
  useEffect(mark, []);

  const go = (e: MouseEvent, i: number) => {
    const area = box.current, part = area?.querySelectorAll<HTMLElement>(':scope > section')[i];
    if (!area || !part || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    // The next Tab starts from the part.
    part.focus({ preventScroll: true });
    area.scrollTo({ top: part.offsetTop, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <div {...rest} className={`kui-onepage ${className}`.trim()}>
      <div className="tp"><b>{brand}</b><nav aria-label={navLabel}>{sections.map((s, i) => <a key={s.id} href={`#${s.id}`} aria-current={i === now || undefined} onClick={e => go(e, i)}>{s.label}</a>)}</nav></div>
      <div ref={box} className="sc" tabIndex={0} role="region" aria-label={pageLabel} onScroll={mark}>
        <div className="in"><Title className="ti">{title}</Title>{intro}</div>
        {sections.map(s => <section key={s.id} id={s.id} tabIndex={-1} aria-label={s.label}><Heading className="ti">{s.title ?? s.label}</Heading>{s.content}</section>)}
      </div>
    </div>
  );
}
