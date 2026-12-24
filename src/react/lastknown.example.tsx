import { useEffect, useState } from 'react';
import { LastKnownValue } from './kindofui/react/lastknown';

export default function App() {
  const [data, setData] = useState({ orders: 1284, revenue: 4.21, when: '2 min ago' });
  const [updating, setUpdating] = useState(false);

  // Load the new numbers here. The old ones stay on the screen until they arrive.
  useEffect(() => {
    if (!updating) return;
    const timer = setTimeout(() => {
      setData(d => ({ orders: d.orders + 17, revenue: d.revenue + 0.06, when: 'Just updated' }));
      setUpdating(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, [updating]);

  return (
    <>
      <LastKnownValue label="Orders today" value={data.orders.toLocaleString('en-IN')} detail={`₹${data.revenue.toFixed(2)}L revenue`} when={data.when} updating={updating} />
      <p><button type="button" aria-disabled={updating} onClick={() => setUpdating(true)}>{updating ? 'Refreshing' : 'Refresh'}</button></p>
    </>
  );
}
