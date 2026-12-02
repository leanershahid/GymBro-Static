import { apps, showcase, features, steps, faqs } from '../content.js';
import { Container, Reveal, SectionHead, Ticks } from './ui.jsx';
import { Plus } from './Icons.jsx';

export function Apps() {
  return (
    <section id="apps" className="py-20 sm:py-28">
      <Container>
        <SectionHead eyebrow="One platform, three apps" title="Built for everyone" accent="on the floor."
          lead="Owners run the business, trainers coach, and members train. Everyone signs in to the same GymBro and sees only what they need." />
        <div className="grid gap-5 lg:grid-cols-3">
          {apps.map((a) => (
            <Reveal as="article" key={a.tag}
              className="flex flex-col rounded-[20px] border border-line bg-panel p-7 transition hover:-translate-y-1 hover:border-brand/40 sm:p-8">
              <span className="bg-grad mb-5 self-start rounded-full px-3 py-1 text-xs font-bold tracking-[.12em] text-black uppercase">{a.tag}</span>
              <h3 className="mb-3 text-[26px] leading-tight font-bold tracking-tight">{a.title}</h3>
              <p className="mb-5 text-sub">{a.text}</p>
              <Ticks items={a.points} className="mt-auto" />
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
      <Container className="grid gap-24 lg:gap-30">
        {showcase.map((s, i) => (
          <Reveal key={s.eyebrow} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-18">
            <img src={s.img} alt={s.alt} loading="lazy" width="1080" height="1350"
              className={`w-full max-w-[520px] rounded-3xl border border-line shadow-[0_30px_90px_rgba(0,0,0,.5)] ${i % 2 ? 'lg:order-2' : ''}`} />
            <div>
              <span className="eyebrow">{s.eyebrow}</span>
              <h3 className="display mb-4 text-[clamp(40px,5vw,60px)]">{s.title[0]} <span className="grad-text">{s.title[1]}</span></h3>
              <p className="mb-6 max-w-[560px] text-lg text-sub">{s.text}</p>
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
        <Reveal className="grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-bg p-7 transition hover:bg-panel sm:p-8">
              <div className="mb-5 grid size-11.5 place-items-center rounded-[14px] border border-brand/25 bg-brand/10 text-brand">
                <Icon className="size-5.5" />
              </div>
              <h4 className="mb-2 text-[19px] font-bold tracking-tight">{title}</h4>
              <p className="text-[15px] text-sub">{text}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

export function Steps() {
  return (
    <section id="how" className="bg-bg-2 py-20 sm:py-28">
      <Container>
        <SectionHead eyebrow="Getting started" title="Live in" accent="days, not months." />
        <div className="grid gap-5 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} className="rounded-[20px] border border-line bg-panel p-7 sm:p-8">
              <div className="display grad-text mb-3.5 text-[64px] leading-none">0{i + 1}</div>
              <h4 className="mb-2 text-[21px] font-bold">{s.title}</h4>
              <p className="text-[15px] text-sub">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <Container>
        <SectionHead eyebrow="FAQ" title="Questions," accent="answered." />
        <Reveal className="max-w-[820px]">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold sm:text-[19px]">
                {f.q}
                <Plus className="size-6 shrink-0 text-brand transition group-open:rotate-45" />
              </summary>
              <p className="max-w-[700px] pb-6 text-sub">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
