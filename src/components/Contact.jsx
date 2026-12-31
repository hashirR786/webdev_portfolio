import { useState } from 'react';
import { enquirySubject, mailtoLink, site, whatsappLink } from '../data/site.config';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import Icon from './ui/Icon';

const FIELD =
  'w-full rounded-xl border border-border bg-bg px-4 py-3 text-[0.95rem] text-text transition-colors placeholder:text-faint focus:border-accent focus:outline-none';
const LABEL = 'mb-2 block text-sm font-medium text-muted';
const { provider, formspreeId, emailjs } = site.form;
const providerValues = provider === 'emailjs'
  ? [emailjs.serviceId, emailjs.templateId, emailjs.publicKey]
  : [formspreeId];
const useEmailDraft = providerValues.some((value) => !value || value.startsWith('YOUR_'));

/** Sends the payload to whichever provider is configured in site.config.js. */
async function submitForm(payload) {
  if (provider === 'emailjs') {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: emailjs.serviceId,
        template_id: emailjs.templateId,
        user_id: emailjs.publicKey,
        template_params: payload,
      }),
    });
    if (!response.ok) throw new Error(await response.text());
    return;
  }

  // Default: Formspree
  const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.errors?.[0]?.message || 'Submission failed');
  }
}

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    // Honeypot — bots fill hidden fields, humans never see them.
    if (data._gotcha) return;
    delete data._gotcha;

    if (useEmailDraft) {
      const body = [
        `Email: ${data.email}`,
        ...(data.whatsapp ? [`WhatsApp: ${data.whatsapp}`] : []),
        '',
        data.message,
      ].join('\n');
      const draft = new URL('https://mail.google.com/mail/');
      draft.search = new URLSearchParams({
        view: 'cm',
        fs: '1',
        to: site.contact.email,
        su: enquirySubject,
        body,
      });
      window.open(draft.href, '_blank', 'noopener,noreferrer');
      return;
    }

    setStatus('sending');
    setError('');

    try {
      await submitForm(data);
      setStatus('sent');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(
        err instanceof Error && err.message
          ? err.message
          : 'Something went wrong. Please use WhatsApp or email instead.'
      );
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-border bg-bg-soft/60 py-20 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left: the pitch and the fast routes */}
          <div>
            <SectionHeading
              id="contact-heading"
              title="Tell me about your project"
              lead="Send an enquiry here or message me directly. I reply within a day."
            />

            <div className="mt-9 space-y-3">
              <Reveal
                as="a"
                y={16}
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-fire flex items-center gap-3.5 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-accent/50"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon name="whatsapp" className="size-5" />
                </span>
                <span className="text-left">
                  <span className="block text-sm font-bold">WhatsApp</span>
                  <span className="block text-sm text-faint">
                    +{site.contact.whatsapp.slice(0, 2)} {site.contact.whatsapp.slice(2)}
                  </span>
                </span>
                <Icon name="arrowRight" className="ml-auto size-4 text-faint" />
                <span className="sr-only">(opens in a new tab)</span>
              </Reveal>

              <Reveal
                as="a"
                y={16}
                delay={0.08}
                href={mailtoLink}
                className="pixel-fire flex items-center gap-3.5 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-accent/50"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon name="mail" className="size-5" />
                </span>
                <span className="text-left">
                  <span className="block text-sm font-bold">Email</span>
                  <span className="block text-sm break-all text-faint">
                    {site.contact.email}
                  </span>
                </span>
                <Icon name="arrowRight" className="ml-auto size-4 text-faint" />
              </Reveal>
            </div>

            <Reveal y={14}>
              <p className="mt-7 flex items-center gap-2 text-sm text-faint">
                <Icon name="pin" className="size-4 shrink-0" />
                Based in {site.location} — working with clients across India and
                internationally.
              </p>
            </Reveal>
          </div>

          {/* Right: the form */}
          <Reveal y={30} delay={0.08}>
            <form
              onSubmit={handleSubmit}
              noValidate={false}
              className="card-surface p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={LABEL} htmlFor="whatsapp">
                    WhatsApp number <span className="font-normal text-faint">(optional)</span>
                  </label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    autoComplete="tel"
                    className={FIELD}
                  />
                </div>

                <div>
                  <label className={LABEL} htmlFor="email">
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@business.com"
                    className={FIELD}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="message">
                    Your enquiry <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="A bit about your business, what the site needs to do, and any deadline you have in mind."
                    className={`${FIELD} resize-y`}
                  />
                </div>
              </div>

              {/* Honeypot: hidden from people, irresistible to bots. */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute h-0 w-0 overflow-hidden opacity-0"
              />

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="pixel-fire pixel-fire-filled inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 font-semibold text-accent-ink transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : useEmailDraft ? 'Open Gmail draft' : 'Send enquiry'}
                  {status !== 'sending' && (
                    <Icon name="arrowRight" className="size-5" strokeWidth={2} />
                  )}
                </button>
                {useEmailDraft && (
                  <p className="text-sm text-faint">Review and send the draft in Gmail. Opens in a new tab.</p>
                )}
              </div>

              {/* Status messages, announced to screen readers. */}
              <div aria-live="polite" className="mt-4">
                {status === 'sent' && (
                  <p className="flex items-start gap-2 rounded-xl border border-accent/40 bg-accent/10 p-3.5 text-sm text-text">
                    <Icon
                      name="check"
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      strokeWidth={2.4}
                    />
                    Thanks — your message is in. I will get back to you within a day.
                  </p>
                )}
                {status === 'error' && (
                  <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-sm text-text">
                    {error}{' '}
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-accent underline underline-offset-4"
                    >
                      Message me on WhatsApp instead
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
