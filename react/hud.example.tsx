import { HudMeter, HudPanel, HudRadar, HudValue, HudWarning } from './kindofui/react/hud';

export default function App() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '130px minmax(0, 1fr)', alignItems: 'center', gap: 16, minHeight: 290, boxSizing: 'border-box', padding: 16, background: '#03121a' }}>
      <HudRadar label="Radar with 2 contacts" points={[{ x: 30, y: 28 }, { x: 68, y: 60 }]} />
      <HudPanel title="TARGET LOCK · SECTOR 7G">
        <HudValue label="ALT">12,400 m</HudValue>
        <HudValue label="SPD">842 km/h</HudValue>
        <HudValue label="HDG">274°</HudValue>
        <HudMeter label="Shield" value={72} />
        <HudWarning>FUEL 28%</HudWarning>
      </HudPanel>
    </div>
  );
}
