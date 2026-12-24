import { useId, useState } from 'react';
import { Link } from './kindofui/react/link';

export default function App() {
  const refund = useId();
  const [cancelled, setCancelled] = useState(false);

  return (
    <>
      <p>You get the full fare back. Read <Link href={`#${refund}`}>how long a refund takes</Link> before you write to us.</p>
      <p>To ask by post, print the <Link href="data:text/plain,Refund%20form%0AName%3A" download="refund-form.txt">refund form (TXT, 1 KB)</Link>.</p>
      <p><Link href="https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html" newTab>W3C on link purpose</Link></p>
      {/* This changes something, so it is a button and not a link. */}
      <p><button type="button" onClick={() => setCancelled(!cancelled)}>{cancelled ? 'Undo' : 'Cancel my ticket'}</button> <span role="status">{cancelled && 'Ticket cancelled.'}</span></p>
      <h3 id={refund}>How long a refund takes</h3>
      <p>Cards take 5 to 7 days. UPI takes 1 day.</p>
    </>
  );
}
