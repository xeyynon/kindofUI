// Connect an app to the AI, from kindofui: https://kindofui.suryapratik.dev/patterns/aiaccess
// SPDX-License-Identifier: MIT-0
'use client';
import { useRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './aiaccess.css';

export type AccessChoice = 'always' | 'ask' | 'never';
export type AccessRight = { id: string; /** What the AI can do, for example "Delete events". */ label: string; choice: AccessChoice; /** The other app or the company does not allow it. */ blocked?: boolean };

const TEXTS = { always: 'Always allow', ask: 'Ask each time', never: 'Never', blocked: 'Blocked', connect: 'Connect', later: 'Not now', disconnect: 'Disconnect', accept: 'Use it to read only' };

export type AppAccessProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** Why the AI needs the app now. */
  why: ReactNode;
  rights: readonly AccessRight[];
  onChoice: (id: string, choice: AccessChoice) => void;
  connected: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
  onLater: () => void;
  /** The app allows less than the person chose, and the person did not answer yet. onAccept goes on with less. */
  limited?: boolean;
  onAccept?: () => void;
  /** What the AI can or cannot do now. */
  message?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

/** Connects another app to the assistant. Each right has its own choice. */
export function AppAccess({ title, why, rights, onChoice, connected, onConnect, onDisconnect, onLater, limited = false, onAccept, message, texts, className = '', ...rest }: AppAccessProps) {
  const t = { ...TEXTS, ...texts };
  const main = useRef<HTMLButtonElement>(null);
  const ask = connected && limited;

  return (
    <div {...rest} className={`kui-aiaccess ${className}`.trim()}>
      <b className="t">{title}</b>
      <p className="wy">{why}</p>
      <div className="ls">
        {rights.map(r => (
          <label key={r.id}>
            <span>{r.label}</span>
            <select value={r.blocked ? 'never' : r.choice} disabled={r.blocked} onChange={e => onChoice(r.id, e.target.value as AccessChoice)}>
              <option value="always">{t.always}</option><option value="ask">{t.ask}</option><option value="never">{r.blocked ? t.blocked : t.never}</option>
            </select>
          </label>
        ))}
      </div>
      <p className={ask ? 'st err' : 'st'} role="status">{message}</p>
      <div className="row">
        <button ref={main} type="button" className={ask || !connected ? 'b p' : 'b'} onClick={e => { if (e.detail > 1) return; if (ask) onAccept?.(); else if (connected) onDisconnect(); else onConnect(); }}>{ask ? t.accept : connected ? t.disconnect : t.connect}</button>
        {(ask || !connected) && <button type="button" className="b" onClick={() => { if (!ask) return onLater(); onDisconnect(); main.current?.focus({ preventScroll: true }); }}>{ask ? t.disconnect : t.later}</button>}
      </div>
    </div>
  );
}
