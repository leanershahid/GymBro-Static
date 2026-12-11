import { useEffect, useRef, useState } from 'react';
import { Check } from './Icons.jsx';

/** Fades and slides its children in the first time they scroll into view. */
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`} {...rest}>{children}</Tag>;
}

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-[1160px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

const btnBase = 'group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full font-semibold text-[15px] tracking-[-0.01em] transition duration-200 cursor-pointer active:scale-[.98]';
export const btnPrimary = `${btnBase} bg-grad text-black shadow-[0_8px_30px_rgba(126,211,33,.25),inset_0_1px_0_rgba(255,255,255,.4)] hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(126,211,33,.4),inset_0_1px_0_rgba(255,255,255,.4)]`;
export const btnGhost = `${btnBase} border border-line bg-white/[.03] text-white hover:border-brand/60 hover:bg-brand/[.06]`;

export function SectionHead({ eyebrow, title, accent, lead, center = false, className = '' }) {
  return (
    <Reveal className={`mb-12 max-w-[760px] sm:mb-16 ${center ? 'mx-auto text-center' : ''} ${className}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="display mb-5 text-[clamp(34px,5vw,58px)]">
        {title} <span className="grad-text">{accent}</span>
      </h2>
      {lead && <p className={`text-[17px] leading-relaxed text-sub sm:text-lg ${center ? 'mx-auto max-w-[600px]' : 'max-w-[600px]'}`}>{lead}</p>}
    </Reveal>
  );
}

export function Ticks({ items, className = '' }) {
  return (
    <ul className={`grid gap-2.5 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[15px] leading-snug text-[#DDE3DD]">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
            <Check className="size-3" />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}
