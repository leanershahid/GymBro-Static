import { useEffect, useState } from 'react';
import { navLinks } from '../content.js';
import { Container, btnPrimary } from './ui.jsx';
import { Menu, Close } from './Icons.jsx';

export function Logo({ size = 30 }) {
  return (
    <a href="#top" className="font-display flex items-center gap-2.5 text-[22px] font-extrabold tracking-[-0.03em]" aria-label="GymBro home">
      <img src="/assets/logo-mark.png" alt="" style={{ width: size }} className="h-auto" />
      GymBro
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  // Highlight the nav link for the section currently on screen.
  useEffect(() => {
    const els = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (!('IntersectionObserver' in window) || !els.length) return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(`#${e.target.id}`); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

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

        <nav className="hidden items-center gap-1 lg:flex">
          <div className="mr-3 flex items-center gap-1 rounded-full border border-line bg-white/[.02] p-1">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} aria-current={active === l.href ? 'true' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium transition ${active === l.href ? 'bg-brand/12 text-white' : 'text-sub hover:text-white'}`}>{l.label}</a>
            ))}
          </div>
          <a href="#demo" className={`${btnPrimary} h-10! px-5! text-[14px]!`}>Book a demo</a>
        </nav>

        <button className="p-2 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <Close className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      {open && (
        <nav className="border-t border-line bg-bg px-4 pb-5 lg:hidden">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 text-[17px]">{l.label}</a>
          ))}
          <a href="#demo" onClick={() => setOpen(false)} className={`${btnPrimary} mt-4 w-full`}>Book a demo</a>
        </nav>
      )}
    </header>
  );
}
