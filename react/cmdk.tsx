// Command palette, from kindofui: https://kindofui.suryapratik.dev/patterns/cmdk
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './cmdk.css';

export type Command = {
  label: string;
  /** Shows on the right. The component does not listen to it. */
  shortcut?: string;
  onRun: () => void;
};

export type CommandPaletteProps = Omit<ComponentProps<'div'>, 'children'> & {
  commands: readonly Command[];
  /** The name of the field, for a screen reader. */
  label?: string;
  /** The name of the list, for a screen reader. */
  listLabel?: string;
  placeholder?: string;
  /** Shows when nothing fits. */
  empty?: ReactNode;
  /** The text for the status line that the eye does not see: how many commands are left. */
  countText?: (count: number) => string;
  /** The line at the bottom. A screen reader reads it when it changes. */
  note?: ReactNode;
};

/** The focus stays in the field. aria-activedescendant tells a screen reader which command is marked. */
export function CommandPalette({ commands, label = 'Command search', listLabel = 'Commands', placeholder = 'Type a command or search…', empty = 'No commands match', countText = n => n === 1 ? '1 command' : `${n} commands`, note, className = '', ...rest }: CommandPaletteProps) {
  const id = useId();
  const [text, setText] = useState('');
  const [open, setOpen] = useState(true);
  const [mark, setMark] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const found = commands.filter(c => c.label.toLowerCase().includes(text.trim().toLowerCase()));
  const marked = open ? found[mark] : undefined;

  // Keep the marked command in view, and do not scroll the page.
  useEffect(() => {
    const box = list.current, row = box?.children[mark];
    if (box && row instanceof HTMLElement) box.scrollTop = Math.min(row.offsetTop - 6, Math.max(box.scrollTop, row.offsetTop + row.offsetHeight + 6 - box.clientHeight));
  }, [mark, open]);

  const show = () => { setOpen(true); setMark(0); };
  const onKeyDown = (e: KeyboardEvent) => {
    const n = found.length;
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && n) {
      e.preventDefault();
      if (open) setMark((mark + (e.key === 'ArrowDown' ? 1 : n - 1)) % n); else show();
    } else if (e.key === 'Enter') { e.preventDefault(); marked?.onRun(); }
    else if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); setText(''); setMark(0); setOpen(false); }
  };

  return (
    <div {...rest} className={`kui-cmdk ${className}`.trim()}>
      <input value={text} placeholder={placeholder} aria-label={label} autoComplete="off" role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls={`${id}-list`}
        aria-activedescendant={marked ? `${id}-${mark}` : undefined} onChange={e => { setText(e.target.value); show(); }} onClick={() => { if (!open) show(); }} onKeyDown={onKeyDown} />
      <ul ref={list} id={`${id}-list`} role="listbox" aria-label={listLabel} hidden={!open} onMouseDown={e => e.preventDefault()}>
        {found.map((c, i) => (
          <li key={c.label} role="option" id={`${id}-${i}`} aria-selected={i === mark} className={i === mark ? 'on' : undefined} onClick={() => { setMark(i); c.onRun(); }}>
            <span>{c.label}</span>{c.shortcut && <kbd>{c.shortcut}</kbd>}
          </li>
        ))}
        {!found.length && <li className="empty" role="option" aria-disabled="true" aria-selected="false">{empty}</li>}
      </ul>
      {note && <p className="ran" role="status">{note}</p>}
      <span className="vh" role="status">{open && text.trim() && (found.length ? countText(found.length) : empty)}</span>
    </div>
  );
}
