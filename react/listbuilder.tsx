// List builder, from kindofui: https://kindofui.suryapratik.dev/patterns/listbuilder
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import './listbuilder.css';

const TEXTS = {
  add: 'Add', remove: 'Remove', up: 'Up', down: 'Down',
  count: (n: number) => `${n} ${n === 1 ? 'item' : 'items'}`, total: (count: string) => `${count} in the second list`,
  added: (count: string) => `${count} added.`, removed: (count: string) => `${count} removed.`,
  place: (name: string, at: number, all: number) => `${name} is now number ${at} of ${all}`,
  choose: (list: 'first' | 'second') => `Choose an item in the ${list} list.`, end: 'It cannot go further.'
};

export type ListItem = { id: string; name: string };
export type ListBuilderProps = Omit<ComponentProps<'div'>, 'defaultValue'> & {
  /** Everything that people can choose. */
  items: readonly ListItem[];
  /** The ids in the second list, in their order. Leave it out, and the component keeps them itself. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (ids: string[]) => void;
  /** The names of the two lists. */
  titles: readonly [available: ReactNode, chosen: ReactNode];
  /** The ids that are marked at the start. */
  defaultMarked?: readonly string[];
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Moves all marked items one place up or down. An item at the end stays there. */
function step(ids: readonly string[], marked: readonly string[], down: boolean) {
  const l = down ? [...ids].reverse() : [...ids];
  l.forEach((id, i) => { const before = l[i - 1]; if (before !== undefined && marked.includes(id) && !marked.includes(before)) { l[i - 1] = id; l[i] = before; } });
  return down ? l.reverse() : l;
}

/** A list that holds many marked items. One Tab stop, then the arrow keys. Space marks an item. */
function Box({ title, items, marked, onMark }: { title: ReactNode; items: readonly ListItem[]; marked: readonly string[]; onMark: (id: string) => void }) {
  const id = useId(), [stop, setStop] = useState<string>(), tab = items.some(x => x.id === stop) ? stop : (items.find(x => marked.includes(x.id)) ?? items[0])?.id;
  const onKey = (e: KeyboardEvent<HTMLLIElement>, i: number) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === ' ') { e.preventDefault(); onMark(items[i]!.id); return; }
    const ends: Record<string, number> = { ArrowDown: Math.min(i + 1, items.length - 1), ArrowUp: Math.max(i - 1, 0), Home: 0, End: items.length - 1 };
    const to = ends[e.key] ?? (/^\S$/.test(e.key) ? [...items.keys()].map(k => (i + 1 + k) % items.length).find(k => items[k]!.name.toLowerCase().startsWith(e.key.toLowerCase())) : undefined);
    if (to === undefined) return;
    e.preventDefault();
    e.currentTarget.parentElement?.querySelectorAll<HTMLElement>('li')[to]?.focus();
  };
  return <>
    <b id={id}>{title}</b>
    <ul role="listbox" aria-multiselectable="true" aria-labelledby={id}>
      {items.map((x, i) => <li key={x.id} role="option" aria-selected={marked.includes(x.id)} tabIndex={x.id === tab ? 0 : -1} onFocus={() => setStop(x.id)} onClick={() => onMark(x.id)} onKeyDown={e => onKey(e, i)}>{x.name}</li>)}
    </ul>
  </>;
}

/** The items keep their marks when they move, so people can go on with them in the other list. */
export function ListBuilder({ items, value, defaultValue = [], onValueChange, titles, defaultMarked = [], texts, className = '', ...rest }: ListBuilderProps) {
  const t = { ...TEXTS, ...texts }, [kept, setKept] = useState(defaultValue), ids = value ?? kept, [marked, setMarked] = useState(defaultMarked), [said, setSaid] = useState<string>();
  const right = ids.flatMap(id => items.find(x => x.id === id) ?? []), left = items.filter(x => !ids.includes(x.id)), on = (l: readonly ListItem[]) => l.filter(x => marked.includes(x.id)).map(x => x.id), a = on(left), b = on(right);
  const own = right.map(x => x.id), up = step(own, marked, false), down = step(own, marked, true);
  const set = (next: string[]) => { if (value === undefined) setKept(next); onValueChange?.(next); };
  const mark = (id: string) => setMarked(marked.includes(id) ? marked.filter(x => x !== id) : [...marked, id]);
  const move = (l: string[], next: string[], words: (count: string) => string) => { set(next); setMarked(l); setSaid(`${words(t.count(l.length))} ${t.total(t.count(next.length))}`); };
  const shift = (next: string[]) => { const first = right.find(x => marked.includes(x.id)); set(next); if (first) setSaid(t.place(first.name, next.indexOf(first.id) + 1, next.length)); };
  // A button that cannot work stays in the Tab order and says why.
  const button = (name: string, why: string, go: () => void, once = false) => <button type="button" aria-disabled={!!why} onClick={e => { if ((once || why) && e.detail > 1) return; if (why) setSaid(why); else go(); }}>{name}</button>;
  const end = (next: string[]) => !b.length ? t.choose('second') : next.join('\n') === own.join('\n') ? t.end : '';

  return (
    <div {...rest} className={`kui-listbuilder ${className}`.trim()}>
      <div className="c"><Box title={titles[0]} items={left} marked={marked} onMark={mark} />
        <div className="b">{button(t.add, a.length ? '' : t.choose('first'), () => move(a, [...own, ...a], t.added), true)}</div></div>
      <div className="c"><Box title={titles[1]} items={right} marked={marked} onMark={mark} />
        <div className="b">{button(t.remove, b.length ? '' : t.choose('second'), () => move(b, own.filter(id => !b.includes(id)), t.removed), true)}{button(t.up, end(up), () => shift(up))}{button(t.down, end(down), () => shift(down))}</div></div>
      <p className="st" role="status">{said ?? t.total(t.count(own.length))}</p>
    </div>
  );
}
