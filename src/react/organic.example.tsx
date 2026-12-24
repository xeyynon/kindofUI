import { OrganicCard } from './kindofui/react/organic';

const plant = (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 92 C50 62 50 40 50 14" stroke="#2f5d3a" strokeWidth="3" fill="none" />
    <path d="M50 56 C30 51 20 36 22 22 C38 24 48 38 50 56Z" fill="#3e7c4f" />
    <path d="M50 42 C68 38 78 24 76 12 C60 14 52 26 50 42Z" fill="#4f9461" />
    <path d="M50 72 C70 70 82 58 82 46 C66 46 54 56 50 72Z" fill="#3e7c4f" />
  </svg>
);

export default function App() {
  return (
    <OrganicCard art={plant} label="Indoor plants" title="Monstera Deliciosa">
      <p>Loves bright, indirect light. Water once a week.</p>
      <span className="row"><b>₹1,249</b><button type="button">Add to basket</button></span>
    </OrganicCard>
  );
}
