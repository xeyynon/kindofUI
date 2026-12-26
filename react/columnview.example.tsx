import { ColumnView } from './kindofui/react/columnview';
import type { ColumnItem } from './kindofui/react/columnview';

const folder = (label: string, children: ColumnItem[]): ColumnItem => ({ id: label, label, children });
const file = (label: string, info: string): ColumnItem => ({ id: label, label, info });

const files = [
  folder('Portraits', [file('Farida, passport photo.jpg', '1.1 MB, 3 November'), file('Tariq and the twins.jpg', '4.8 MB, 9 November')]),
  folder('Products', [
    folder('Brass lamps', [file('Lamp, front.jpg', '2.9 MB, 12 October'), file('Lamp, switched on.jpg', '3.1 MB, 12 October')]),
    folder('Tea tins', [file('Six tins in a row.jpg', '3.6 MB, 20 October')])
  ]),
  folder('Weddings', [
    folder('Meera and Arjun', [file('Ceremony.jpg', '5.2 MB, 28 November'), file('Guests at the gate.jpg', '4.4 MB, 28 November'), file('Lunch.jpg', '3.9 MB, 28 November')]),
    folder('Zoya and Imran', [file('Evening lights.jpg', '4.1 MB, 6 December')])
  ]),
  file('Price list.pdf', '180 KB, 1 September')
];

export default function App() {
  return <ColumnView label="Files of the studio" rootLabel="Studio" items={files} defaultValue={['Weddings', 'Meera and Arjun']} />;
}
