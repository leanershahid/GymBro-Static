import { useState } from 'react';
import { apps, showcase, features, modules, segments, problems, integrations, security, steps, faqs } from '../content.js';
import { Container, Reveal, SectionHead, Ticks, btnPrimary } from './ui.jsx';
import { Plus, Close, Check, Arrow } from './Icons.jsx';

export function Apps() {
  return (
    <section id="apps" className="py-20 sm:py-28">
      <Container>
        <SectionHead eyebrow="One platform, three apps" title="Built for everyone" accent="on the floor."
          lead="Owners run the business, trainers coach, and members train. Everyone signs in to the same GymBro and sees only what they need." />
        <div className="grid gap-5 lg:grid-cols-3">
          {apps.map((a, i) => (
            <Reveal as="article" key={a.tag} className="card flex flex-col p-7 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <span className="bg-grad rounded-full px-3 py-1 text-xs font-semibold tracking-wide text-black">{a.tag}</span>
                <span className="font-mono text-xs text-faint">0{i + 1}</span>
              </div>
              <h3 className="display mb-3 text-[26px]">{a.title}</h3>
              <p className="mb-6 text-sub">{a.text}</p>
              <div className="mt-auto border-t border-line pt-6"><Ticks items={a.points} /></div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Showcase() {
  return (
    <section className="bg-bg-2 py-20 sm:py-28">
      <Container className="grid gap-24 lg:gap-32">
        {showcase.map((s, i) => (
          <Reveal key={s.eyebrow} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div className={`relative ${i % 2 ? 'lg:order-2' : ''}`}>
              <div className="pointer-events-none absolute -inset-6 rounded-[40px] bg-[radial-gradient(circle_at_50%_40%,rgba(126,211,33,.16),transparent_65%)]" />
              <img src={s.img} alt={s.alt} loading="lazy" width="1080" height="1350"
                className="relative w-full max-w-[500px] rounded-[28px] border border-line shadow-[0_30px_90px_var(--color-shadow)]" />
            </div>
            <div>
              <span className="eyebrow">{s.eyebrow}</span>
              <h3 className="display mb-5 text-[clamp(36px,4.6vw,56px)]">{s.title[0]} <span className="grad-text">{s.title[1]}</span></h3>
              <p className="mb-7 max-w-[540px] text-lg leading-relaxed text-sub">{s.text}</p>
              <Ticks items={s.points} />
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <Container>
        <SectionHead eyebrow="Everything included" title="Replace the spreadsheets," accent="the register and the WhatsApp groups." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <Reveal key={title} className="card p-7">
              <div className="icon-tile mb-5 size-11"><Icon className="size-5" /></div>
              <h4 className="mb-2 text-[18px] font-semibold tracking-[-0.01em]">{title}</h4>
              <p className="text-[15px] leading-relaxed text-sub">{text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Problems() {
  return (
    <section className="bg-bg-2 py-20 sm:py-28">
      <Container>
        <SectionHead eyebrow="Sound familiar?" title="Daily headaches," accent="sorted."
          lead="The jobs that eat an owner's day, and what changes when they move into GymBro." />
        <div className="grid gap-4 md:grid-cols-2">
          {problems.map((p) => (
            <Reveal key={p.pain} className="card overflow-hidden">
              <p className="flex items-center gap-3 border-b border-line px-7 py-5 text-[17px] font-semibold text-sub line-through decoration-err/60 decoration-2">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-err/12 text-err"><Close className="size-3.5" /></span>
                {p.pain}
              </p>
              <p className="flex items-start gap-3 px-7 py-5 text-[15px] leading-relaxed text-fg/85">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-ink"><Check className="size-3.5" /></span>
                <span className="pt-0.5">{p.fix}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Segments() {
  return (
    <section id="for" className="py-20 sm:py-28">
      <Container>
        <SectionHead eyebrow="Who it's for" title="Made for every" accent="fitness business." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {segments.map((s, i) => (
            <Reveal key={s.title} className="card group p-7">
              <span className="mb-8 block font-mono text-xs text-faint transition group-hover:text-brand-ink">/0{i + 1}</span>
              <h4 className="display mb-2 text-[22px]">{s.title}</h4>
              <p className="text-[15px] leading-relaxed text-sub">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

// Tabs keep 30+ features scannable: one group at a time instead of one long wall.
export function Modules() {
  const [tab, setTab] = useState(0);
  const { icon: Icon, group, items } = modules[tab];
  return (
    <section id="modules" className="bg-bg-2 py-20 sm:py-28">
      <Container>
        <SectionHead eyebrow="All modules" title="Everything your gym runs on," accent="in one app."
          lead="Every module is included. Switch on what you need and give each staff member access to only their part." />
        <Reveal>
          <div role="tablist" aria-label="Module groups" className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {modules.map((m, i) => (
              <button key={m.group} role="tab" aria-selected={tab === i} aria-controls="module-panel" onClick={() => setTab(i)}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[14px] font-medium transition ${tab === i
                  ? 'border-brand/50 bg-brand/12 text-fg' : 'border-line text-sub hover:border-brand/30 hover:text-fg'}`}>
                <m.icon className="size-4" />{m.group}
                <span className={`rounded-full px-1.5 font-mono text-[11px] ${tab === i ? 'bg-brand text-black' : 'bg-fg/5 text-faint'}`}>{m.items.length}</span>
              </button>
            ))}
          </div>
          <div id="module-panel" role="tabpanel" key={group} className="card anim-fade-up grid gap-8 p-6 hover:translate-none sm:p-10 lg:grid-cols-[280px_1fr]">
            <div>
              <div className="icon-tile mb-5 size-14"><Icon className="size-7" /></div>
              <h3 className="display mb-2 text-[32px]">{group}</h3>
              <p className="text-sub">{items.length} features, all included in every GymBro account.</p>
            </div>
            <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {items.map(([t, d]) => (
                <div key={t} className="border-l-2 border-brand/30 pl-4 transition hover:border-brand">
                  <dt className="mb-1 text-[16px] font-semibold">{t}</dt>
                  <dd className="text-[14.5px] leading-relaxed text-sub">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Integrations() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <SectionHead className="lg:mb-0" eyebrow="Integrations" title="Works with the tools" accent="your gym already uses."
          lead="Payments, messaging and door hardware plug straight in, so there is nothing extra to stitch together." />
        <div className="grid gap-3 sm:grid-cols-2">
          {integrations.map((i) => (
            <Reveal key={i.title} className="card p-6">
              <div className="mb-2 flex items-center gap-2.5">
                <span className="size-2 rounded-full bg-brand shadow-[0_0_10px_var(--color-brand)]" />
                <h4 className="text-[17px] font-semibold">{i.title}</h4>
              </div>
              <p className="text-[14.5px] leading-relaxed text-sub">{i.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Security() {
  return (
    <section className="bg-bg-2 py-20 sm:py-28">
      <Container>
        <SectionHead center eyebrow="Security & privacy" title="Your members' data," accent="looked after." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {security.map(({ icon: Icon, title, text }) => (
            <Reveal key={title} className="card p-7">
              <div className="icon-tile mb-5 size-11"><Icon className="size-5" /></div>
              <h4 className="mb-2 text-[17px] font-semibold">{title}</h4>
              <p className="text-[14.5px] leading-relaxed text-sub">{text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Steps() {
  return (
    <section id="how" className="py-20 sm:py-28">
      <Container>
        <SectionHead eyebrow="Getting started" title="Live in" accent="days, not months." />
        <div className="relative grid gap-5 lg:grid-cols-3">
          <div className="pointer-events-none absolute top-[38px] right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-brand/0 via-brand/40 to-brand/0 lg:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} className="card p-7 sm:p-8">
              <div className="bg-grad relative mb-6 grid size-12 place-items-center rounded-full font-display text-lg font-extrabold text-black shadow-[0_0_0_6px_var(--color-bg),0_0_30px_rgba(126,211,33,.35)]">{i + 1}</div>
              <h4 className="display mb-2 text-[22px]">{s.title}</h4>
              <p className="text-[15px] leading-relaxed text-sub">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="bg-bg-2 py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead className="mb-6!" eyebrow="FAQ" title="Questions," accent="answered."
            lead="Can't find what you're looking for? Book a demo and ask us directly." />
          <Reveal><a href="#demo" className={btnPrimary}>Talk to us <Arrow className="size-4 transition group-hover:translate-x-0.5" /></a></Reveal>
        </div>
        <Reveal className="grid gap-2.5">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line transition-colors open:border-brand/30 hover:border-brand/25">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-4.5 text-[16px] font-semibold sm:px-6 sm:text-[17px]">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-brand-ink transition group-open:rotate-45 group-open:border-brand/40 group-open:bg-brand/10">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="px-5 pb-5 text-[15px] leading-relaxed text-sub sm:px-6">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
