import { useState } from 'react';
import { CONTACT_EMAIL, memberSizes } from '../content.js';
import { Container, Reveal, btnPrimary } from './ui.jsx';

const field = 'h-13 w-full rounded-[14px] border bg-bg/80 px-4.5 text-base outline-none transition placeholder:text-faint focus:border-brand';
const required = [
  { name: 'name', placeholder: 'Your name', autoComplete: 'name', type: 'text' },
  { name: 'gym', placeholder: 'Gym name', autoComplete: 'organization', type: 'text' },
  { name: 'phone', placeholder: 'Phone or WhatsApp', autoComplete: 'tel', type: 'tel' },
];

// There's no backend: submitting opens the visitor's email app with the request filled in.
export default function DemoCta() {
  const [form, setForm] = useState({ name: '', gym: '', phone: '', members: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: false }); };

  const submit = (e) => {
    e.preventDefault();
    const missing = Object.fromEntries(required.filter((f) => !form[f.name].trim()).map((f) => [f.name, true]));
    if (Object.keys(missing).length) {
      setErrors(missing);
      e.currentTarget.querySelector(`[name="${Object.keys(missing)[0]}"]`)?.focus();
      return;
    }
    const body = [`Name: ${form.name}`, `Gym: ${form.gym}`, `Phone: ${form.phone}`, `Members: ${form.members || 'Not given'}`].join('\n');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`GymBro demo request: ${form.gym}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div id="demo" className="pb-20 sm:pb-28">
      <Container>
        <Reveal className="grid items-center gap-12 overflow-hidden rounded-3xl border border-brand/30 px-5 py-10 sm:rounded-[32px] sm:px-9 sm:py-14 lg:grid-cols-[1.2fr_1fr] lg:px-16 lg:py-20
          bg-[radial-gradient(circle_at_85%_20%,rgba(255,193,7,.18),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(126,211,33,.25),transparent_50%)] bg-panel">
          <div>
            <span className="eyebrow">Book a demo</span>
            <h2 className="display mb-3.5 text-[clamp(42px,6vw,72px)]">Ready to <span className="grad-text">level up</span> your gym?</h2>
            <p className="text-lg text-sub">See GymBro running with your own plans and classes. A 20-minute walkthrough, no commitment.</p>
          </div>

          {sent ? (
            <div role="status" className="p-6 text-center">
              <b className="mb-1.5 block text-[22px]">Thanks, we've got it! 💪</b>
              <p className="text-sub">Your email app should have opened with your request. Send it and we'll be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-3">
              {required.map((f) => (
                <input key={f.name} {...f} aria-label={f.placeholder} required value={form[f.name]} onChange={set(f.name)}
                  aria-invalid={errors[f.name] || undefined}
                  className={`${field} text-white ${errors[f.name] ? 'border-err' : 'border-line'}`} />
              ))}
              <select name="members" aria-label="Number of members" value={form.members} onChange={set('members')}
                className={`${field} appearance-none border-line ${form.members ? 'text-white' : 'text-sub'}`}>
                <option value="">How many members?</option>
                {memberSizes.map((m) => <option key={m}>{m}</option>)}
              </select>
              <button type="submit" className={`${btnPrimary} w-full`}>Request my demo</button>
              <small className="text-center text-[13px] text-faint">We'll get back to you within one working day.</small>
            </form>
          )}
        </Reveal>
      </Container>
    </div>
  );
}
