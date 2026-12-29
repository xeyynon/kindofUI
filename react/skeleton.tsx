// Skeleton loading, from kindofui: https://kindofui.suryapratik.dev/patterns/skeleton
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, ReactNode } from 'react';
import './skeleton.css';

export type SkeletonProps = ComponentProps<'span'> & {
  width?: number | string;
  height?: number | string;
  /** A circle, for a picture of a person. */
  round?: boolean;
};

/** One grey shape. Give it the size of the content that takes its place. */
export function Skeleton({ width = '100%', height = 8, round = false, style, className = '', ...rest }: SkeletonProps) {
  return <span aria-hidden="true" {...rest} className={`kui-skeleton sk ${className}`.trim()} style={{ width, height, borderRadius: round ? '50%' : undefined, ...style }} />;
}

export type SkeletonAreaProps = ComponentProps<'div'> & {
  loading: boolean;
  /** What a screen reader says while the content loads. */
  label: string;
  /** The grey shapes. */
  placeholder: ReactNode;
};

/** Shows the grey shapes while the content loads, and then the content. */
export function SkeletonArea({ loading, label, placeholder, children, ...rest }: SkeletonAreaProps) {
  return (
    <div {...rest} aria-busy={loading}>
      <span className="kui-skeleton sr" role="status">{loading ? label : ''}</span>
      {loading ? placeholder : children}
    </div>
  );
}
