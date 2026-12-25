import { HoverCard } from './kindofui/react/hovercard';

export default function App() {
  return (
    <>
      <h2>Notes from the site visit</h2>
      <p>Present: <HoverCard card={<><i aria-hidden="true">ID</i><b>Ines Duarte</b><small>Structural engineer, Porto office</small><small>In a meeting until 3 PM</small></>}><a href="#ines">Ines Duarte</a></HoverCard> and <HoverCard card={<><i aria-hidden="true">TA</i><b>Tariq Aziz</b><small>Site manager, Harbour Street</small><small>Answers calls from 8 AM to 4 PM</small></>}><a href="#tariq">Tariq Aziz</a></HoverCard>.</p>
      <p>The stairs on the north side need a second handrail. We check them again on Thursday.</p>
    </>
  );
}
