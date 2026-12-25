import { useEffect, useRef, useState } from 'react';
import { PageTransition } from './kindofui/react/transitions';

const places = [['Goa', '#f6d365,#fda085'], ['Munnar', '#84fab0,#8fd3f4'], ['Jaipur', '#a18cd1,#fbc2eb']] as const;

export default function App() {
  const [open, setOpen] = useState('');
  const [last, setLast] = useState('');
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus({ preventScroll: true }), [open]);
  const colors = places.find(p => p[0] === open)?.[1];

  return (
    <PageTransition page={open || 'list'} kind="slide" back={!open}>
      {open ? (
        <div className="det" style={{ display: 'grid', gap: 8 }}>
          <button type="button" className="bk" onClick={() => { setLast(open); setOpen(''); }}>‹ Back</button>
          <i style={{ background: `linear-gradient(135deg,${colors})` }} /><h2 className="ti" tabIndex={-1} ref={title}>{open}</h2><span>3 nights · from ₹12,400</span>
        </div>
      ) : (
        <div className="ls" style={{ display: 'grid', gap: 8 }}>
          {places.map(([name, c]) => (
            <button key={name} type="button" autoFocus={name === last} onClick={() => setOpen(name)}><i style={{ background: `linear-gradient(135deg,${c})` }} />{name}</button>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
