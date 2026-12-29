// Live collaboration, from kindofui: https://kindofui.suryapratik.dev/patterns/collab
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './collab.css';

export type Peer = {
  name: string;
  /** One or two letters. */
  initials: string;
  color: string;
  /** The colour of the text on it. Leave it out for white. */
  ink?: string;
};

export type PeersBarProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  peers: readonly Peer[];
  /** The names of the list and of the others, for a screen reader. */
  label: string;
  /** More people than this show as a number. */
  max?: number;
  moreLabel?: (n: number) => string;
};

/** The name of the document and the people who are in it now. */
export function PeersBar({ title, peers, label, max = 3, moreLabel = n => `and ${n} more`, className = '', ...rest }: PeersBarProps) {
  const more = peers.length - max;
  return (
    <div {...rest} className={`kui-collab tb ${className}`.trim()}>
      <b>{title}</b>
      <span className="avs" role="group" aria-label={label}>
        {peers.slice(0, max).map(p => <i key={p.name} role="img" aria-label={p.name} title={p.name} style={{ background: p.color, color: p.ink }}>{p.initials}</i>)}
        {more > 0 && <em role="img" aria-label={moreLabel(more)}>+{more}</em>}
      </span>
    </div>
  );
}

type Mark = { peer: Pick<Peer, 'name' | 'color' | 'ink'> };
const color = (peer: Mark['peer'], style?: CSSProperties) => ({ '--c': peer.color, ...style } as CSSProperties);

/** The pointer of another person. It stands in the nearest box with "position: relative". x and y are percent of that box. */
export function PeerCursor({ peer, x, y, style, className = '', ...rest }: Omit<ComponentProps<'span'>, 'children'> & Mark & { x: number; y: number }) {
  return (
    <span aria-hidden="true" {...rest} className={`kui-collab cur ${className}`.trim()} style={color(peer, { left: `${x}%`, top: `${y}%`, ...style })}>
      <svg viewBox="0 0 14 14"><path d="M1 1 L13 6 L7 7.5 L5 13 Z" /></svg>
      <em style={{ color: peer.ink }}>{peer.name}</em>
    </span>
  );
}

/** The place in the text where another person types. */
export function PeerCaret({ peer, style, className = '', ...rest }: Omit<ComponentProps<'span'>, 'children'> & Mark) {
  return <span aria-hidden="true" title={peer.name} {...rest} className={`kui-collab caret ${className}`.trim()} style={color(peer, style)} />;
}

/** Text that another person selected. */
export function PeerSelection({ peer, style, className = '', ...rest }: ComponentProps<'mark'> & Mark) {
  return <mark title={peer.name} {...rest} className={`kui-collab sel ${className}`.trim()} style={color(peer, style)} />;
}
