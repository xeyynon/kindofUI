import { useEffect, useState } from 'react';
import { InfiniteList, Pagination } from './kindofui/react/infinite';

const titles = ['Morning standup notes', 'Hiring plan for Q1', 'Logo feedback round', 'Pricing page draft', 'Customer interview #12', 'Sprint retro', 'Bug: login timeout', 'Launch checklist', 'Holiday calendar', 'API rate limits', 'Design crit recap', 'Onboarding emails'];
const notes = Array.from({ length: 30 }, (_, i) => ({ id: i + 1, title: titles[i % titles.length] }));

export default function App() {
  const [count, setCount] = useState(8);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  // Load the next items from your server here.
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => { setCount(c => Math.min(notes.length, c + 5)); setLoading(false); }, 300);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <>
      <InfiniteList label="Notes" style={{ height: 200 }} items={notes.slice(0, count)} itemKey={n => n.id} total={notes.length} loading={loading} end={count === notes.length} onMore={() => setLoading(true)}
        note={loading ? 'Loading…' : count === notes.length ? 'All 30 notes are here' : '↓ scroll for more'}>{n => `#${n.id} ${n.title}`}</InfiniteList>
      <br />
      <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12 }}>{notes.slice(page * 5 - 5, page * 5).map(n => <li key={n.id}>{n.title}</li>)}</ul>
      <Pagination label="Pages of notes" page={page} pages={6} onPageChange={setPage} />
    </>
  );
}
