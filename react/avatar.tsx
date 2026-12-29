// Avatar, from kindofui: https://kindofui.suryapratik.dev/patterns/avatar
// SPDX-License-Identifier: MIT-0
'use client';
import { useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './avatar.css';

/** "Kavya Rao" gives "KR". */
function initials(name: string) {
  const words = name.trim().split(/\s+/);
  return [words[0], words.length > 1 ? words.at(-1) : ''].map(w => [...(w ?? '')][0] ?? '').join('').toUpperCase();
}

const tones = ['', 'k1', 'k2'] as const;

export type AvatarProps = Omit<ComponentProps<'span'>, 'children'> & {
  /** Leave it out for a guest: an icon shows. */
  name?: string;
  /** The address of a picture. The initials show when it does not load. */
  src?: string;
  /** One of three colours. */
  tone?: 0 | 1 | 2;
  /** What a screen reader says for a guest. */
  guestLabel?: string;
  /** True when the name stands next to the avatar, so a screen reader does not say it twice. */
  quiet?: boolean;
};

export function Avatar({ name, src, tone = 0, guestLabel = 'Guest', quiet, className = '', ...rest }: AvatarProps) {
  const [broken, setBroken] = useState<string>();
  const picture = src !== undefined && src !== broken;
  // The picture can fail before React starts, so the ref looks at it once more.
  const look = (img: HTMLImageElement | null) => { if (img?.complete && !img.naturalWidth) setBroken(src); };

  return (
    <span {...rest} role={quiet ? undefined : 'img'} aria-label={quiet ? undefined : name ?? guestLabel} aria-hidden={quiet || undefined} title={quiet ? undefined : name}
      className={`kui-avatar a ${tones[tone]} ${className}`.trim()}>
      {picture ? <img key={src} ref={look} alt="" src={src} onError={() => setBroken(src)} />
        : name ? initials(name)
        : <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="7" r="3.2" /><path d="M3.5 17c.6-3.6 3.2-5.2 6.5-5.2s5.9 1.6 6.5 5.2z" /></svg>}
    </span>
  );
}

export type AvatarStackProps = Omit<ComponentProps<'div'>, 'children'> & {
  people: readonly { name: string; src?: string }[];
  /** How many show before the button that shows the others. */
  max?: number;
  /** What a screen reader says for the button "+3". */
  moreLabel?: (count: number) => string;
  /** The button that folds the row again. */
  fewer?: ReactNode;
};

/** A row of avatars. A long row folds behind a button. */
export function AvatarStack({ people, max = 4, moreLabel = n => `Show ${n} more people`, fewer = 'Fewer', className = '', ...rest }: AvatarStackProps) {
  const [all, setAll] = useState(false);
  const more = people.length - max;

  return (
    <div {...rest} className={`kui-avatar ${className}`.trim()}>
      <div className="stk">
        {(all ? people : people.slice(0, max)).map((p, i) => <Avatar key={p.name} {...p} tone={([0, 1, 2] as const)[i % 3]} />)}
        {more > 0 && <button type="button" aria-expanded={all} aria-label={all ? undefined : moreLabel(more)} onClick={() => setAll(!all)}>{all ? fewer : `+${more}`}</button>}
      </div>
    </div>
  );
}
