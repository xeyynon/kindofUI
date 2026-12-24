import { AnswerFeedback } from './kindofui/react/aifeedback';

export default function App() {
  return (
    <>
      <p style={{ margin: 0 }}>The library is open from 10 AM to 4 PM on Sunday.</p>
      <p style={{ margin: '8px 0', fontSize: 12, color: '#5b6475' }}>Source: library hours page, "Sunday 10 AM to 4 PM"</p>
      <AnswerFeedback reasons={['Wrong fact', 'Not my question']}
        onValueChange={vote => console.log('vote', vote)} // save the vote and the report on your server
        onReport={reason => console.log('report', reason)}
        onCheckAgain={() => 'Checked again. The answer matches the hours page.'} />
    </>
  );
}
