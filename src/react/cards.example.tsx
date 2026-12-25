import { Card, CardGrid } from './kindofui/react/cards';

const stays = [
  { name: 'Goa beach villa', stars: '4.8', price: '₹8,400', colors: '#fbbf24,#f97316' },
  { name: 'Munnar tea estate', stars: '4.9', price: '₹5,200', colors: '#34d399,#0f766e' },
  { name: 'Manali cabin', stars: '4.7', price: '₹3,900', colors: '#93c5fd,#4f46e5' },
  { name: 'Jaipur haveli', stars: '4.6', price: '₹6,100', colors: '#fda4af,#be185d' },
  { name: 'Udaipur lake room', stars: '4.9', price: '₹7,300', colors: '#c4b5fd,#7c3aed' },
  { name: 'Rishikesh camp', stars: '4.5', price: '₹2,800', colors: '#fde68a,#ca8a04' }
];

export default function App() {
  return (
    <CardGrid columns={3} aria-label="Places to stay">
      {stays.map(s => (
        // Use <img src="..." alt="..." /> for a real picture.
        <Card key={s.name} title={<a href="#stay">{s.name}</a>} media={<div style={{ background: `linear-gradient(135deg,${s.colors})` }} />}>
          <span>★ {s.stars}</span>
          <span className="pr">{s.price} / night</span>
        </Card>
      ))}
    </CardGrid>
  );
}
