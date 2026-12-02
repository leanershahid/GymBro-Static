import { useState } from 'react';
import { heroProof, stats } from '../content.js';
import { Container, btnPrimary, btnGhost } from './ui.jsx';
import { Check, FaceScan, Card } from './Icons.jsx';

function FloatChip({ icon: Icon, title, sub, className }) {
  return (
    <div className={`absolute flex items-center gap-3 whitespace-nowrap rounded-2xl border border-line bg-panel/90 px-3 py-2.5 text-xs shadow-[0_20px_50px_rgba(0,0,0,.5)] backdrop-blur sm:px-4 sm:py-3 sm:text-sm ${className}`}>
      <span className="grid size-9 place-items-center rounded-xl bg-brand/15 text-brand"><Icon className="size-5" /></span>
      <div>
        <b className="block text-[13px] sm:text-[15px]">{title}</b>
        <small className="text-sub">{sub}</small>
      </div>
    </div>
  );
}

export default function Hero() {
  // Some browsers can't decode the H.264 ad; show the poster image instead of a black frame.
  const [videoFailed, setVideoFailed] = useState(false);
  return (
    <>
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-18">
        <div className="pointer-events-none absolute -top-[20%] -right-[10%] size-[900px] rounded-full bg-[radial-gradient(circle,rgba(126,211,33,.18),transparent_60%)]" />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="eyebrow">The all-in-one gym app</span>
            <h1 className="display mb-6 text-[clamp(60px,9vw,120px)]">
              Run your gym.<br /><span className="grad-text">Train your members.</span>
            </h1>
            <p className="mb-9 max-w-[560px] text-lg text-sub sm:text-[19px]">
              Memberships, online payments, door check-in, classes and trainer plans in one app, plus a member app your clients will actually open every day.
            </p>
            <div className="mb-10 flex flex-wrap gap-3.5">
              <a href="#demo" className={btnPrimary}>Book a free demo</a>
              <a href="#apps" className={btnGhost}>See what's inside</a>
            </div>
            <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-faint">
              {heroProof.map((p) => (
                <span key={p} className="flex items-center gap-2"><Check className="size-4.5 text-brand" />{p}</span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[320px] lg:max-w-[380px]">
            <div className="aspect-[9/16] overflow-hidden rounded-[34px] border border-line bg-black shadow-[0_40px_120px_rgba(0,0,0,.6),0_0_0_8px_rgba(255,255,255,.03)]">
              {videoFailed ? (
                <img src="/assets/plan-story-9x16.png" alt="GymBro member app showing this week's training plan" className="size-full object-cover" />
              ) : (
                <video src="/assets/GymBro-Ad-9x16.mp4" poster="/assets/plan-story-9x16.png" autoPlay muted loop playsInline preload="metadata"
                       aria-label="GymBro app walkthrough" className="size-full object-cover" onError={() => setVideoFailed(true)} />
              )}
            </div>
            <FloatChip icon={FaceScan} title="Checked in" sub="Face match · 06:42" className="top-[12%] -left-[6%] lg:-left-[18%]" />
            <FloatChip icon={Card} title="Membership renewed" sub="Paid online · UPI" className="bottom-[14%] -right-[6%] lg:-right-[16%]" />
          </div>
        </Container>
      </section>

      <div className="border-y border-line bg-bg-2">
        <Container className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.value} className={`px-4 py-6 sm:px-6 sm:py-8 border-line ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''} ${i === 1 ? 'lg:border-r' : ''}`}>
              <div className="display grad-text text-[38px] sm:text-5xl">{s.value}</div>
              <p className="text-[15px] text-sub">{s.label}</p>
            </div>
          ))}
        </Container>
      </div>
    </>
  );
}
