import { useState } from 'react';
import { TreeView } from './kindofui/react/treeview';
import type { TreeItem } from './kindofui/react/treeview';

const file = (label: string): TreeItem => ({ id: label, label });
const loadInvoices = () => new Promise<TreeItem[]>(done => setTimeout(() => done(['Paint and brushes.pdf', 'Plumber, March.pdf', 'Tiles.pdf'].map(file)), 900)); // your request

const files: TreeItem[] = [
  { id: 'drawings', label: 'Drawings', children: [
    file('Floor plan.pdf'),
    file('Kitchen wall, version 4, with notes from the electrician.pdf'),
    { id: 'old', label: 'Old versions', children: [] }
  ] },
  { id: 'invoices', label: 'Invoices', load: loadInvoices },
  { id: 'photos', label: 'Photos', children: [file('Balcony before.jpg'), file('Balcony after.jpg')] },
  file('Budget.xlsx'),
  file('Contract.pdf')
];

export default function App() {
  const [open, setOpen] = useState('Floor plan.pdf');

  return <TreeView label="Harbour Street flat" items={files} defaultOpen={['drawings']} value={open} onValueChange={setOpen} note={`Open file: ${open}`} />;
}
