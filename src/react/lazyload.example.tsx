import { LazyImage } from './kindofui/react/lazyload';

const photos = [['Beach at sunset', '#f6d365', '#fda085'], ['Glacier lake', '#84fab0', '#8fd3f4'], ['Lavender field', '#a18cd1', '#fbc2eb'], ['Desert road', '#fccb90', '#d57eeb'], ['Harbour in fog', '#e0c3fc', '#8ec5fc'], ['Poppies', '#f093fb', '#f5576c'], ['Tide pool', '#4facfe', '#00f2fe'], ['Rice terraces', '#43e97b', '#38f9d7'], ['Mustard field', '#fa709a', '#fee140'], ['Night sky', '#30cfd0', '#330867']] as const;
// Use the address of your picture here. This one is a small drawing.
const picture = (a: string, b: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path fill="url(#g)" d="M0 0h400v300H0z"/><circle cx="300" cy="90" r="34" fill="#fff" opacity=".7"/></svg>`);

export default function App() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {photos.map(([name, a, b]) => <LazyImage key={name} src={picture(a, b)} alt={name} preview={`linear-gradient(135deg, ${a}, ${b})`} caption={name} />)}
    </div>
  );
}
