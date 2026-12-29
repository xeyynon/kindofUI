// Accordion, from kindofui: https://kindofui.suryapratik.dev/patterns/accordion
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './accordion.css';

export type AccordionItem = { id: string; title: ReactNode; content: ReactNode };

export type AccordionProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title?: ReactNode;
  items: readonly AccordionItem[];
  /** Lets more than one section be open. */
  multiple?: boolean;
  /** The level of the heading in each section. */
  headingAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** The ids of the open sections. Leave it out, and the component keeps them itself. */
  open?: readonly string[];
  defaultOpen?: readonly string[];
  onOpenChange?: (open: string[]) => void;
};

export function Accordion({ title, items, multiple = false, headingAs: Heading = 'h3', open, defaultOpen = [], onOpenChange, className = '', ...rest }: AccordionProps) {
  const titleId = useId();
  const [own, setOwn] = useState(defaultOpen);
  const now = open ?? own;

  const show = (id: string, on: boolean) => {
    if (now.includes(id) === on) return;
    const next = on ? (multiple ? [...now, id] : [id]) : now.filter(x => x !== id);
    if (open === undefined) setOwn(next);
    onOpenChange?.(next);
  };

  return (
    <div role="group" aria-labelledby={title ? titleId : undefined} {...rest} className={`kui-accordion ${className}`.trim()}>
      {title && <p className="title" id={titleId}>{title}</p>}
      {items.map(({ id, title: name, content }) => {
        const on = now.includes(id);
        return (
          // The browser opens a section itself when "Find in page" meets a word in it, so onToggle listens too.
          <details key={id} open={on} onToggle={e => show(id, e.currentTarget.open)}>
            <summary onClick={e => { e.preventDefault(); show(id, !on); }}><Heading>{name}</Heading></summary>
            <div className="body">{content}</div>
          </details>
        );
      })}
    </div>
  );
}
