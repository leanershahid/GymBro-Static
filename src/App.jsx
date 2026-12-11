import Navbar, { Logo } from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import { Apps, Showcase, Features, Problems, Modules, Segments, Integrations, Security, Steps, Faq } from './components/Sections.jsx';
import DemoCta from './components/DemoCta.jsx';
import { Container } from './components/ui.jsx';
import { navLinks } from './content.js';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Apps />
        <Showcase />
        <Features />
        <Problems />
        <Segments />
        <Modules />
        <Integrations />
        <Security />
        <Steps />
        <Faq />
        <DemoCta />
      </main>
      <footer className="border-t border-line bg-bg pt-16 pb-10 text-sm">
        <Container>
          <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <Logo size={26} />
              <p className="mt-4 max-w-[320px] leading-relaxed text-sub">
                Memberships, payments, check-in, classes and coaching for gyms, studios and trainers, in one app.
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-mono text-xs tracking-[.08em] text-faint uppercase">Product</h4>
              <ul className="grid gap-2.5">
                {navLinks.map((l) => <li key={l.href}><a href={l.href} className="text-sub transition hover:text-white">{l.label}</a></li>)}
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-mono text-xs tracking-[.08em] text-faint uppercase">Get started</h4>
              <ul className="grid gap-2.5">
                <li><a href="#demo" className="text-sub transition hover:text-white">Book a demo</a></li>
                <li><a href="#demo" className="text-sub transition hover:text-white">Contact sales</a></li>
                <li><a href="#faq" className="text-sub transition hover:text-white">Help & FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-faint">
            <span>© {new Date().getFullYear()} GymBro. All rights reserved.</span>
            <span className="font-mono text-xs">Web · Android · iOS</span>
          </div>
        </Container>
      </footer>
    </>
  );
}
