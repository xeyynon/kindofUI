import { useId } from 'react';
import { Banner } from './kindofui/react/banner';

export default function App() {
  const hours = useId();

  return (
    <>
      <Banner label="Library notice" reopen="Notice about 2 January" header={<b>Millpond Library</b>}>
        <b>All branches are closed on Friday, 2 January.</b> Books due that day are now due on Monday. <a href={`#${hours}`}>Opening hours</a>
      </Banner>
      <h2 id={hours} tabIndex={-1}>Opening hours</h2>
      <p>Monday to Friday, 9 AM to 7 PM</p>
      <p>Saturday, 10 AM to 4 PM</p>
    </>
  );
}
