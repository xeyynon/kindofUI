import { useEffect, useState } from 'react';
import { Skeleton, SkeletonArea } from './kindofui/react/skeleton';

const post = { display: 'grid', gap: 6, padding: 8, border: '1px solid #eef0f3', borderRadius: 8, fontSize: 11 };
const row = { display: 'flex', gap: 6, alignItems: 'center' };

export default function App() {
  const [loading, setLoading] = useState(true);

  // Load your content here.
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <div style={{ width: 200 }}>
      <SkeletonArea loading={loading} label="Loading posts" placeholder={
        <div style={post}>
          <div style={row}><Skeleton round width={24} height={24} /><Skeleton width="60%" /></div>
          <Skeleton height={44} />
          <Skeleton width="80%" style={{ margin: '4px 0 5px' }} />
        </div>
      }>
        <div style={post}>
          <div style={row}><span style={{ width: 24, height: 24, borderRadius: '50%', background: '#f59e0b' }} /><b>Aditi Rao</b></div>
          <span style={{ height: 44, borderRadius: 6, background: 'linear-gradient(135deg, #60a5fa, #a78bfa)' }} />
          <span>Sunset at Marine Drive</span>
        </div>
      </SkeletonArea>
      <p><button type="button" onClick={() => setLoading(true)}>Reload</button></p>
    </div>
  );
}
