import { Carousel } from './kindofui/react/carousel';

const offers = [
  { title: 'Summer sale', text: 'Up to 40% off sandals', color: 'linear-gradient(135deg,#f6d365,#fda085)' },
  { title: 'New: Trail series', text: 'Built for monsoon hikes', color: 'linear-gradient(135deg,#43cea2,#185a9d)' },
  { title: 'Members get more', text: 'Free delivery, always', color: 'linear-gradient(135deg,#a18cd1,#7b4397)' },
  { title: 'Gift cards', text: 'From ₹500', color: 'linear-gradient(135deg,#30cfd0,#330867)' }
];

export default function App() {
  return <Carousel label="Offers" slides={offers.map(o => ({ id: o.title, style: { background: o.color }, content: <><b>{o.title}</b><span>{o.text}</span></> }))} />;
}
