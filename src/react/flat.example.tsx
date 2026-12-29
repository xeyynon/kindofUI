import { FlatTile, FlatTiles } from './kindofui/react/flat';

export default function App() {
  return (
    <FlatTiles>
      <FlatTile wide tall color="#1976d2" icon="✉︎" label="Mail · 3 new" href="#mail" />
      <FlatTile darkText color="#fb8c00" icon="☀︎" label="31°" href="#weather" />
      <FlatTile color="#2e7d32" icon="♫" label="Music" href="#music" />
      <FlatTile wide color="#8e24aa" icon="◷" label="Meeting at 10:30" href="#meeting" />
      <FlatTile color="#d32f2f" icon="⌂" label="Home" href="#home" />
      <FlatTile color="#00796b" icon="✎" label="Notes" href="#notes" />
      <FlatTile wide color="#3949ab" icon="☷" label="Calendar" href="#calendar" />
    </FlatTiles>
  );
}
