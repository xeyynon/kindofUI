import { useState } from 'react';
import { PhotoView } from './kindofui/react/backbutton';

const photos = ['linear-gradient(135deg, #c9d4f2, #8aa2ff)', 'linear-gradient(135deg, #f2d9c9, #e0a070)', 'linear-gradient(135deg, #cfe8d8, #6fbf8f)'];

export default function App() {
  const [open, setOpen] = useState<number>();

  return (
    <>
      <b>Desk lamps</b>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginTop: 8 }}>
        {photos.map((p, i) => <button key={p} type="button" aria-label={`Open photo ${i + 1}`} style={{ height: 46, border: 0, borderRadius: 6, background: p }} onClick={() => setOpen(i)} />)}
      </div>
      <PhotoView open={open !== undefined} onClose={() => setOpen(undefined)} label={`Photo ${(open ?? 0) + 1}`}>
        <div style={{ width: '60%', aspectRatio: 1.3, borderRadius: 8, background: photos[open ?? 0] }} />
      </PhotoView>
    </>
  );
}
