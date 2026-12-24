import { ScrollStory } from './kindofui/react/scrolly';

const dot = (year: string, size: number, background: string) => <div className="dot" style={{ width: size, height: size, background }}>{year}</div>;

export default function App() {
  return (
    <ScrollStory label="The metro in three steps" hint="scroll the right side →" steps={[
      { text: 'In 2015, the city had 40 km of metro line.', visual: dot('2015', 70, '#38bdf8') },
      { text: 'By 2020 it had doubled, and daily riders crossed one million.', visual: dot('2020', 100, '#a78bfa') },
      { text: 'Today 160 km of track carry three million people a day.', visual: dot('2025', 130, '#f472b6') }
    ]} />
  );
}
