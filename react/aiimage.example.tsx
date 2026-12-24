import { useState } from 'react';
import { PictureEdit } from './kindofui/react/aiimage';

type Look = { red: boolean; evening: boolean; date: string };
const START: Look = { red: false, evening: false, date: '14 June, 10 AM' };
const ASK: Record<string, string> = { sail: 'Make the sail red', sky: 'Make it evening', date: 'Write 15 June' };
const MARK: Record<string, [number, number, number, number]> = { sail: [74, 40, 41, 78], sky: [2, 2, 146, 124], date: [20, 173, 110, 19] };

// Your image model makes the new picture from the request. Here each part has one fixed change, and the first change of the sail also breaks the date.
export default function App() {
  const [look, setLook] = useState(START);
  const [old, setOld] = useState<Look>();
  const [part, setPart] = useState('sail');
  const [request, setRequest] = useState('Make the sail red');
  const [broken, setBroken] = useState(false);
  const [message, setMessage] = useState('');
  const [x, y, width, height] = MARK[part] ?? [0, 0, 0, 0];

  const edit = () => {
    const slip = part === 'sail' && !old;
    setOld(look);
    setBroken(slip);
    setLook({ red: look.red || part === 'sail', evening: look.evening || part === 'sky', date: slip ? '11 June, 10 AM' : part === 'date' ? '15 June, 10 AM' : look.date });
    setMessage(slip ? 'The date changed too. It was 14 June, and now it says 11 June.' : 'Changed. The rest is the same.');
  };

  return (
    <PictureEdit parts={[{ id: 'sail', label: 'Sail' }, { id: 'sky', label: 'Sky' }, { id: 'date', label: 'Date' }]} part={part} onPartChange={p => { setPart(p); setRequest(ASK[p] ?? ''); if (!broken) setMessage(''); }}
      request={request} onRequestChange={setRequest} onEdit={edit} message={message}
      canUndo={!!old} onUndo={() => { if (old) setLook(old); setOld(undefined); setBroken(false); setMessage('The old picture is back.'); }}
      problem={broken ? { label: 'Put the date back', onRepair: () => { setLook({ ...look, date: START.date }); setBroken(false); setMessage('The date is right again. The sail is still red.'); } } : undefined}>
      <svg className="ps" viewBox="0 0 150 200" role="img" aria-label={`Poster "Boat day", ${look.date}. A boat with a ${look.red ? 'red' : 'white'} sail, ${look.evening ? 'an evening' : 'a blue'} sky.`}>
        <rect width="150" height="128" fill={look.evening ? '#e8a87c' : '#cfe3ea'} />
        <circle cx="112" cy={look.evening ? 108 : 34} r="13" fill={look.evening ? '#fbe3b0' : '#f4d58a'} />
        <path d="M0 128h150v72H0z" fill="#2f6f86" />
        <path d="M0 140q19-7 37 0t38 0 37 0 38 0v8H0z" fill="#26596c" />
        <path d="M36 122h72l-12 18H48z" fill="#7a4a2b" />
        <path d="M71 40h3v82h-3z" fill="#5d3820" />
        <path d="M77 44l34 70H77z" fill={look.red ? '#c8402f' : '#fbf7ee'} />
        <path d="M68 58v56H44z" fill="#e9e1cf" />
        <text x="75" y="168" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff">Boat day</text>
        <text x="75" y="186" textAnchor="middle" fontSize="12" fill="#fff">{look.date}</text>
        <rect x={x} y={y} width={width} height={height} fill="none" stroke="#1f2430" strokeWidth="1.5" strokeDasharray="4 3" />
      </svg>
    </PictureEdit>
  );
}
