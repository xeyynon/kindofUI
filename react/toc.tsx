// Table of contents (scroll spy), from kindofui: https://kindofui.suryapratik.dev/patterns/toc
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useState } from 'react';
import type { ComponentProps, ReactNode, RefObject } from 'react';
import './toc.css';

export type TableOfContentsProps = Omit<ComponentProps<'nav'>, 'title' | 'children'> & {
  title: ReactNode;
  /** The id of each heading in the text, in the same order. */
  sections: readonly { id: string; label: ReactNode }[];
  /** The box that scrolls. Leave it out when the page itself scrolls. */
  box?: RefObject<HTMLElement | null>;
  /** How far above a heading the scroll stops, in pixels. Use the height of a sticky bar. */
  offset?: number;
};

/** Marks the section that people read now, and jumps to a section. */
export function TableOfContents({ title, sections, box, offset = 14, className = '', ...rest }: TableOfContentsProps) {
  const titleId = useId();
  const [now, setNow] = useState<string | undefined>(sections[0]?.id);
  const list = sections.map(s => s.id).join(' ');

  useEffect(() => {
    const area = box?.current ?? null, target = area ?? window;
    const look = () => {
      const top = (area ? area.getBoundingClientRect().top : 0) + offset + 16, ids = list.split(' ');
      const above = ids.filter(id => { const h = document.getElementById(id); return h && h.getBoundingClientRect().top <= top; });
      // At the very end the last section counts, also when it is too short to reach the top.
      const end = area ? area.scrollTop > 0 && area.scrollTop + area.clientHeight >= area.scrollHeight - 1 : window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      setNow(end ? ids.at(-1) : above.at(-1) ?? ids[0]);
    };
    look();
    target.addEventListener('scroll', look, { passive: true });
    return () => target.removeEventListener('scroll', look);
  }, [box, list, offset]);

  const go = (id: string) => {
    const heading = document.getElementById(id), area = box?.current;
    if (!heading) return;
    const up = heading.getBoundingClientRect().top - (area ? area.getBoundingClientRect().top : 0) - offset;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    (area ?? window).scrollBy({ top: up, behavior });
    // The next Tab starts from the section.
    if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  };

  return (
    <nav aria-labelledby={titleId} {...rest} className={`kui-toc tc ${className}`.trim()}>
      <b id={titleId}>{title}</b>
      {sections.map(s => <a key={s.id} href={`#${s.id}`} className={s.id === now ? 'on' : undefined} aria-current={s.id === now ? 'location' : undefined} onClick={e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); go(s.id); }}>{s.label}</a>)}
    </nav>
  );
}
