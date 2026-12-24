import { Masonry } from './kindofui/react/masonry';

const photos = [[90, '#fca5a5'], [140, '#fdba74'], [70, '#fde047'], [120, '#86efac'], [80, '#67e8f9'], [150, '#93c5fd'],
  [100, '#c4b5fd'], [65, '#f9a8d4'], [130, '#a7f3d0'], [85, '#fcd34d'], [110, '#bfdbfe'], [95, '#fecaca']] as const;

export default function App() {
  return (
    <Masonry columns={4} minWidth={56} gap={8}>
      {photos.map(([height, background]) => <div key={background} style={{ height, background }} />)}
    </Masonry>
  );
}
