// Spatial UI, from kindofui: https://kindofui.suryapratik.dev/patterns/spatial
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './spatial.css';

export type SpatialTool = { id: string; label: string; icon: ReactNode };

export type SpatialWindowProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: ReactNode;
  /** Round buttons on a small bar that floats on the left edge. */
  tools?: readonly SpatialTool[];
  /** The id of the tool that is on. */
  tool?: string;
  onToolChange?: (id: string) => void;
  toolsLabel?: string;
};

/** A window of milky glass that floats in a room. The text is white, so the room behind it must not be too light. */
export function SpatialWindow({ title, tools = [], tool, onToolChange, toolsLabel = 'Tools', className = '', children, ...rest }: SpatialWindowProps) {
  return (
    <section {...rest} className={`kui-spatial win ${tools.length ? 'tools ' : ''}${className}`.trim()}>
      {tools.length > 0 && (
        <div className="orn" role="group" aria-label={toolsLabel}>
          {tools.map(t => <button key={t.id} type="button" aria-label={t.label} aria-pressed={t.id === tool} onClick={() => onToolChange?.(t.id)}><i className={t.id === tool ? 'on' : undefined}>{t.icon}</i></button>)}
        </div>
      )}
      <b>{title}</b>
      {children}
      <span className="grab" aria-hidden="true" />
    </section>
  );
}
