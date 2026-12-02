import { useEffect, useState } from 'react';
import { navLinks } from '../content.js';
import { Container, btnPrimary } from './ui.jsx';
import { Menu, Close } from './Icons.jsx';

export function Logo({ size = 30 }) {
  return (
    <a href="#top" className="flex items-center gap-2.5 text-[22px] font-extrabold tracking-tight" aria-label="GymBro home">
      <img src="/assets/logo-mark.png" alt="" style={{ width: size }} className="h-auto" />
      GymBro
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b bg-bg/80 backdrop-blur-md transition-colors ${scrolled || open ? 'border-line' : 'border-transparent'}`}>
      <Container className="flex h-18 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] font-medium text-sub transition hover:text-white">{l.label}</a>
          ))}
          <a href="#demo" className={`${btnPrimary} h-11! px-5! text-[15px]!`}>Book a demo</a>
        </nav>

        <button className="p-2 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <Close className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      {open && (
        <nav className="border-t border-line bg-bg px-4 pb-5 md:hidden">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 text-[17px]">{l.label}</a>
          ))}
          <a href="#demo" onClick={() => setOpen(false)} className={`${btnPrimary} mt-4 w-full`}>Book a demo</a>
        </nav>
      )}
    </header>
  );
}
