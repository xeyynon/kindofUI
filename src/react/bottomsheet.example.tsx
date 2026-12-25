import { useState } from 'react';
import { BottomSheet, SheetChoices } from './kindofui/react/bottomsheet';

const shops = [
  { value: 'station', label: 'Station Road shop', note: '400 m, open until 9 PM' }, { value: 'lake', label: 'Lake View market', note: '1.2 km, open until 8 PM' },
  { value: 'mill', label: 'Old Mill Lane', note: '2 km, open until 10 PM' }, { value: 'temple', label: 'Temple Street corner', note: '3.5 km, open until 7 PM' }
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [shop, setShop] = useState('station');

  return (
    <>
      <h2>Order 4821</h2>
      <p>2 kg mangoes, 1 jar of pickle</p>
      <p>Pick up at: <strong>{shops.find(s => s.value === shop)?.label}</strong></p>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>Change the shop</button>
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Pick up at">
        <SheetChoices options={shops} value={shop} onChoose={value => { setShop(value); setOpen(false); }} />
      </BottomSheet>
    </>
  );
}
