// Lazy loading (blur-up), from kindofui: https://kindofui.suryapratik.dev/patterns/lazyload
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import './lazyload.css';

export type LazyImageProps = Omit<ComponentProps<'img'>, 'loading' | 'ref'> & {
  src: string;
  alt: string;
  /** A CSS background that looks like the picture: a colour, a gradient, or url() with a very small copy. */
  preview: string;
  /** Width divided by height. The page keeps this space free, so nothing moves. */
  ratio?: number;
  /** A small text in the corner. */
  caption?: ReactNode;
};

/** The browser loads the picture when it comes near the screen. Until then, a blurred preview stands in its place. */
export function LazyImage({ src, alt, preview, ratio = 4 / 3, caption, onLoad, onError, className = '', style, ...rest }: LazyImageProps) {
  const [state, setState] = useState<{ src: string; ok: boolean }>();
  const image = useRef<HTMLImageElement>(null);
  const now = state?.src === src ? state : undefined;

  // The picture can be ready before React runs, for example from the cache.
  useEffect(() => { if (image.current?.complete && image.current.naturalWidth) setState({ src, ok: true }); }, [src]);

  return (
    <span className={`kui-lazyload im ${now?.ok ? 'ld' : ''} ${className}`.trim()} style={{ '--bg2': preview, aspectRatio: ratio, ...style } as CSSProperties}>
      <img {...rest} ref={image} src={src} alt={alt} loading="lazy" decoding="async"
        onLoad={e => { setState({ src, ok: true }); onLoad?.(e); }} onError={e => { setState({ src, ok: false }); onError?.(e); }} />
      {caption && <span>{caption}</span>}
    </span>
  );
}
