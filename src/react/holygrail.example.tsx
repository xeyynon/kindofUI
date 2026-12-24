import type { CSSProperties } from 'react';
import { HolyGrail } from './kindofui/react/holygrail';

// The colours only show where each part is.
const part = (background: string, height: CSSProperties['height'] = '100%'): CSSProperties =>
  ({ display: 'grid', placeItems: 'center', height, borderRadius: 6, background, color: '#4b5568', font: '600 11px ui-monospace, monospace' });

export default function App() {
  return (
    <HolyGrail navWidth={60} asideWidth={70} gap={6}
      header={<div style={part('#c7d2fe', 34)}>Header</div>}
      nav={<div style={part('#ddd6fe')}>Nav</div>}
      aside={<div style={part('#fde68a')}>Aside</div>}
      footer={<div style={part('#cbd5e1', 28)}>Footer</div>}>
      <div style={{ ...part('#fff'), boxSizing: 'border-box', border: '1px solid #dfe3ea' }}>Main content</div>
    </HolyGrail>
  );
}
