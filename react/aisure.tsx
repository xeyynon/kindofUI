// How sure the AI is, from kindofui: https://kindofui.suryapratik.dev/patterns/aisure
// SPDX-License-Identifier: MIT-0
'use client';
import { Fragment, useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './aisure.css';

export type ReadField = {
  name: string;
  label: ReactNode;
  /** What the model read. Leave it empty when it cannot read the value, and do not guess. */
  value: string;
  state: 'sure' | 'check' | 'unreadable';
  /** Why it is not sure, and what to do, for example "The 6 is faint. It can be an 8. Compare it with the paper." */
  why?: string;
  /** The button for a value that is right as it stands, for example "The total is right". */
  confirm?: string;
};

const TEXTS = { sure: 'Sure', check: 'Check this', unreadable: 'Cannot read', seen: 'Checked by you', save: 'Save', first: 'Not saved. Check this value first.', empty: 'Not saved. Type this value first.', ready: 'Thank you. You can save now.' };

export type CheckedFormProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  fields: readonly ReadField[];
  /** Runs with all values after a person looked at each value that was not sure. Give back what to say, for example "Saved." */
  onSave: (values: Record<string, string>) => string | Promise<string>;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** A form that a model filled in. A word next to each value says how sure it is. */
export function CheckedForm({ title, fields, onSave, texts, className = '', ...rest }: CheckedFormProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId();
  const [changed, setChanged] = useState<Record<string, string>>({});
  const [seen, setSeen] = useState<readonly string[]>([]);
  const [said, setSaid] = useState({ text: '', bad: false });
  const form = useRef<HTMLFormElement>(null), save = useRef<HTMLButtonElement>(null), moved = useRef(false);

  const all = fields.map(f => {
    const value = changed[f.name] ?? f.value, state = !value.trim() ? 'unreadable' : seen.includes(f.name) ? 'seen' : f.state;
    return { ...f, value, state, key: `${id}-${f.name}` } as const;
  });
  const open = all.find(f => f.state === 'check' || f.state === 'unreadable');
  const look = (state: string) => state === 'check' ? 'ck' : state === 'unreadable' ? 'err' : undefined;

  // The button that somebody pressed is gone, so the focus goes to Save.
  useEffect(() => {
    if (moved.current) save.current?.focus({ preventScroll: true });
    moved.current = false;
  }, [seen]);

  const send = async () => {
    if (open) {
      setSaid({ text: open.value ? t.first : t.empty, bad: true });
      form.current?.querySelector<HTMLInputElement>(`input[name="${CSS.escape(open.name)}"]`)?.focus({ preventScroll: true });
      return;
    }
    setSaid({ text: await onSave(Object.fromEntries(all.map(f => [f.name, f.value.trim()]))), bad: false });
  };

  return (
    <div {...rest} className={`kui-aisure ${className}`.trim()}>
      <b>{title}</b>
      <form ref={form} onSubmit={e => { e.preventDefault(); void send(); }}>
        {all.map(f => {
          const why = look(f.state) && f.why;
          return (
            <Fragment key={f.name}>
              <label htmlFor={f.key}>{f.label}</label>
              <input id={f.key} name={f.name} className={look(f.state)} autoComplete="off" value={f.value} aria-describedby={why ? `${f.key}-s ${f.key}-w` : `${f.key}-s`}
                onChange={e => { setChanged({ ...changed, [f.name]: e.target.value }); setSeen(seen.includes(f.name) ? seen : [...seen, f.name]); setSaid({ text: '', bad: false }); }} />
              <span id={`${f.key}-s`} className={look(f.state)}>{t[f.state]}</span>
              {why && <p className="wy" id={`${f.key}-w`}>{why}</p>}
            </Fragment>
          );
        })}
        <div className="row">
          {open?.state === 'check' && open.confirm && <button type="button" className="b" onClick={() => { moved.current = true; setSeen([...seen, open.name]); setSaid({ text: all.filter(f => look(f.state)).length > 1 ? '' : t.ready, bad: false }); }}>{open.confirm}</button>}
          <button ref={save} className="b p">{t.save}</button>
        </div>
      </form>
      <p className={said.bad ? 'st err' : 'st'} role="status">{said.text}</p>
    </div>
  );
}
