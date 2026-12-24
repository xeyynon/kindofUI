import { useState } from 'react';
import { DeletableList } from './kindofui/react/focusafter';

export default function App() {
  const [invoices, setInvoices] = useState(['1042', '1041', '1040', '1039'].map(id => ({ id, name: `Invoice ${id}` })));

  return <DeletableList items={invoices} onDelete={x => setInvoices(list => list.filter(i => i.id !== x.id))} empty="No invoices are left." />;
}
