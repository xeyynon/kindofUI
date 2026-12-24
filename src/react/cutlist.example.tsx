import { CutTable } from './kindofui/react/cutlist';

const sizes = [3, 1, 6, 2, 4, 1, 2, 5, 1, 3, 2, 1];

export default function App() {
  return (
    <CutTable caption="Orders to pack today" columns={['Order', 'Size']} rows={sizes.map((n, i) => [1041 + i, `${n} ${n === 1 ? 'item' : 'items'}`])}
      texts={{ count: (n, all) => `Showing ${n} of ${all} orders` }} />
  );
}
