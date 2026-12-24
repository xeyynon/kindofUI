import { SearchAsYouType } from './kindofui/react/debounce';

const products = ['Desk lamp, brass', 'Floor lamp', 'Lampshade, linen', 'Lava lamp', 'Ladder shelf', 'Lunch box', 'Laundry basket'];

// Your server answers here. This one is slower for short text, as a busy one can be.
const search = async (text: string) => {
  await new Promise(r => setTimeout(r, Math.max(120, 900 - text.length * 170)));
  return products.filter(p => p.toLowerCase().includes(text.toLowerCase()));
};

export default function App() {
  return <SearchAsYouType label="Search products" placeholder="Type lamp quickly" search={search} itemKey={p => p}>{p => p}</SearchAsYouType>;
}
