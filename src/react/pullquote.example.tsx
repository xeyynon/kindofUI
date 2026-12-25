import { PullQuote } from './kindofui/react/pullquote';

export default function App() {
  return (
    <article style={{ maxWidth: 580, margin: '0 auto', font: '14.5px/1.6 Georgia, serif', color: '#25221c' }}>
      <h2>The last night train</h2>
      <p>Text by Leela Menon</p>
      <p>For forty years the 23:10 brought the fish to the market and the students home. In spring it will stop. The rail company says that eleven people a night are not enough.</p>
      <PullQuote>I have never met a stranger on this train.</PullQuote>
      <p>Anil Rao has sold tea on platform two since he was sixteen. “I have never met a stranger on this train,” he says. He knows who works late, who studies nursing and whose mother is ill.</p>
      <p>A bus will replace the train. It takes an hour longer and does not stop at the market.</p>
    </article>
  );
}
