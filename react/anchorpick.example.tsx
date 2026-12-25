import { useState } from 'react';
import { AnchorPicker } from './kindofui/react/anchorpick';
import type { Place } from './kindofui/react/anchorpick';

export default function App() {
  const [place, setPlace] = useState<Place>('end end');

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
      <div style={{ display: 'grid', flex: '1 1 150px', maxWidth: 260, aspectRatio: '16 / 11', padding: 9, background: '#8fa89a' }}>
        <span style={{ placeSelf: place, padding: '3px 8px', background: '#1f2430', color: '#fff' }}>Hill Farm</span>
      </div>
      <AnchorPicker label="Place of the name" value={place} onValueChange={setPlace} />
    </div>
  );
}
