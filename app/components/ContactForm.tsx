'use client';

import { useEffect, useState, type FormEvent } from 'react';

type Values = { projectType: string; budget: string; message: string };
type Status = {
  state: 'idle' | 'sending' | 'ok' | 'error';
  text: string;
  /** Pre-filled email, so a failed send doesn't lose what was typed. */
  mailto?: string;
};

const EMPTY: Values = { projectType: '', budget: '', message: '' };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: 'idle', text: '' });
  const [values, setValues] = useState<Values>(EMPTY);

  // The estimator hands a pre-filled brief over through this event.
  useEffect(() => {
    const applyEstimate = (event: Event) =>
      setValues((event as CustomEvent<Values>).detail);
    window.addEventListener('portfolio-estimate', applyEstimate);
    return () => window.removeEventListener('portfolio-estimate', applyEstimate);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Keep a reference: `event.currentTarget` is nulled once the handler
    // returns, so reading it after an await would throw.
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));

    setStatus({ state: 'sending', text: 'Sending…' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      form.reset();
      setValues(EMPTY);
      setStatus({
        state: 'ok',
        text: 'Received — Dũng will reply within 24 hours.',
      });
    } catch {
      const draft = [
        payload.message,
        '',
        `Name: ${payload.name}`,
        `Project: ${payload.projectType ?? '—'}`,
        `Budget: ${payload.budget || '—'}`,
      ].join('\n');
      setStatus({
        state: 'error',
        text: 'Could not send right now.',
        mailto:
          'mailto:leduyhoangdung6i@gmail.com?subject=' +
          encodeURIComponent('Project brief') +
          '&body=' +
          encodeURIComponent(draft),
      });
    }
  }

  const sending = status.state === 'sending';

  return (
    <form className="contact-form panel" onSubmit={submit} noValidate={false}>
      {/* Honeypot for bots; off-screen and skipped by keyboard and AT. */}
      <input
        className="hp"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <label>
        Name
        <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" />
      </label>

      <label>
        Email
        <input
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          placeholder="you@company.com"
        />
      </label>

      <label>
        Project type
        <select
          name="projectType"
          value={values.projectType}
          onChange={(e) => setValues({ ...values, projectType: e.target.value })}
        >
          <option value="" disabled>
            Select an option
          </option>
          <option>Landing page</option>
          <option>Web application</option>
          <option>Fullstack ERP</option>
          <option>Mobile app</option>
          <option>Other</option>
        </select>
      </label>

      <label>
        Estimated budget
        <input
          name="budget"
          maxLength={80}
          value={values.budget}
          onChange={(e) => setValues({ ...values, budget: e.target.value })}
          placeholder="e.g. $2,000 – $4,000"
        />
      </label>

      <label className="form-wide">
        Tell me a little about it
        <textarea
          name="message"
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          required
          maxLength={3500}
          rows={4}
          placeholder="Goals, audience, key features, deadline…"
        />
      </label>

      <button className="btn-primary" type="submit" disabled={sending}>
        {sending ? 'Sending…' : 'Send project brief →'}
      </button>

      {status.text && (
        <p className="form-status" data-state={status.state} role="status">
          {status.state === 'ok' && <span aria-hidden="true">✓</span>}
          {status.text}
          {status.mailto && (
            <a className="tlink" href={status.mailto}>
              Send it by email instead →
            </a>
          )}
        </p>
      )}
    </form>
  );
}
