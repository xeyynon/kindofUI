import { useState } from 'react';
import { TabBar } from './kindofui/react/tabbar';

const items = [
  { value: 'home', label: 'Home', icon: '⌂' },
  { value: 'search', label: 'Search', icon: '⌕' },
  { value: 'post', label: 'Post', icon: '＋' },
  { value: 'activity', label: 'Activity', icon: '♡' },
  { value: 'profile', label: 'Profile', icon: '◯' }
] as const;
const pages = { home: 'New photos from 12 people', search: 'Search for people and places', post: 'Add a photo', activity: 'Priya liked your photo', profile: '128 posts · 2.4k followers' };

export default function App() {
  const [page, setPage] = useState<keyof typeof pages>('home');

  return (
    <div style={{ width: 260, border: '1px solid #d6dae1', borderRadius: 16, overflow: 'hidden' }}>
      <p style={{ height: 140, margin: 0, padding: 14 }}>{pages[page]}</p>
      <TabBar label="Main" items={items} value={page} onValueChange={setPage} />
    </div>
  );
}
