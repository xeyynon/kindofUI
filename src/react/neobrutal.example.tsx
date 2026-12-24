import { NeoButton, NeoCard, NeoTag } from './kindofui/react/neobrutal';

export default function App() {
  return (
    <div style={{ display: 'grid', alignContent: 'center', gap: 14, minHeight: 290, boxSizing: 'border-box', padding: 22, background: '#ffe066' }}>
      <NeoCard title="Sell your stuff online.">
        <div className="row"><NeoTag>No code</NeoTag><NeoTag color="#7cf5c8">0% setup fee</NeoTag></div>
      </NeoCard>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}><NeoButton>Start selling</NeoButton><NeoButton second>See pricing</NeoButton></div>
    </div>
  );
}
