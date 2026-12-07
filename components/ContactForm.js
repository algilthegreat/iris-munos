'use client';
import { useState } from 'react';
import { CONTACT_EMAIL } from '@/lib/site';

const TOPICS = ['Concert', 'Formation', 'Séjour pour mes élèves', 'Presse', 'Autre']; // values sent with the message

// The site is static (GitHub Pages): messages go to a form service such as Formspree.
// NEXT_PUBLIC_FORM_ENDPOINT = https://formspree.io/f/<id> (set at build time). Without it the form
// says it is not active yet and offers the e-mail address instead.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';

// Contact form. The confirmation appears only after the service confirms the message was received.
// t: data/i18n/<lang>.js ui.form
export default function ContactForm({ t, lang = 'fr' }) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | unavailable
  const [errors, setErrors] = useState({});

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const errs = {};
    if (!data.name?.trim()) errs.name = t.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email || '')) errs.email = t.errEmail;
    if ((data.message || '').trim().length < 10) errs.message = t.errMessage;
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    if (!ENDPOINT) {
      setStatus('unavailable');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, lang, _subject: `[Site] ${data.topic || 'Contact'} · ${data.name}` }),
      });
      if (res.ok) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="border-t border-(--rule) pt-8">
        <p className="t-h2">{t.sentTitle}</p>
        <p className="t-muted mt-4">{t.sentText}</p>
        <button type="button" className="link mt-6" onClick={() => setStatus('idle')}>
          {t.again}
        </button>
      </div>
    );
  }

  const field =
    'mt-2 block w-full border border-(--rule) bg-transparent px-4 py-3 text-base text-(--fg) transition-colors focus:border-(--accent) focus:outline-none focus-visible:outline-2 focus-visible:outline-(--focus)';
  const Err = ({ id }) =>
    errors[id] ? (
      <p id={`${id}-err`} className="mt-2 text-sm text-(--accent)">
        {errors[id]}
      </p>
    ) : null;
  const described = (id) => (errors[id] ? `${id}-err` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7">
      <div>
        <label htmlFor="name" className="t-label">{t.name}</label>
        <input id="name" name="name" autoComplete="name" required className={field} aria-invalid={!!errors.name} aria-describedby={described('name')} />
        <Err id="name" />
      </div>
      <div>
        <label htmlFor="email" className="t-label">{t.email}</label>
        <input id="email" name="email" type="email" autoComplete="email" required className={field} aria-invalid={!!errors.email} aria-describedby={described('email')} />
        <Err id="email" />
      </div>
      <div>
        <label htmlFor="topic" className="t-label">{t.topic}</label>
        <select id="topic" name="topic" className={`${field} appearance-none`} defaultValue="Concert">
          {TOPICS.map((v) => (
            <option key={v} value={v} className="text-noir">
              {t.topics[v]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="t-label">{t.message}</label>
        <textarea id="message" name="message" rows={6} required className={field} aria-invalid={!!errors.message} aria-describedby={described('message')} />
        <Err id="message" />
      </div>
      {/* honeypot, hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">{t.honeypot}</label>
        <input id="website" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="t-muted text-sm">{t.privacy}</p>

      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? t.sending : t.send}
        <span className="arrow" aria-hidden="true">→</span>
      </button>

      <div aria-live="polite">
        {status === 'error' && (
          <p className="t-accent">
            {t.error} {CONTACT_EMAIL}.
          </p>
        )}
        {status === 'unavailable' && (
          <p className="t-accent">
            {t.unavailable}{' '}
            <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
