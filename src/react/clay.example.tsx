import { ClayCard } from './kindofui/react/clay';

export default function App() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignContent: 'center', justifyContent: 'center', gap: 14, minHeight: 290, background: '#efe4ff' }}>
      <ClayCard style={{ width: 118 }} title="Lessons" text="12 left" color="#ffb4c6" />
      <ClayCard style={{ width: 118 }} title="Streak" text="7 days" color="#9fe0c8" />
      <ClayCard style={{ width: 118 }} title="Badges" text="5 earned" color="#ffd98a" />
    </div>
  );
}
