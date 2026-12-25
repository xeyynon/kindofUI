import { useState } from 'react';
import { ScatterPlot } from './kindofui/react/scatter';

// Rent is in thousand rupees.
const flats = [
  { size: 30, rent: 11, floor: 6, rooms: 1 }, { size: 36, rent: 14, floor: 2, rooms: 1 }, { size: 42, rent: 13, floor: 9, rooms: 1 }, { size: 48, rent: 18, floor: 4, rooms: 2 }, { size: 54, rent: 17, floor: 1, rooms: 1 },
  { size: 58, rent: 23, floor: 7, rooms: 2 }, { size: 64, rent: 21, floor: 3, rooms: 2 }, { size: 70, rent: 27, floor: 8, rooms: 2 }, { size: 76, rent: 25, floor: 5, rooms: 3 }, { size: 82, rent: 32, floor: 2, rooms: 3 },
  { size: 90, rent: 30, floor: 9, rooms: 3 }, { size: 96, rent: 37, floor: 6, rooms: 3 }, { size: 104, rent: 35, floor: 3, rooms: 4 }, { size: 114, rent: 42, floor: 5, rooms: 4 }
];
type Flat = (typeof flats)[number];

export default function App() {
  const [what, setWhat] = useState<'rent' | 'floor'>('rent');
  const [rooms, setRooms] = useState(false);
  const sentence = (r: number | null) => {
    if (r === null) return 'There are too few flats.';
    const strong = Math.abs(r), text = strong >= 0.7 ? `Size and ${what} go together: larger flats have a ${r > 0 ? 'higher' : 'lower'} ${what}.` : strong >= 0.3 ? `Size and ${what} go together only a little.` : `Size does not tell you the ${what}.`;
    return `${text} r = ${r.toFixed(2).replace('-', '−')}`;
  };

  return (
    <ScatterPlot title={`Size and ${what} of ${flats.length} flats`} note="Example data" finding={sentence} points={flats}
      x={{ label: 'Size, square meters', value: (f: Flat) => f.size }} y={{ label: what === 'rent' ? 'Rent, thousand rupees' : 'Floor', value: f => f[what] }} size={rooms ? { label: 'Rooms', value: f => f.rooms } : undefined}
      describe={f => `${f.size} square meters, ${what === 'rent' ? `rent ${f.rent},000 rupees` : `floor ${f.floor}`}, ${f.rooms} ${f.rooms > 1 ? 'rooms' : 'room'}`} controls={<>
        <form onSubmit={e => e.preventDefault()}><div className="sw" role="radiogroup" aria-label="Compare the size with">
          <label><input type="radio" name="what" checked={what === 'rent'} onChange={() => setWhat('rent')} /><span>Rent</span></label>
          <label><input type="radio" name="what" checked={what === 'floor'} onChange={() => setWhat('floor')} /><span>Floor</span></label>
        </div></form>
        <label className="ck"><input type="checkbox" checked={rooms} onChange={e => setRooms(e.target.checked)} />Larger dot, more rooms</label>
      </>} />
  );
}
