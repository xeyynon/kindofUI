// Splash screen, from kindofui: https://kindofui.suryapratik.dev/patterns/splash
// SPDX-License-Identifier: MIT-0
import type { ComponentProps, ReactNode } from 'react';
import './splash.css';

const TEXTS = { loading: (name: string) => `${name} is loading`, ready: (name: string) => `${name} is ready` };

export type SplashScreenProps = ComponentProps<'div'> & {
  /** True until the first data is there. Never wait longer than the loading takes. */
  loading: boolean;
  name: string;
  /** A small picture, for example an <svg>. The name stands below it, so the picture needs no text of its own. */
  logo?: ReactNode;
  /** The app. It comes when the loading ends. */
  children: ReactNode;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** The first picture of an app, while it loads. It fills its box, so give the box a height, for example "100dvh". A screen reader hears when the app is ready. */
export function SplashScreen({ loading, name, logo, children, texts, className = '', ...rest }: SplashScreenProps) {
  const t = { ...TEXTS, ...texts };

  return (
    <div {...rest} className={`kui-splash ${className}`.trim()}>
      <p className="vh" role="status">{loading ? t.loading(name) : t.ready(name)}</p>
      {loading ? <div className="sp" aria-hidden="true">{logo}<b>{name}</b></div> : children}
    </div>
  );
}
