import { useState } from 'react';
import { EditableFields } from './kindofui/react/inlineedit';

export default function App() {
  const [rows, setRows] = useState([
    { id: 'name', label: 'Name', value: 'Asha Flour Mill' },
    { id: 'phone', label: 'Phone', value: '0484 555 0127' },
    { id: 'note', label: 'Note', value: 'Delivers on Tuesday. Ring twice.', optional: true }
  ]);

  const save = (id: string, value: string) => {
    if (id === 'phone' && !/^[\d +()-]{6,}$/.test(value)) return 'Enter a phone number with at least 6 digits.';
    setRows(rows.map(r => r.id === id ? { ...r, value } : r));
    return '';
  };

  return (
    <>
      <h2>Supplier</h2>
      <EditableFields rows={rows} onSave={save} />
    </>
  );
}
