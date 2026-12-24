import { useState } from 'react';
import { GroupedList } from './kindofui/react/list';

const week = [
  { id: 'today', title: 'Today', items: [
    { id: 1, lead: <time>9:30</time>, text: 'Van service' },
    { id: 2, lead: <time>13:00</time>, text: 'Lunch with Imran and the new tenants from the second floor', note: 'Udupi Corner' },
    { id: 3, lead: <time>18:15</time>, text: 'Swimming class' }
  ] },
  { id: 'tomorrow', title: 'Tomorrow', items: [], empty: 'Nothing planned.' },
  { id: 'friday', title: 'Friday', items: [{ id: 4, lead: <time>10:00</time>, text: 'Dentist', note: 'Bring the X-ray' }] }
];

export default function App() {
  const [lines, setLines] = useState(false);

  return (
    <>
      <GroupedList groups={week} lines={lines} />
      <p><label><input type="checkbox" checked={lines} onChange={e => setLines(e.target.checked)} /> Line after each item</label></p>
    </>
  );
}
