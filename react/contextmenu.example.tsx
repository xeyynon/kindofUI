import { useState } from 'react';
import { ContextMenuList } from './kindofui/react/contextmenu';

type Scan = { id: string; name: string; note: string };
const scans: Scan[] = [{ id: 'a', name: 'Lease 2027.pdf', note: '2 pages' }, { id: 'b', name: 'Electricity bill.pdf', note: '1 page' }, { id: 'c', name: 'Passport.jpg', note: 'Photo' }];

export default function App() {
  const [list, setList] = useState(scans);
  const [before, setBefore] = useState<Scan[]>();
  const [said, setSaid] = useState('Right-click a file, or use its button.');
  const change = (next: Scan[], words: string) => { setBefore(list); setList(next); setSaid(words); };

  return (
    <>
      <h2>Scans</h2>
      <ContextMenuList label="Scans" items={list} actions={[
        { label: 'Move to the top', onSelect: x => change([x, ...list.filter(y => y !== x)], `${x.name} is at the top.`) },
        { label: 'Make a copy', onSelect: x => { const name = x.name.replace(/(\.\w+)?$/, ' copy$1'); change(list.flatMap(y => y === x ? [x, { ...x, id: `${x.id}-${list.length}`, name }] : [y]), `Made ${name}.`); } },
        { label: 'Delete', danger: true, onSelect: x => change(list.filter(y => y !== x), `Deleted ${x.name}.`) }
      ]} />
      <p><span role="status">{said}</span> {before && <button type="button" onClick={() => { setList(before); setBefore(undefined); setSaid('Undone.'); }}>Undo</button>}</p>
    </>
  );
}
