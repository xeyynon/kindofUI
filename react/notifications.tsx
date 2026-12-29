// Notification center, from kindofui: https://kindofui.suryapratik.dev/patterns/notifications
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './notifications.css';

export type Notification = {
  id: string | number;
  /** One or two letters, or a picture. */
  sign: ReactNode;
  /** The colour behind the sign. The letters are white. */
  color?: string;
  text: ReactNode;
  /** For example "2 min ago". */
  time: ReactNode;
  unread?: boolean;
};

export type NotificationsProps = Omit<ComponentProps<'div'>, 'children'> & {
  items: readonly Notification[];
  onMarkAllRead: () => void;
  /** Leave it out, and the component opens and closes itself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The side of the bell that the list lines up with. */
  align?: 'start' | 'end';
  /** Shows when there are no items. */
  empty?: ReactNode;
  /** The title of the list. */
  heading?: ReactNode;
  /** The button that marks all items. */
  markAllLabel?: ReactNode;
  /** The name of the bell, for a screen reader. */
  bellLabel?: (unread: number) => string;
  /** Hidden text before an unread item. The eye sees the colour. */
  unreadLabel?: string;
};

/** A bell with the number of unread items, and the list that it shows and hides. */
export function Notifications({ items, onMarkAllRead, open, defaultOpen = false, onOpenChange, align = 'end', empty = 'Nothing new.', heading = 'Notifications', markAllLabel = 'Mark all as read', bellLabel = n => `Notifications, ${n || 'none'} unread`, unreadLabel = 'Unread', className = '', ...rest }: NotificationsProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultOpen);
  const bell = useRef<HTMLButtonElement>(null);
  const now = open ?? own;
  const unread = items.filter(i => i.unread).length;

  const set = (next: boolean) => {
    if (open === undefined) setOwn(next);
    onOpenChange?.(next);
  };

  return (
    <div {...rest} className={`kui-notifications ${className}`.trim()}
      onKeyDown={e => { if (e.key === 'Escape' && now) { e.preventDefault(); e.stopPropagation(); set(false); bell.current?.focus(); } }}>
      <button ref={bell} type="button" className="bell" aria-expanded={now} aria-controls={now ? id : undefined} aria-label={bellLabel(unread)} onClick={() => set(!now)}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
        {unread > 0 && <span className="bdg">{unread > 99 ? '99+' : unread}</span>}
      </button>
      {now && (
        <div className={align === 'start' ? 'pnl start' : 'pnl'} id={id}>
          <div className="ph"><b>{heading}</b>{unread > 0 && <button type="button" onClick={() => { onMarkAllRead(); bell.current?.focus(); }}>{markAllLabel}</button>}</div>
          {items.map(i => (
            <div key={i.id} className={i.unread ? 'nt un' : 'nt'}>
              <i aria-hidden="true" style={{ background: i.color ?? '#475569' }}>{i.sign}</i>
              <span><span>{i.unread && <span className="vh">{unreadLabel}. </span>}{i.text}</span><small>{i.time}</small></span>
            </div>
          ))}
          {!items.length && <div className="nt">{empty}</div>}
        </div>
      )}
    </div>
  );
}
