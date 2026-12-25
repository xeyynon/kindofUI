import { Gallery } from './kindofui/react/gallery';

// Tile patterns, drawn here. In your app, "src" is the address of a photo.
const tile = (ground: string, shape: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240"><pattern id="p" width="40" height="40" patternUnits="userSpaceOnUse">${shape}</pattern><path fill="${ground}" d="M0 0h320v240H0z"/><path fill="url(#p)" d="M0 0h320v240H0z"/></svg>`);
const tiles = [
  { name: 'Harbour', alt: 'Blue and white quarter circles in a wave', src: tile('#e9eef2', '<path d="M0 0a20 20 0 0 1 20 20H0zM40 40a20 20 0 0 1-20-20h20z" fill="#27567d"/>') },
  { name: 'Orchard', alt: 'Green leaves that meet in the middle', src: tile('#f3efe2', '<path d="M0 20C0 9 9 0 20 0c0 11-9 20-20 20zM40 20c0 11-9 20-20 20 0-11 9-20 20-20z" fill="#4c6b3c"/>') },
  { name: 'Brick lane', alt: 'Red bricks in rows with light lines', src: tile('#e6d9cc', '<path d="M1 1h38v18H1zM-19 21h38v18h-38zM21 21h38v18H21z" fill="#a4513a"/>') },
  { name: 'Night market', alt: 'Yellow diamonds on a dark ground', src: tile('#22283a', '<path d="m20 6 14 14-14 14L6 20z" fill="#e0ab45"/><path d="M0-5 5 0 0 5-5 0zM40 35l5 5-5 5-5-5zM40-5l5 5-5 5-5-5zM0 35l5 5-5 5-5-5z" fill="#c8573f"/>') },
  { name: 'Chess club', alt: 'Grey and cream squares', src: tile('#efe9dc', '<path d="M0 0h20v20H0zM20 20h20v20H20z" fill="#6c7076"/>') },
  { name: 'Rain', alt: 'Thin slanted lines on pale grey', src: tile('#e8ebec', '<path d="M-10 30 30-10M10 50 50 10" stroke="#3f7480" stroke-width="5"/>') }
];

export default function App() {
  return (
    <>
      <h2>Floor tiles from the workshop</h2>
      <Gallery label="Floor tiles from the workshop" pictures={tiles} />
    </>
  );
}
