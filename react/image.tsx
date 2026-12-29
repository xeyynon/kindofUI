// Image, from kindofui: https://kindofui.suryapratik.dev/patterns/image
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './image.css';

export type PictureProps = Omit<ComponentProps<'img'>, 'ref'> & {
  src: string;
  /** What people need to know from the picture. The same words show when it does not load. */
  alt: string;
  /** Everyone reads the caption, so do not repeat the alt text. */
  caption?: ReactNode;
  /** The height of the place that the page keeps free, in pixels. */
  height?: number;
  /** Shows above the alt text when the picture does not load. */
  failedText?: string;
};

export function Picture({ src, alt, caption, height = 150, failedText = 'The picture did not load', onError, onLoad, className = '', ...rest }: PictureProps) {
  const [broken, setBroken] = useState('');
  const image = useRef<HTMLImageElement>(null);
  const failed = broken === src;

  // The picture can fail before React runs.
  useEffect(() => { const i = image.current; if (i?.complete && !i.naturalWidth) setBroken(src); }, [src]);

  return (
    <figure className={`kui-image ${className}`.trim()}>
      <div className={failed ? 'pic gone' : 'pic'} style={{ height }}>
        <img {...rest} ref={image} src={src} alt={failed ? '' : alt} onError={e => { setBroken(src); onError?.(e); }} onLoad={e => { setBroken(''); onLoad?.(e); }} />
        {failed && <div className="no"><b>{failedText}</b><span>{alt}</span></div>}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
