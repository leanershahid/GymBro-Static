import { useEffect, useState } from 'react';
import { memberSizes } from '../content.js';
import { sendDemoRequest } from '../demoRequest.js';
import { Container, Reveal, btnPrimary } from './ui.jsx';

const field = 'h-12 w-full rounded-[14px] border bg-bg/80 px-4.5 text-[15px] outline-none transition placeholder:text-faint focus:border-brand focus:ring-4 focus:ring-brand/15';
const required = [
  { name: 'name', placeholder: 'Your name', autoComplete: 'name', type: 'text' },
  { name: 'gym', placeholder: 'Gym name', autoComplete: 'organization', type: 'text' },
  { name: 'phone', placeholder: 'Phone or WhatsApp', autoComplete: 'tel', type: 'tel' },
];

// The request is saved for the sales team in the background (see demoRequest.js); the visitor stays here.
export default function DemoCta() {
  const [form, setForm] = useState({ name: '', gym: '', phone: '', members: '', website: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [error, setError] = useState('');
  // The API may be waking up: after a few seconds, say so rather than look stuck.
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (status !== 'sending') { setSlow(false); return undefined; }
    const t = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(t);
  }, [status]);

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: false }); };

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const missing = Object.fromEntries(required.filter((f) => !form[f.name].trim()).map((f) => [f.name, true]));
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 8) missing.phone = true;
    if (Object.keys(missing).length) {
      setErrors(missing);
      e.currentTarget.querySelector(`[name="${Object.keys(missing)[0]}"]`)?.focus();
      return;
    }
    // Bots fill the hidden "website" field; pretend it worked and send nothing.
    if (form.website) { setStatus('sent'); return; }
    setStatus('sending');
    try {
      await sendDemoRequest(form);
      setStatus('sent');
    } catch (err) {
      setError(err.message);
      setStatus('failed');
    }
  };

  return (
    <div id="demo" className="pb-20 sm:pb-28">
      <Container>
        <Reveal className="grid items-center gap-12 overflow-hidden rounded-3xl border border-brand/30 px-5 py-10 sm:rounded-[32px] sm:px-9 sm:py-14 lg:grid-cols-[1.2fr_1fr] lg:px-16 lg:py-20
          bg-[radial-gradient(circle_at_85%_20%,rgba(255,193,7,.18),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(126,211,33,.25),transparent_50%)] bg-panel">
          <div>
            <span className="eyebrow">Book a demo</span>
            <h2 className="display mb-4 text-[clamp(34px,5vw,58px)]">Ready to <span className="grad-text">level up</span> your gym?</h2>
            <p className="text-lg text-sub">See GymBro running with your own plans and classes. A 20-minute walkthrough, no commitment.</p>
          </div>

          {status === 'sent' ? (
            <div role="status" className="p-6 text-center">
              <b className="display mb-1.5 block text-[26px]">Thanks, {form.name.trim().split(' ')[0]}! 💪</b>
              <p className="text-sub">Your demo request is in. We'll call or WhatsApp you on {form.phone.trim()} within one working day.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-3">
              {required.map((f) => (
                <input key={f.name} {...f} aria-label={f.placeholder} required value={form[f.name]} onChange={set(f.name)}
                  aria-invalid={errors[f.name] || undefined} disabled={status === 'sending'}
                  className={`${field} text-white ${errors[f.name] ? 'border-err' : 'border-line'}`} />
              ))}
              <select name="members" aria-label="Number of members" value={form.members} onChange={set('members')} disabled={status === 'sending'}
                className={`${field} appearance-none border-line ${form.members ? 'text-white' : 'text-sub'}`}>
                <option value="">How many members?</option>
                {memberSizes.map((m) => <option key={m}>{m}</option>)}
              </select>
              {/* Honeypot: hidden from people, filled in by spam bots. */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={set('website')}
                className="absolute -left-[9999px] h-px w-px opacity-0" />
              <button type="submit" disabled={status === 'sending'} className={`${btnPrimary} w-full disabled:cursor-wait disabled:opacity-70`}>
                {status === 'sending' ? 'Sending…' : 'Request my demo'}
              </button>
              {status === 'failed' ? (
                <small role="alert" className="text-center text-[13px] text-err">
                  {error}
                </small>
              ) : status === 'sending' && slow ? (
                <small role="status" className="text-center text-[13px] text-sub">Still sending, this can take up to a minute. Please keep this page open.</small>
              ) : (
                <small className="text-center text-[13px] text-faint">We'll get back to you within one working day.</small>
              )}
            </form>
          )}
        </Reveal>
      </Container>
    </div>
  );
}
