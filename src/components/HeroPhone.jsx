import { useEffect, useState } from 'react';
import { Check, FaceScan, Chart, Calendar } from './Icons.jsx';

// Animated phone mock-up that replaces the hero video. Each screen remounts
// (via `key`) when it becomes active, so its CSS entrance animations replay.

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-4 text-[11px] font-semibold text-sub">
      <span>9:41</span>
      <span className="h-5 w-20 rounded-full bg-black" />
      <span className="flex gap-1">
        <i className="block h-2.5 w-1 rounded-sm bg-sub" />
        <i className="block h-2.5 w-1 rounded-sm bg-sub" />
        <i className="block h-2.5 w-1 rounded-sm bg-sub/40" />
      </span>
    </div>
  );
}

function CheckInScreen() {
  return (
    <div className="flex h-full flex-col items-center px-6 pt-8 text-center">
      <p className="anim-fade-up text-xs font-bold tracking-[.14em] text-brand uppercase">Door check-in</p>
      <h3 className="anim-fade-up display mt-2 text-3xl" style={{ animationDelay: '.1s' }}>Look at the camera</h3>

      <div className="relative mt-8 grid size-48 place-items-center">
        <span className="anim-pulse-ring absolute inset-0 rounded-full border-2 border-brand/50" />
        <span className="anim-pulse-ring absolute inset-0 rounded-full border-2 border-brand/50" style={{ animationDelay: '.9s' }} />
        <div className="relative size-40 overflow-hidden rounded-full border border-line bg-bg-2">
          <FaceScan className="absolute inset-0 m-auto size-24 text-sub/60" />
          <span className="anim-scan absolute inset-x-0 h-10 bg-[linear-gradient(180deg,transparent,rgba(126,211,33,.45),transparent)]" />
        </div>
        {['top-0 left-0 border-t-3 border-l-3 rounded-tl-2xl', 'top-0 right-0 border-t-3 border-r-3 rounded-tr-2xl', 'bottom-0 left-0 border-b-3 border-l-3 rounded-bl-2xl', 'bottom-0 right-0 border-b-3 border-r-3 rounded-br-2xl'].map((c) => (
          <span key={c} className={`absolute size-7 border-brand ${c}`} />
        ))}
      </div>

      <div className="anim-pop mt-8 flex items-center gap-3 rounded-2xl border border-brand/40 bg-brand/10 px-4 py-3 text-left" style={{ animationDelay: '1.8s' }}>
        <span className="grid size-9 place-items-center rounded-full bg-brand text-black"><Check className="size-5" /></span>
        <div>
          <b className="block text-sm">Welcome back, Rahul</b>
          <small className="text-sub">Door unlocked · 06:42</small>
        </div>
      </div>
    </div>
  );
}

const exercises = [
  { name: 'Bench press', sets: '4 × 8' },
  { name: 'Incline dumbbell press', sets: '3 × 10' },
  { name: 'Cable fly', sets: '3 × 12' },
  { name: 'Tricep pushdown', sets: '3 × 12' },
];

function WorkoutScreen() {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex h-full flex-col px-6 pt-8">
      <p className="anim-fade-up text-xs font-bold tracking-[.14em] text-brand uppercase">Today · Week 3</p>
      <div className="mt-2 flex items-center justify-between">
        <h3 className="anim-fade-up display text-4xl" style={{ animationDelay: '.1s' }}>Push day</h3>
        <svg viewBox="0 0 80 80" className="size-20 -rotate-90">
          <circle cx="40" cy="40" r={r} fill="none" stroke="var(--color-line)" strokeWidth="7" />
          <circle cx="40" cy="40" r={r} fill="none" stroke="url(#ring)" strokeWidth="7" strokeLinecap="round"
                  strokeDasharray={c} className="anim-ring" style={{ '--ring-from': c, '--ring-to': c * 0.25 }} />
          <defs>
            <linearGradient id="ring" x1="0" x2="1"><stop offset="0" stopColor="#7ED321" /><stop offset="1" stopColor="#FFC107" /></linearGradient>
          </defs>
        </svg>
      </div>

      <ul className="mt-5 space-y-2.5">
        {exercises.map((e, i) => {
          const done = i < 3;
          return (
            <li key={e.name} className="anim-slide-in flex items-center gap-3 rounded-2xl border border-line bg-panel px-3.5 py-3"
                style={{ animationDelay: `${0.3 + i * 0.25}s` }}>
              <span className={`grid size-7 shrink-0 place-items-center rounded-full ${done ? 'anim-pop bg-brand text-black' : 'border border-line'}`}
                    style={done ? { animationDelay: `${0.9 + i * 0.35}s` } : undefined}>
                {done && <Check className="size-4" />}
              </span>
              <span className="flex-1 text-sm font-semibold">{e.name}</span>
              <small className="text-sub">{e.sets}</small>
            </li>
          );
        })}
      </ul>

      <div className="anim-fade-up mt-auto mb-8 rounded-2xl bg-grad py-3.5 text-center text-sm font-bold text-black" style={{ animationDelay: '1.6s' }}>
        Log next set
      </div>
    </div>
  );
}

