import { useState } from 'react';
import { SubmitOnceButton } from './kindofui/react/doublesubmit';

export default function App() {
  const [orders, setOrders] = useState<string[]>([]);

  const pay = async (key: string) => {
    await new Promise(r => setTimeout(r, 1500)); // send the order and the key to your server here
    setOrders(all => [...all, key]);
  };

  return (
    <>
      <SubmitOnceButton onPress={pay} pending="Paying…" done="Paid">Pay ₹499</SubmitOnceButton>
      <ol aria-label="Orders" aria-live="polite">{orders.map((key, i) => <li key={key}>Order {1041 + i}, ₹499 charged</li>)}</ol>
    </>
  );
}
