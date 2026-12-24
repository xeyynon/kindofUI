import { useState } from 'react';
import { Col, Grid } from './kindofui/react/grid12';

export default function App() {
  const [show, setShow] = useState(true);

  return (
    <>
      <Grid showColumns={show}>
        <Col span={12} className="bx">span 12 · header</Col>
        <Col span={8} className="bx" style={{ height: 80 }}>span 8 · main</Col>
        <Col span={4} className="bx">span 4 · side</Col>
        {[1, 2, 3].map(n => <Col key={n} span={4} className="bx">span 4</Col>)}
        {[1, 2].map(n => <Col key={n} span={6} className="bx">span 6</Col>)}
        {[1, 2, 3, 4].map(n => <Col key={n} span={3} className="bx">3</Col>)}
      </Grid>
      <p><button type="button" onClick={() => setShow(!show)}>{show ? 'Hide columns' : 'Show columns'}</button></p>
    </>
  );
}
