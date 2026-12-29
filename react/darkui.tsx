// Dark UI, from kindofui: https://kindofui.suryapratik.dev/patterns/darkui
// SPDX-License-Identifier: MIT-0
'use client';
import type { ComponentProps, ReactNode } from 'react';
import './darkui.css';

export type Track = { title: string; artist: string; /** In seconds. */ length: number };

export type DarkPlayerProps = Omit<ComponentProps<'section'>, 'children'> & {
  track: Track;
  /** The picture of the album. */
  art?: ReactNode;
  /** Where the track is now, in seconds. */
  position: number;
  playing: boolean;
  onPlayingChange: (playing: boolean) => void;
  onPrevious: () => void;
  onNext: () => void;
  queue?: readonly Track[];
  labels?: typeof words;
};

const words = { player: 'Player', previous: 'Previous', play: 'Play', pause: 'Pause', next: 'Next', upNext: 'Up next', position: 'Position' };
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

/** A music player on a dark surface. It shows the state that you give it: the sound stays in your app. */
export function DarkPlayer({ track, art, position, playing, onPlayingChange, onPrevious, onNext, queue = [], labels = words, className = '', ...rest }: DarkPlayerProps) {
  return (
    <section aria-label={labels.player} {...rest} className={`kui-darkui ${className}`.trim()}>
      <div className="art">{art}</div>
      <div>
        <div className="t">{track.title}</div><div className="a">{track.artist}</div>
        <div className="prog" role="progressbar" aria-label={labels.position} aria-valuenow={Math.floor(position)} aria-valuemin={0} aria-valuemax={track.length} aria-valuetext={`${clock(position)} / ${clock(track.length)}`}><i style={{ width: `${Math.min(100, position / track.length * 100)}%` }} /></div>
        <div className="time"><span>{clock(position)}</span><span>{clock(track.length)}</span></div>
        <div className="ctl">
          <button type="button" aria-label={labels.previous} onClick={onPrevious}>⏮︎</button>
          <button type="button" className="play" aria-label={playing ? labels.pause : labels.play} onClick={() => onPlayingChange(!playing)}>{playing ? '❚❚' : '▶︎'}</button>
          <button type="button" aria-label={labels.next} onClick={onNext}>⏭︎</button>
        </div>
      </div>
      {queue.length > 0 && <ul className="list" role="list" aria-label={labels.upNext}>{queue.map((q, i) => <li key={q.title}><span>{i === 0 && `${labels.upNext}: `}{q.title} <b>{clock(q.length)}</b></span></li>)}</ul>}
    </section>
  );
}
