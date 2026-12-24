import { useState } from 'react';
import { LimitedComposer } from './kindofui/react/ailimits';

// Your server counts the messages. Here there are two, and the first answer fails.
export default function App() {
  const [left, setLeft] = useState(2);
  const [stop, setStop] = useState<'limit' | 'failed'>();
  const [tried, setTried] = useState(false);
  const [chat, setChat] = useState({ you: 'Give me a title for a talk on rain gardens', reply: 'Where the rain goes: a small garden that drinks a storm' });

  const show = (you: string, reply: string) => { setChat({ you, reply }); setStop(undefined); };
  const answer = (text: string) => { setLeft(left - 1); show(text, 'Rain gardens, explained'); };
  const send = (text: string) => {
    if (!left) { setStop('limit'); return false; }
    if (!tried) { setTried(true); setStop('failed'); return false; }
    answer(text);
    return true;
  };

  return (
    <LimitedComposer label="Message" defaultValue="Make it shorter" onSend={send} left={`${left} of 20 messages left today`} announce={`Answer: ${chat.reply}`}
      problem={stop === 'failed' ? { text: 'The answer failed on our side. This message does not count. Your text is still in the box.', actions: [{ label: 'Try again', onClick: answer }] }
        : stop === 'limit' ? {
          text: 'You have no messages left. You get 20 more at 6 PM. Your text is still in the box.',
          actions: [{ label: 'Send it at 6 PM', onClick: text => show(text, 'Saved. It goes out at 6 PM.') }, { label: 'Get a short answer now', onClick: text => show(text, 'Rain gardens. This short answer is free.') }]
        } : undefined}>
      <p className="u">{chat.you}</p>
      <p className="r">{chat.reply}</p>
    </LimitedComposer>
  );
}
