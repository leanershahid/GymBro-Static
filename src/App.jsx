import Navbar, { Logo } from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import { Apps, Showcase, Features, Steps, Faq } from './components/Sections.jsx';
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
        <Steps />
        <Faq />
        <DemoCta />
      </main>
      <footer className="border-t border-line py-12 text-sm text-faint">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <Logo size={26} />
          <nav className="flex flex-wrap gap-6">
            {navLinks.map((l) => <a key={l.href} href={l.href} className="hover:text-white">{l.label}</a>)}
            <a href="#demo" className="hover:text-white">Contact</a>
          </nav>
          <span>© {new Date().getFullYear()} GymBro. All rights reserved.</span>
        </Container>
      </footer>
    </>
  );
}
