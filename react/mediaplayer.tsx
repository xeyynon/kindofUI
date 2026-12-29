// Media player, from kindofui: https://kindofui.suryapratik.dev/patterns/mediaplayer
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './mediaplayer.css';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const TEXTS = {
  play: 'Play', pause: 'Pause', back: (s: number) => `Back ${s} s`, forward: (s: number) => `Forward ${s} s`, mute: 'Mute', speed: 'Speed', normal: 'Normal', position: 'Position', parts: 'What you hear',
  at: (now: number, all: number) => all < 60 ? `${now} seconds of ${all}` : `${clock(now)} of ${clock(all)}`, failed: 'This browser did not start the sound. Press Play again.'
};

export type MediaPlayerProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  /** The address of the sound file. */
  src: string;
  title: ReactNode;
  note?: ReactNode;
  /** The length in seconds, until the browser has read the file. */
  length?: number;
  /** What people hear, with the second where it starts. It is also for people who cannot hear the sound, so write down all words. */
  parts?: readonly { at: number; text: ReactNode }[];
  /** 1 is the normal speed. */
  speeds?: readonly number[];
  /** The seconds for Back and Forward. */
  step?: number;
  /** Your own words, for example for another language. */
  texts?: Partial<typeof TEXTS>;
};

/** A sound with its text. It never starts by itself. All controls are ordinary buttons and fields. */
export function MediaPlayer({ src, title, note, length = 0, parts = [], speeds = [0.75, 1, 1.5], step = 5, texts, className = '', ...rest }: MediaPlayerProps) {
  const t = { ...TEXTS, ...texts }, sound = useRef<HTMLAudioElement>(null);
  const [time, setTime] = useState(0), [read, setRead] = useState(0), [playing, setPlaying] = useState(false), [muted, setMuted] = useState(false), [said, setSaid] = useState('');
  const all = Math.floor(read || length), now = Math.min(all, Math.floor(time)), part = now > 0 || playing ? parts.map(p => p.at <= now).lastIndexOf(true) : -1;

  // The file can be ready before React listens.
  useEffect(() => { const s = sound.current; setRead(s && Number.isFinite(s.duration) ? s.duration : 0); setTime(s?.currentTime ?? 0); }, [src]);

  const go = (to: number) => { const next = Math.max(0, Math.min(all, to)); if (sound.current) sound.current.currentTime = next; setTime(next); };
  const press = () => {
    const s = sound.current;
    if (!s) return;
    setSaid('');
    if (!src) setSaid(t.failed);
    else if (!s.paused) s.pause();
    else { if (all && now >= all) go(0); s.play().catch((e: unknown) => { if (!(e instanceof DOMException && e.name === 'AbortError')) setSaid(t.failed); }); }
  };
  const speed = (value: number) => { if (sound.current) sound.current.defaultPlaybackRate = sound.current.playbackRate = value; };

  return (
    <div {...rest} className={`kui-mediaplayer ${className}`.trim()}>
      <audio ref={sound} src={src || undefined} muted={muted} preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
        onTimeUpdate={e => setTime(e.currentTarget.currentTime)} onDurationChange={e => { const d = e.currentTarget.duration; if (Number.isFinite(d)) setRead(d); }} />
      <b className="t">{title}</b>{note && <p className="by">{note}</p>}
      <div className="seekbar"><input type="range" className="pos" min={0} max={all} step={1} value={now} aria-label={t.position} aria-valuetext={t.at(now, all)} onChange={e => go(e.target.valueAsNumber)} /><span className="tm">{clock(now)} / {clock(all)}</span></div>
      <div className="r">
        <button type="button" className="play" onClick={press}><svg viewBox="0 0 16 16" aria-hidden="true"><path d={playing ? 'M4 2.5h3v11H4zM9 2.5h3v11H9z' : 'M4 2.5v11l9-5.5z'} fill="currentColor" /></svg><span>{playing ? t.pause : t.play}</span></button>
        <button type="button" onClick={() => go(now - step)}>{t.back(step)}</button><button type="button" onClick={() => go(now + step)}>{t.forward(step)}</button>
        <button type="button" aria-pressed={muted} onClick={() => setMuted(!muted)}>{t.mute}</button>
        {speeds.length > 1 && <label>{t.speed} <select defaultValue={1} onChange={e => speed(Number(e.target.value))}>{speeds.map(s => <option key={s} value={s}>{s === 1 ? t.normal : s}</option>)}</select></label>}
      </div>
      {parts.length > 0 && <ol className="tx" aria-label={t.parts}>{parts.map((p, i) => <li key={p.at} className={i === part ? 'now' : undefined} aria-current={i === part || undefined}><button type="button" onClick={() => go(p.at)}>{clock(p.at)}</button><span>{p.text}</span></li>)}</ol>}
      <p role="status">{said}</p>
    </div>
  );
}
