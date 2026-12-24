import { GlassCard } from './kindofui/react/glass';

const sky = 'radial-gradient(circle 45px at 34% 36%,#ff9a62 97%,transparent),radial-gradient(circle 35px at 71% 72%,#5ee0c8 97%,transparent),radial-gradient(circle at 18% 28%,#ff6fae 0,transparent 32%),radial-gradient(circle at 82% 18%,#6f8bff 0,transparent 38%),radial-gradient(circle at 62% 88%,#ffcf5c 0,transparent 32%),#191d3a';
const hours = [['Now', '29°'], ['3PM', '30°'], ['6PM', '28°'], ['9PM', '27°']];

export default function App() {
  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: 290, background: sky }}>
      <GlassCard style={{ width: 'min(78%, 280px)' }}>
        <div style={{ fontSize: 12 }}>Mumbai</div>
        <div className="temp">29°</div>
        <div style={{ fontSize: 12 }}>Partly cloudy · H 31° L 26°</div>
        <div className="hrs">{hours.map(([time, degrees]) => <span key={time}>{time}<b>{degrees}</b></span>)}</div>
      </GlassCard>
    </div>
  );
}
