import { SharesTable } from './kindofui/react/smallbase';

export default function App() {
  return (
    <SharesTable caption="Would you shop here again?" columns={['Store', 'Said yes']}
      rows={[{ name: 'Airport', yes: 2, of: 3 }, { name: 'Station', yes: 156, of: 300 }, { name: 'Market', yes: 120, of: 250 }, { name: 'Harbour', yes: 0, of: 0 }]} />
  );
}
