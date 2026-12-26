import { RawPage } from './kindofui/react/brutal';

const files = [['report_q3.txt', '12 KB', '2026-10-02'], ['notes.txt', '3 KB', '2026-09-14'], ['photos/', '-', '2026-08-30']] as const;

export default function App() {
  return (
    <RawPage title="RAW DATA ARCHIVE" links={[{ label: 'index', href: '#index' }, { label: 'about', href: '#about' }, { label: 'contact', href: '#contact' }]} note="last updated 2026-11-07">
      <table>
        <thead><tr><th scope="col">file</th><th scope="col">size</th><th scope="col">date</th></tr></thead>
        <tbody>{files.map(([name, size, date]) => <tr key={name}><td><a href={`#${name}`}>{name}</a></td><td>{size}</td><td>{date}</td></tr>)}</tbody>
      </table>
    </RawPage>
  );
}
