import { useState } from 'react';
import { Sheet } from './kindofui/react/scrim';

export default function App() {
  const [open, setOpen] = useState(false);
  const [order, setOrder] = useState('Date');
  const sort = (by: string) => { setOrder(by); setOpen(false); };

  return (
    <>
      <p>Trips by {order.toLowerCase()}: Goa, Munnar, Jaipur</p>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>Sort trips</button>

      <Sheet open={open} onClose={() => setOpen(false)} title="Sort trips" backdrop="dim">
        <button type="button" onClick={() => sort('Date')}>Date</button>
        <button type="button" onClick={() => sort('Price')}>Price</button>
      </Sheet>
    </>
  );
}
