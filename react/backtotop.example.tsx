import { useRef } from 'react';
import { BackToTop } from './kindofui/react/backtotop';

const products = ['Kurta', 'Sneakers', 'Tote', 'Watch', 'Scarf', 'Jeans', 'Shirt', 'Cap', 'Wallet', 'Sandals', 'Jacket', 'Saree', 'Belt', 'Mug', 'Lamp', 'Rug', 'Vase', 'Pillow'];

export default function App() {
  const list = useRef<HTMLDivElement>(null);

  return (
    <div style={{ position: 'relative' }}>
      <div ref={list} role="region" aria-label="Product list" tabIndex={0} style={{ height: 260, overflowY: 'auto' }}>
        <b>All products</b>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 10 }}>
          {products.map((p, i) => <div key={p} style={{ aspectRatio: 1, borderRadius: 8, padding: 5, background: `hsl(${i * 37 % 360} 50% 33%)`, color: '#fff', fontSize: 10 }}>{p}</div>)}
        </div>
      </div>
      <BackToTop label="Back to top" box={list} />
    </div>
  );
}
