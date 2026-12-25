import { useEffect, useState } from 'react';
import { ReservedSlot } from './kindofui/react/reserve';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [banner, setBanner] = useState('');
  const [said, setSaid] = useState('');

  // The banner comes late. In your app, this is a request to a server.
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => { setBanner('Free delivery this week'); setLoading(false); }, 900);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <ReservedSlot height={34}>{banner && <div className="ban">{banner}</div>}</ReservedSlot>
      <button type="button" onClick={() => setSaid('You tapped Buy again.')}>Buy again</button>
      <button type="button" onClick={() => setSaid('You tapped Cancel order.')}>Cancel order</button>
      <button type="button" onClick={() => { setBanner(''); setSaid(''); setLoading(true); }}>Load the page</button>
      <p role="status">{said}</p>
    </div>
  );
}
