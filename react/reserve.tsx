// Reserve space (no layout shift), from kindofui: https://kindofui.suryapratik.dev/patterns/reserve
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, CSSProperties } from 'react';
import './reserve.css';

export type ReservedSlotProps = ComponentProps<'div'> & {
  /** The height in pixels, for text and banners. Take the height of the largest content. */
  height?: number;
  /** The shape of a picture or a video, for example "16 / 9". */
  ratio?: string;
};

/** Keeps the room for something that comes late, such as a banner or a picture. The parts below it never move. Put the content in when it is there. */
export function ReservedSlot({ height, ratio, children, className = '', style, ...rest }: ReservedSlotProps) {
  const room: CSSProperties = { minHeight: height, aspectRatio: ratio, ...style };
  return <div {...rest} className={`kui-reserve ${className}`.trim()}><div className="slot keep" style={room}>{children}</div></div>;
}
