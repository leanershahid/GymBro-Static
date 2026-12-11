import { heroProof, stats } from '../content.js';
import HeroPhone from './HeroPhone.jsx';
import { Container, btnPrimary, btnGhost } from './ui.jsx';
import { Check, Card, Trophy, Arrow } from './Icons.jsx';

function FloatChip({ icon: Icon, title, sub, className }) {
  return (
    <div className={`absolute flex items-center gap-3 whitespace-nowrap rounded-2xl border border-line bg-panel/90 px-3 py-2.5 text-xs shadow-[0_20px_50px_var(--color-shadow)] backdrop-blur sm:px-4 sm:py-3 sm:text-sm ${className}`}>
      <span className="grid size-9 place-items-center rounded-xl bg-brand/15 text-brand-ink"><Icon className="size-5" /></span>
      <div>
        <b className="block text-[13px] sm:text-[15px]">{title}</b>
        <small className="text-sub">{sub}</small>
      </div>
    </div>
  );
}

const ticker = ['Memberships', 'Online payments', 'Face check-in', 'Workout plans', 'Classes', 'PT sessions', 'Leads', 'Multi-branch', 'AI coach', 'Challenges'];

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-18">
        <div className="hero-grid pointer-events-none absolute inset-0" />
        <div className="anim-blob pointer-events-none absolute -top-[20%] -right-[10%] size-[900px] rounded-full bg-[radial-gradient(circle,rgba(126,211,33,.18),transparent_60%)]" />
        <div className="anim-blob pointer-events-none absolute -bottom-[30%] -left-[15%] size-[700px] rounded-full bg-[radial-gradient(circle,rgba(255,193,7,.08),transparent_60%)] [animation-delay:-7s]" />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="eyebrow">The all-in-one gym app</span>
            <h1 className="display mb-6 text-[clamp(46px,7vw,92px)] leading-[.98]!">
              Run your gym.<br /><span className="grad-text">Train your members.</span>
            </h1>
            <p className="mb-9 max-w-[540px] text-lg leading-relaxed text-sub sm:text-[19px]">
              Memberships, online payments, door check-in, classes and trainer plans in one app, plus a member app your clients will actually open every day.
            </p>
            <div className="mb-10 flex flex-wrap gap-3.5">
              <a href="#demo" className={btnPrimary}>Book a free demo <Arrow className="size-4 transition group-hover:translate-x-0.5" /></a>
              <a href="#apps" className={btnGhost}>See what's inside</a>
            </div>
            <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-faint">
              {heroProof.map((p) => (
                <span key={p} className="flex items-center gap-2"><Check className="size-4.5 text-brand-ink" />{p}</span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[320px] lg:max-w-[380px]">
            <div className="anim-spin-slow pointer-events-none absolute top-[6%] left-1/2 -z-0 aspect-square w-[130%] -translate-x-1/2 rounded-full border border-dashed border-brand/20" />
            <div className="theme-dark relative"><HeroPhone /></div>
            <FloatChip icon={Trophy} title="New personal record" sub="Bench press · 80 kg" className="anim-float top-[34%] -left-[6%] lg:-left-[30%]" />
            <FloatChip icon={Card} title="Membership renewed" sub="Paid online · UPI" className="anim-float bottom-[12%] -right-[6%] lg:-right-[26%] [animation-delay:-3s]" />
          </div>
        </Container>
      </section>

      <div className="overflow-hidden border-t border-line bg-bg py-4" aria-hidden="true">
        <div className="anim-marquee flex w-max gap-10">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="display flex items-center gap-10 text-xl text-faint">
              {t}<span className="size-2 rounded-full bg-brand" />
            </span>
          ))}
        </div>
      </div>

      <div className="border-y border-line bg-bg-2">
        <Container className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.value} className={`px-4 py-6 sm:px-6 sm:py-8 border-line ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''} ${i === 1 ? 'lg:border-r' : ''}`}>
              <div className="display grad-text mb-1 text-[34px] sm:text-[44px]">{s.value}</div>
              <p className="text-[15px] text-sub">{s.label}</p>
            </div>
          ))}
        </Container>
      </div>
    </>
  );
}
