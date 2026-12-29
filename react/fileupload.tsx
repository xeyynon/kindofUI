// File upload, from kindofui: https://kindofui.suryapratik.dev/patterns/fileupload
// SPDX-License-Identifier: MIT-0
'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './fileupload.css';

const MB = 1048576;

const TEXTS = {
  choose: 'Choose files',
  drop: 'or drop them here',
  list: 'Your files',
  cancel: 'Cancel',
  remove: 'Remove',
  retry: 'Retry',
  progress: (done: string, all: string) => `${done} of ${all}`,
  uploaded: (all: string) => `${all}, uploaded`,
  stopped: 'The connection stopped.',
  tooMany: (max: number) => `You can add ${max} ${max === 1 ? 'file' : 'files'} at most.`,
  wrongType: (name: string, types: string) => `${name} must be one of these: ${types}.`,
  tooBig: (name: string, max: string) => `${name} must be ${max} or smaller.`,
  /** Writes a number of bytes. */
  size: (n: number) => n >= MB ? `${(n / MB).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`,
  emptyFile: (name: string) => `${name} is empty.`,
  saidDone: (name: string) => `${name} uploaded.`,
  saidFailed: (name: string) => `${name} did not upload.`,
  saidRemoved: (name: string) => `${name} removed.`
};

export type FileUploadProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  /** The rules, for example "PDF, JPG or PNG. Up to 5 MB each, 3 files at most." They show before the choice. */
  rules: ReactNode;
  /** Sends one file. Call progress with the bytes that are sent. Stop when the signal aborts. */
  upload: (file: File, progress: (sent: number) => void, signal: AbortSignal) => Promise<void>;
  /** Runs when somebody takes away a file that is already uploaded. */
  onRemove?: (file: File) => void;
  /** The ends of the names that you take, for example ['.pdf', '.jpg']. */
  types?: readonly string[];
  /** Bytes. */
  maxSize?: number;
  maxFiles?: number;
  /** Shows while there are no files. */
  empty?: ReactNode;
  /** Your own words, for example in another language. */
  texts?: Partial<typeof TEXTS>;
};

type Row = { id: number; file: File; sent: number; state: 'sending' | 'done' | 'failed'; stop: AbortController };

export function FileUpload({ title, rules, upload, onRemove, types = [], maxSize = Infinity, maxFiles = Infinity, empty, texts, className = '', ...rest }: FileUploadProps) {
  const t = { ...TEXTS, ...texts };
  const id = useId();
  const [rows, setRows] = useState<readonly Row[]>([]);
  const [over, setOver] = useState(false);
  const [error, setError] = useState('');
  const [said, setSaid] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const next = useRef(1);
  const running = useRef(new Set<AbortController>());
  useEffect(() => { const all = running.current; return () => all.forEach(s => s.abort()); }, []);

  const change = (rowId: number, part: Partial<Row>) => setRows(all => all.map(r => r.id === rowId ? { ...r, ...part } : r));

  const send = async (row: Row) => {
    running.current.add(row.stop);
    try {
      await upload(row.file, sent => { if (!row.stop.signal.aborted) change(row.id, { sent: Math.min(sent, row.file.size) }); }, row.stop.signal);
      if (!row.stop.signal.aborted) { change(row.id, { state: 'done' }); setSaid(t.saidDone(row.file.name)); }
    } catch {
      if (!row.stop.signal.aborted) { change(row.id, { state: 'failed' }); setSaid(t.saidFailed(row.file.name)); }
    }
    running.current.delete(row.stop);
  };

  const take = (files: Iterable<File>) => {
    const add: Row[] = [];
    let wrong = '';
    for (const file of files) {
      const problem = rows.length + add.length >= maxFiles ? t.tooMany(maxFiles)
        : types.length && !types.some(x => file.name.toLowerCase().endsWith(x.toLowerCase())) ? t.wrongType(file.name, types.map(x => x.replace('.', '').toUpperCase()).join(', '))
        : file.size > maxSize ? t.tooBig(file.name, t.size(maxSize))
        : !file.size ? t.emptyFile(file.name) : '';
      if (problem) wrong = problem;
      else add.push({ id: next.current++, file, sent: 0, state: 'sending', stop: new AbortController() });
    }
    setError(wrong);
    setRows(all => [...all, ...add]);
    add.forEach(r => void send(r));
  };

  // The row goes away, so the focus moves to a place that stays.
  const remove = (row: Row) => {
    row.stop.abort();
    setRows(all => all.filter(r => r.id !== row.id));
    setError('');
    setSaid(t.saidRemoved(row.file.name));
    input.current?.focus();
    if (row.state === 'done') onRemove?.(row.file);
  };
  const retry = (row: Row, list: HTMLElement | null) => {
    const again: Row = { ...row, sent: 0, state: 'sending', stop: new AbortController() };
    change(row.id, again);
    list?.querySelector<HTMLElement>('.out')?.focus();
    void send(again);
  };

  return (
    <div {...rest} className={`kui-fileupload ${className}`.trim()}>
      <b id={`${id}-t`}>{title}</b>
      <div className={over ? 'dz over' : 'dz'} onDragEnter={e => { e.preventDefault(); setOver(true); }} onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={e => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}>
        <input ref={input} type="file" id={id} className="sr" multiple={maxFiles > 1} accept={types.join(',') || undefined} aria-describedby={`${id}-t ${id}-h`}
          onChange={e => { take([...e.target.files ?? []]); e.target.value = ''; }} />
        <label htmlFor={id}>{t.choose}</label><span>{t.drop}</span>
      </div>
      <p className="h" id={`${id}-h`}>{rules}</p>
      <p className="er" role="alert">{error}</p>
      <ul aria-label={t.list} hidden={!rows.length}>
        {rows.map(r => {
          const name = r.file.name, all = t.size(r.file.size), out = r.state === 'sending' ? t.cancel : t.remove;
          return (
            <li key={r.id} className={r.state === 'failed' ? 'fail' : undefined}>
              <b title={name}>{name}</b>
              <small>{r.state === 'done' ? t.uploaded(all) : r.state === 'failed' ? t.stopped : t.progress(t.size(r.sent), all)}</small>
              <div>
                {r.state === 'failed' && <button type="button" aria-label={`${t.retry} ${name}`} onClick={e => retry(r, e.currentTarget.parentElement)}>{t.retry}</button>}
                <button type="button" className="out" aria-label={`${out} ${name}`} onClick={() => remove(r)}>{out}</button>
              </div>
              {r.state !== 'done' && <progress max={r.file.size} value={r.sent} aria-label={name} />}
            </li>
          );
        })}
      </ul>
      {!rows.length && empty && <p className="no">{empty}</p>}
      <p className="sr" role="status">{said}</p>
    </div>
  );
}
