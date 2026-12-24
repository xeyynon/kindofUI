import { ReadingPage } from './kindofui/react/eink';

export default function App() {
  return (
    <ReadingPage title="Chapter 4 · The Harbour" battery={60} page="Page 87 of 312" left="12 min left in chapter">
      <p>The boats came in before dawn, their lamps still lit, and the whole town seemed to lean toward the water. Meena stood at the end of the pier with her father's old coat around her shoulders and counted the hulls the way he had taught her: by their sound against the posts, not by sight.</p>
    </ReadingPage>
  );
}
