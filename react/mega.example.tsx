import { MegaMenu } from './kindofui/react/mega';

const link = (label: string) => ({ label, href: '#' + label.toLowerCase().replaceAll(' ', '-') });

export default function App() {
  return (
    <MegaMenu brand="Studio" label="Products ▾" links={[link('Solutions'), link('Pricing')]}
      groups={[
        { title: 'Create', links: [link('Photo editor'), link('Video editor'), link('Illustration'), link('3D')] },
        { title: 'Share', links: [link('Portfolio'), link('Stock'), link('Fonts'), link('Libraries')] }
      ]}
      promo={{ title: 'New: AI fill', link: { label: <>Remove objects in one click <span className="go">→</span></>, href: '#ai-fill' } }} />
  );
}
