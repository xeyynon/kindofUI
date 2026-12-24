import { FatFooter } from './kindofui/react/fatfooter';

export default function App() {
  return (
    <FatFooter brand="Brewly" text="Fresh coffee, roasted in Pune every Monday."
      newsletter={{ label: 'Email for offers', button: 'Join', onJoin: email => `We sent a link to ${email}.` /* save the address on your server here */ }}
      groups={[
        { title: 'Shop', links: [{ label: 'Beans', href: '#beans' }, { label: 'Gear', href: '#gear' }, { label: 'Gift cards', href: '#gifts' }, { label: 'Subscriptions', href: '#subscriptions' }] },
        { title: 'Learn', links: [{ label: 'Brew guides', href: '#guides' }, { label: 'Origins', href: '#origins' }, { label: 'Blog', href: '#blog' }] },
        { title: 'Help', links: [{ label: 'Shipping', href: '#shipping' }, { label: 'Returns', href: '#returns' }, { label: 'Contact', href: '#contact' }] }
      ]}
      legal="© 2026 Brewly" legalLinks={[{ label: 'Privacy', href: '#privacy' }, { label: 'Terms', href: '#terms' }, { label: 'Cookies', href: '#cookies' }]} />
  );
}
