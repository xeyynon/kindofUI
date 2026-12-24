import { Stepper } from './kindofui/react/stepper';

export default function App() {
  return (
    <Stepper label="Order" defaultStep={1} steps={[
      { id: 'cart', label: 'Cart', content: 'Cart: 2 items · ₹1,840' },
      { id: 'address', label: 'Address', content: 'Deliver to: 14 MG Road, Pune 411001' },
      { id: 'payment', label: 'Payment', content: 'Pay with: UPI · name@okbank', next: 'Place order' },
      { id: 'done', label: 'Done', content: 'Order placed. Arriving Thursday.' }
    ]} />
  );
}
