// User persona, from kindofui: https://kindofui.suryapratik.dev/patterns/persona
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './persona.css';

export type PersonaProps = ComponentProps<'div'> & {
  name: ReactNode;
  /** The work and the place of this person. */
  about: ReactNode;
  /** Initials, or an <img>. */
  picture: ReactNode;
  /** One sentence from your interviews. Do not make it up. */
  quote?: ReactNode;
};

/** One person that stands for a group of users. The children are the <PersonaPart>s. */
export function Persona({ name, about, picture, quote, className = '', children, ...rest }: PersonaProps) {
  return (
    <div {...rest} className={`kui-persona ${className}`.trim()}>
      <div className="hd"><i aria-hidden="true">{picture}</i><span><b>{name}</b><small>{about}</small></span>{quote && <em>{quote}</em>}</div>
      <div className="gr3">{children}</div>
    </div>
  );
}

export type PersonaPartProps = Omit<ComponentProps<'div'>, 'title'> & { title: ReactNode };

export function PersonaPart({ title, children, ...rest }: PersonaPartProps) {
  return <div {...rest}><b>{title}</b>{children}</div>;
}

/** A bar for a level, for example how well this person knows computers. */
export function PersonaLevel({ label, value }: { label: string; /** From 0 to 100. */ value: number }) {
  return <span className="mt2" role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${value}%` }} /></span>;
}
