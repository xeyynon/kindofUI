import { ListDetail } from './kindofui/react/listdetail';

const mail = [
  { id: 'review', title: 'Ananya Kapoor', text: 'Design review moved', time: '10:42 AM', body: 'Hi team, the design review is now at 4 PM in Room 3. Please bring the latest pricing page mockups.' },
  { id: 'icons', title: 'Rohan Shah', text: 'Final icons', time: '9:15 AM', body: 'Attached are the final icon exports in SVG and PNG at 1x, 2x and 3x.' },
  { id: 'invoice', title: 'Billing', text: 'Your invoice for October', time: 'Yesterday', body: 'Your invoice of ₹4,720 is ready. It will be charged to the card ending 0926 on 10 Nov.' },
  { id: 'lunch', title: 'Kavya', text: 'Lunch on Friday?', time: 'Mon', body: 'Thinking of the new South Indian place near the office. Does 1 PM work for you?' }
];

export default function App() {
  return (
    <ListDetail items={mail} listLabel="Messages">
      {m => <><small>{m.time}</small><h3>{m.text}</h3><b>{m.title}</b><p>{m.body}</p></>}
    </ListDetail>
  );
}
