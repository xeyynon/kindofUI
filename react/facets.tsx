// Faceted search & filters, from kindofui: https://kindofui.suryapratik.dev/patterns/facets
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './facets.css';

export type FacetGroup = { label: string; options: readonly { value: string; label: string }[] };

export type FacetsProps = Omit<ComponentProps<'div'>, 'defaultValue'> & {
  groups: readonly FacetGroup[];
  /** The values that are on. Leave it out, and the component keeps them itself. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  /** For example <><b>4</b> results</>. */
  count: ReactNode;
  /** The button that takes all filters off. */
  clearLabel?: ReactNode;
  /** The name of a chip, for a screen reader. */
  removeLabel?: (name: string) => string;
  /** The results. A list gets the look of the pattern. */
  children: ReactNode;
};

/** Filters on the left, results on the right. Each filter that is on shows as a chip that takes it off. */
export function Facets({ groups, value, defaultValue = [], onValueChange, count, clearLabel = 'Clear all', removeLabel = name => `Remove ${name}`, children, className = '', ...rest }: FacetsProps) {
  const [own, setOwn] = useState(defaultValue);
  const chips = useRef<HTMLDivElement>(null);
  const clear = useRef<HTMLButtonElement>(null);
  const now = value ?? own;
  const on = groups.flatMap(g => g.options).filter(o => now.includes(o.value));

  const set = (next: string[]) => {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };
  const without = (v: string) => now.filter(x => x !== v);

  /** The focus goes to a chip next to the one that goes away. */
  const removeChip = (v: string, i: number) => {
    const all = chips.current?.querySelectorAll('button');
    (all?.[i + 1] ?? all?.[i - 1] ?? clear.current)?.focus();
    set(without(v));
  };

  return (
    <div {...rest} className={`kui-facets ${className}`.trim()}>
      <div className="fl">
        {groups.map(g => (
          <fieldset key={g.label}>
            <legend>{g.label}</legend>
            {g.options.map(o => (
              <label key={o.value}>
                <input type="checkbox" checked={now.includes(o.value)} onChange={e => set(e.target.checked ? [...now, o.value] : without(o.value))} />{o.label}
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <div className="rs">
        <div className="ct"><span role="status">{count}</span> <button ref={clear} type="button" onClick={() => set([])}>{clearLabel}</button></div>
        <div ref={chips} className="chips">
          {on.map((o, i) => <button key={o.value} type="button" aria-label={removeLabel(o.label)} onClick={() => removeChip(o.value, i)}>{o.label} <span aria-hidden="true">×</span></button>)}
        </div>
        {children}
      </div>
    </div>
  );
}
