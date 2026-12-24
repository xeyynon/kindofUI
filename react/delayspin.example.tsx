import { useEffect, useState } from 'react';
import { DelayedSpinner } from './kindofui/react/delayspin';

export default function App() {
  const [wait, setWait] = useState(0); // milliseconds that the answer of the server takes

  // Load your data here.
  useEffect(() => {
    if (!wait) return;
    const timer = setTimeout(() => setWait(0), wait);
    return () => clearTimeout(timer);
  }, [wait]);

  return (
    <>
      <DelayedSpinner loading={wait > 0} label="Loading orders" style={{ padding: '7px 9px', border: '1px solid #e3e6ec', borderRadius: 8 }}>
        <b>Orders</b><br />1042 · Blue Door Cafe<br />1041 · Hill School<br />1040 · Rao and Sons
      </DelayedSpinner>
      <p><button type="button" onClick={() => setWait(150)}>Fast answer</button> <button type="button" onClick={() => setWait(900)}>Slow answer</button></p>
    </>
  );
}
