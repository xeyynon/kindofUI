import { TotalsTable } from './kindofui/react/tabletotal';

const rows = [{ name: 'Hill Road', value: 42000 }, { name: 'Lake View', value: 38500 }, { name: 'Station', value: 27500 }];

export default function App() {
  return (
    <TotalsTable caption="Sales yesterday, area West" columns={['Store', 'Sales']} rows={rows} format={n => `₹${n.toLocaleString('en-IN')}`}
      shown={`These ${rows.length} stores`} all={{ name: 'All 8 stores, all areas', value: 261000 }} />
  );
}
