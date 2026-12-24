import { useState } from 'react';
import { SpatialWindow } from './kindofui/react/spatial';

const tools = [{ id: 'side', label: 'Side bar', icon: '◫' }, { id: 'list', label: 'List', icon: '▤' }, { id: 'liked', label: 'Liked', icon: '♡' }];
const photos = ['#f6d365,#fda085', '#84fab0,#8fd3f4', '#a18cd1,#fbc2eb', '#fccb90,#d57eeb'];

export default function App() {
  const [tool, setTool] = useState('list');

  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: 290, background: 'linear-gradient(#cfd9df 0,#b4c2cc 58%,#8d7b6a 58%,#6f604f)' }}>
      <SpatialWindow title="Photos" tools={tools} tool={tool} onToolChange={setTool} style={{ width: 220 }}>
        <div className="ph3">{photos.map(c => <i key={c} style={{ background: `linear-gradient(135deg,${c})` }} />)}</div>
      </SpatialWindow>
    </div>
  );
}
