import { useState } from 'react';
import { Dropdown } from './kindofui/react/dropdown';

export default function App() {
  const [page, setPage] = useState('Shop');

  return (
    <>
      <Dropdown label="Neha ▾" header={<><b>Neha Kulkarni</b><small>neha@example.com</small></>} items={[
        { label: 'Profile', onSelect: () => setPage('Profile') },
        { label: 'Orders', onSelect: () => setPage('Orders') },
        { label: 'Subscriptions', onSelect: () => setPage('Subscriptions') },
        'line',
        { label: 'Sign out', onSelect: () => setPage('Signed out'), danger: true }
      ]} />
      <p>Page: {page}</p>
    </>
  );
}
