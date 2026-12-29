// Tag and chip, from kindofui: https://kindofui.suryapratik.dev/patterns/tagchip
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './tagchip.css';

export type Chip = {
  value: string;
  label: ReactNode;
  /** The chip cannot be used now. A press on it shows this reason. */
  whyNot?: string;
};

export type ChipsProps = Omit<ComponentProps<'div'>, 'defaultValue' | 'children'> & {
  label: string;
  chips: readonly Chip[];
  /** The chips that are on. Leave it out, and the component keeps them itself. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  /** Text under the chips, for example "3 recipes". */
  note?: ReactNode;
};

/** Chips are buttons that filter. */
export function Chips({ label, chips, value, defaultValue = [], onValueChange, note, className = '', ...rest }: ChipsProps) {
  const [own, setOwn] = useState(defaultValue);
  const [reason, setReason] = useState('');
  const now = value ?? own;

  const press = (chip: Chip) => {
    setReason(chip.whyNot ?? '');
    if (chip.whyNot) return;
    const next = now.includes(chip.value) ? now.filter(v => v !== chip.value) : [...now, chip.value];
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  };

  return (
    <div {...rest} className={`kui-tagchip ${className}`.trim()}>
      <div className="ch" role="group" aria-label={label}>
        {chips.map(c => <button key={c.value} type="button" aria-pressed={now.includes(c.value)} aria-disabled={c.whyNot ? true : undefined} onClick={() => press(c)}>{c.label}</button>)}
      </div>
      <p className="st" role="status">{reason || note}</p>
    </div>
  );
}

/** Tags only describe. They are text, not buttons. */
export function Tag({ className = '', ...rest }: ComponentProps<'span'>) {
  return <span {...rest} className={`kui-tag ${className}`.trim()} />;
}
