import { CheckedForm } from './kindofui/react/aisure';

// Your model reads the receipt. These are fixed values.
export default function App() {
  return (
    <CheckedForm title="From the photo of your receipt" onSave={v => `Saved. The total is ${v.total}.` /* send the values to your server here */}
      fields={[
        { name: 'shop', label: 'Shop', value: 'Anand Stores', state: 'sure' },
        { name: 'date', label: 'Date', value: '14 Nov', state: 'sure' },
        { name: 'total', label: 'Total', value: '₹1,640', state: 'check', why: 'The 6 is faint. It can be an 8. Compare it with the paper.', confirm: 'The total is right' }
      ]} />
  );
}
