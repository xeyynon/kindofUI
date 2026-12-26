import { Shelf, ShelfItem } from './kindofui/react/shelf';

const shows = [['Monsoon Diaries', 62, '#7c3aed,#db2777'], ['The Last Over', 30, '#0369a1,#1e3a8a'], ['Spice Route', 85, '#b45309,#b91c1c'],
  ['Night Shift', 12, '#047857,#064e3b'], ['Hill Station', 50, '#64748b,#0f172a'], ['Old City', 70, '#c2410c,#7c2d12']] as const;

export default function App() {
  return (
    <>
      <Shelf title="Continue watching" action={<a href="#watching">See all<span className="vh"> of Continue watching</span></a>}>
        {shows.map(([name, done, colors]) => <ShelfItem key={name} title={name} href="#show" progress={done} background={`linear-gradient(135deg,${colors})`} />)}
      </Shelf>
      <Shelf title="Top picks for you" action={<a href="#picks">See all<span className="vh"> of Top picks for you</span></a>} poster>
        {[...shows].reverse().map(([name, , colors]) => <ShelfItem key={name} title={name} href="#show" background={`linear-gradient(160deg,${colors})`} />)}
      </Shelf>
    </>
  );
}
