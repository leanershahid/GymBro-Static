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

const btnBase = 'inline-flex items-center justify-center gap-2 h-13 px-7 rounded-full font-bold text-base transition duration-150 cursor-pointer';
export const btnPrimary = `${btnBase} bg-grad text-black shadow-[0_8px_30px_rgba(126,211,33,.25)] hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(126,211,33,.35)]`;
export const btnGhost = `${btnBase} border border-line text-white hover:border-brand`;

export function SectionHead({ eyebrow, title, accent, lead }) {
  return (
    <Reveal className="mb-14 max-w-[720px]">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="display mb-4 text-[clamp(42px,6vw,72px)]">
        {title} <span className="grad-text">{accent}</span>
      </h2>
      {lead && <p className="text-lg text-sub">{lead}</p>}
    </Reveal>
  );
}

export function Ticks({ items, className = '' }) {
  return (
    <ul className={`grid gap-2.5 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-2.5 text-[15px] text-[#DDE3DD]">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
            <Check className="size-3" />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}
