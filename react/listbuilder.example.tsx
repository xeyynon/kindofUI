import { ListBuilder } from './kindofui/react/listbuilder';

const columns = ['Date', 'Order number', 'Customer', 'Total', 'Discount', 'Margin', 'Region', 'Returned items', 'Sales person'].map(name => ({ id: name.toLowerCase().replace(' ', '-'), name }));

export default function App() {
  return <ListBuilder items={columns} defaultValue={['date', 'order-number', 'customer', 'total']} defaultMarked={['discount']} titles={['Available columns', 'In your report']}
    texts={{ count: n => `${n} ${n === 1 ? 'column' : 'columns'}`, total: count => `${count} in your report`, choose: list => `Choose a column in the ${list} list.` }} />;
}
