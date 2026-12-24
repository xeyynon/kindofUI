import { useRef, useState } from 'react';
import { Tour } from './kindofui/react/tour';

export default function App() {
  const [open, setOpen] = useState(false);
  const board = useRef<HTMLButtonElement>(null), search = useRef<HTMLButtonElement>(null), share = useRef<HTMLButtonElement>(null);

  return (
    <>
      <p><button type="button" ref={search}>Search</button> <button type="button" ref={share}>Share</button></p>
      <p><button type="button" ref={board}>+ New board</button></p>
      <button type="button" onClick={() => setOpen(true)}>Start the tour again</button>

      <Tour open={open} onClose={() => setOpen(false)} steps={[
        { target: board, title: 'Make your first board', text: 'A board holds one project.' },
        { target: search, title: 'Find anything', text: 'Search looks in every board.' },
        { target: share, title: 'Work together', text: 'Share a board by link or email.' }
      ]} />
    </>
  );
}
