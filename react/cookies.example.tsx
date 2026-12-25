import { useRef, useState } from 'react';
import { CookieBanner } from './kindofui/react/cookies';

export default function App() {
  const [open, setOpen] = useState(true);
  const settings = useRef<HTMLButtonElement>(null);
  // In your app, keep the answer here, and count visits only after a yes.
  const keep = (accepted: boolean) => console.info(accepted ? 'Count visits' : 'Count nothing');

  return (
    <>
      <CookieBanner open={open} title="Cookies on this site" onAnswer={keep} onClose={() => setOpen(false)} returnTo={settings} texts={{
        accept: 'Accept counting', reject: 'Reject counting',
        accepted: 'You accepted the counting of visits. You can change this at the end of each page, under Cookie settings.',
        rejected: 'You rejected the counting of visits. We set only the cookie for the basket. You can change this at the end of each page, under Cookie settings.'
      }}>We need one cookie for your basket. May we also count visits? The numbers show us which pages are hard to use.</CookieBanner>
      <h2>Ladder Street Bakery</h2>
      <p>Rye bread, baked at 5 AM. Order by 8 PM and collect it the next morning.</p>
      <button type="button" ref={settings} onClick={() => setOpen(true)}>Cookie settings</button>
    </>
  );
}
