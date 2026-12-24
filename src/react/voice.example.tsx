import { useEffect, useState } from 'react';
import { VoiceInput } from './kindofui/react/voice';

// Your speech service sends the words. Here one word is wrong.
const words = 'Remind me to call the tank tomorrow at 10'.split(' ');

export default function App() {
  const [listening, setListening] = useState(false);
  const [text, setText] = useState('');
  const [message, setMessage] = useState('Tap the mic to see a scripted voice request');

  const turn = (on: boolean) => { setListening(on); if (on) setText(''); setMessage(on ? 'Listening…' : 'Is this right?'); };
  const count = text ? text.split(' ').length : 0;

  useEffect(() => {
    if (!listening) return;
    const timer = setTimeout(() => {
      if (count < words.length) setText(words.slice(0, count + 1).join(' '));
      else { setListening(false); setMessage('Reminder set: call the tank. Is this right?'); }
    }, 150);
    return () => clearTimeout(timer);
  }, [listening, count]);

  return <VoiceInput listening={listening} onListeningChange={turn} transcript={text} message={message} onCorrect={t => { setText(t); setMessage('Reminder changed. The old one is gone.'); }} />;
}
