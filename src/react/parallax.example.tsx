import { Parallax, ParallaxLayer } from './kindofui/react/parallax';

const hills = (points: string, fill: string) => <svg viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><polygon points={points} fill={fill} /></svg>;

export default function App() {
  return (
    <Parallax label="Mountains">
      <ParallaxLayer className="sky" />
      <ParallaxLayer speed={.15}>{hills('0,200 0,120 60,70 120,110 190,50 260,105 330,60 400,100 400,200', '#7b8fd1')}</ParallaxLayer>
      <ParallaxLayer speed={.35}>{hills('0,200 0,150 80,100 150,140 230,90 310,140 400,110 400,200', '#45599a')}</ParallaxLayer>
      <ParallaxLayer speed={-.4} className="tx"><b>Into the Himalaya</b><span>scroll inside ↓</span></ParallaxLayer>
      <ParallaxLayer speed={.7}>{hills('0,200 0,175 100,135 200,170 300,130 400,165 400,200', '#1c2a52')}</ParallaxLayer>
    </Parallax>
  );
}
