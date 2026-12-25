import { Treemap } from './kindofui/react/treemap';

const phone = [
  { name: 'Photos and videos', parts: [{ name: 'Videos', value: 27 }, { name: 'Photos', value: 15 }, { name: 'Screenshots', value: 4 }] },
  { name: 'Apps', parts: [{ name: 'Games', value: 14 }, { name: 'Maps', value: 8 }, { name: 'Chat', value: 5 }, { name: 'Bank', value: 4 }] },
  { name: 'System', value: 18 },
  { name: 'Music', parts: [{ name: 'Albums', value: 9 }, { name: 'Podcasts', value: 3 }] },
  { name: 'Files', value: 7 }
];

export default function App() {
  return (
    <Treemap title="What fills this phone" note="Example data" parts={phone} format={n => `${n} GB`}
      finding={(name, size, total) => `${name} ${name.endsWith('s') ? 'take' : 'takes'} the most space: ${size} of ${total} GB, or ${Math.round(size / total * 100)}%.`} />
  );
}