const bars = [42, 58, 50, 72, 64, 88, 76];

function DashboardScreen() {
  return (
    <div className="flex h-full flex-col px-6 pt-8">
      <p className="anim-fade-up text-xs font-bold tracking-[.14em] text-brand uppercase">Owner dashboard</p>
      <h3 className="anim-fade-up display mt-2 text-4xl" style={{ animationDelay: '.1s' }}>This week</h3>

      <div className="anim-fade-up mt-5 rounded-2xl border border-line bg-panel p-4" style={{ animationDelay: '.2s' }}>
        <div className="flex items-center justify-between text-xs text-sub">
          <span className="flex items-center gap-1.5"><Chart className="size-4 text-brand" />Check-ins</span>
          <span>Mon – Sun</span>
        </div>
        <div className="mt-4 flex h-28 items-end gap-2">
          {bars.map((h, i) => (
            <span key={i} className="anim-grow flex-1 origin-bottom rounded-t-md bg-grad"
                  style={{ height: `${h}%`, animationDelay: `${0.35 + i * 0.08}s` }} />
          ))}
        </div>
      </div>

      <p className="anim-fade-up mt-5 mb-2.5 text-xs font-semibold text-sub" style={{ animationDelay: '.9s' }}>Renewals</p>
      {['Priya S. · Quarterly', 'Arjun M. · Monthly'].map((n, i) => (
        <div key={n} className="anim-slide-in mb-2.5 flex items-center gap-3 rounded-2xl border border-line bg-panel px-3.5 py-3"
             style={{ animationDelay: `${1.1 + i * 0.3}s` }}>
          <Calendar className="size-5 text-sub" />
          <span className="flex-1 text-sm font-semibold">{n}</span>
          <span className="rounded-full bg-brand/15 px-2.5 py-1 text-[11px] font-bold text-brand">Paid</span>
        </div>
      ))}
    </div>
  );
}

const screens = [
  { label: 'Check-in', Screen: CheckInScreen },
  { label: 'Workout', Screen: WorkoutScreen },
  { label: 'Dashboard', Screen: DashboardScreen },
];
const DURATION = 5000;

export default function HeroPhone() {
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0); // bumps on manual select so the timer restarts

  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % screens.length), DURATION);
    return () => clearTimeout(t);
  }, [active, cycle]);

  const { Screen } = screens[active];
  return (
    <>
      <div className="anim-float-slow relative aspect-[9/16] overflow-hidden rounded-[34px] border border-line bg-bg shadow-[0_40px_120px_rgba(0,0,0,.6),0_0_0_8px_rgba(255,255,255,.03)]"
           role="img" aria-label={`GymBro app preview: ${screens[active].label} screen`}>
        <StatusBar />
        <div key={active} className="absolute inset-0 top-10">
          <Screen />
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="App preview screens">
        {screens.map((s, i) => (
          <button key={s.label} role="tab" aria-selected={i === active}
                  onClick={() => { setActive(i); setCycle((c) => c + 1); }}
                  className={`relative overflow-hidden rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${i === active ? 'border-brand/60 text-white' : 'border-line text-faint hover:text-sub'}`}>
            {i === active && <span key={`${active}-${cycle}`} className="anim-progress absolute inset-0 origin-left bg-brand/15" style={{ animationDuration: `${DURATION}ms` }} />}
            <span className="relative">{s.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
