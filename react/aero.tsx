// Windows Aero, from kindofui: https://kindofui.suryapratik.dev/patterns/aero
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, CSSProperties } from 'react';
import './aero.css';

export type AeroWindowProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: string;
  /** The color of the glass, from 0 to 360. */
  hue?: number;
  /** From 0 to 100. */
  saturation?: number;
  /** How much color the glass has, from 0 to 100. */
  strength?: number;
  /** A plain frame, for people who do not want to see through it. */
  solid?: boolean;
  /** With this, the window has a red close button. */
  onClose?: () => void;
  closeLabel?: string;
};

/** A window with a frame of tinted glass. The text stands on a white part. Put it over a picture, because glass over a plain color shows nothing. */
export function AeroWindow({ title, hue = 205, saturation = 75, strength = 40, solid = false, onClose, closeLabel = 'Close', style, className = '', children, ...rest }: AeroWindowProps) {
  return (
    <section aria-label={title} {...rest} className={`kui-aero win ${solid ? 'solid ' : ''}${className}`.trim()} style={{ '--h': hue, '--s': `${saturation}%`, '--k': strength / 100, ...style } as CSSProperties}>
      <div className="tb"><b>{title}</b>{onClose && <button type="button" className="x" aria-label={closeLabel} onClick={onClose} />}</div>
      <div className="bd">{children}</div>
    </section>
  );
}
