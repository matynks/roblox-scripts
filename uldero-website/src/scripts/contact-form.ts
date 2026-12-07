import { track } from './analytics';

/*
  Contact form. Delivery is pluggable and honest:
    1. data-endpoint set  → JSON POST to that URL (e.g. Formspree, own API)
    2. data-email set     → opens the visitor's email app with the message
    3. neither            → says plainly that sending is not connected yet
*/

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE = 20;

type State = 'success' | 'error' | 'info' | '';

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;

  const msg = form.dataset;
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]')!;
  const idleLabel = submitLabel.textContent ?? '';
  const fields = {
    name: form.elements.namedItem('name') as HTMLInputElement,
    email: form.elements.namedItem('email') as HTMLInputElement,
    message: form.elements.namedItem('message') as HTMLTextAreaElement,
  };

  const setStatus = (state: State, text: string) => {
    status.dataset.state = state;
    status.textContent = text;
  };

  const setError = (field: HTMLInputElement | HTMLTextAreaElement, text: string) => {
    const err = document.getElementById(`${field.id}-err`);
    if (text) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    if (err) err.textContent = text;
  };

  const validate = (field: HTMLInputElement | HTMLTextAreaElement): boolean => {
    const value = field.value.trim();
    let error = '';
    if (!value) error = msg.msgRequired ?? '';
    else if (field === fields.email && !EMAIL_RE.test(value)) error = msg.msgEmail ?? '';
    else if (field === fields.message && value.length < MIN_MESSAGE) error = msg.msgShort ?? '';
    setError(field, error);
    return !error;
  };

  // Validate on blur, re-validate while correcting.
  Object.values(fields).forEach((field) => {
    field.addEventListener('blur', () => field.value.trim() && validate(field));
    field.addEventListener('input', () => field.hasAttribute('aria-invalid') && validate(field));
  });

  let started = false;
  form.addEventListener('focusin', () => {
    if (started) return;
    started = true;
    track('contact_form_start', { locale: msg.locale ?? '' });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus('', '');

    const results = Object.values(fields).map(validate);
    if (results.includes(false)) {
      const firstInvalid = Object.values(fields).find((f) => f.hasAttribute('aria-invalid'));
      firstInvalid?.focus();
      track('contact_form_invalid');
      return;
    }

    const data = new FormData(form);
    // Honeypot filled → silently pretend success.
    if (String(data.get('company') ?? '').trim()) {
      setStatus('success', msg.msgSuccess ?? '');
      form.reset();
      return;
    }

    const payload = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      topic: String(data.get('topic') ?? ''),
      message: fields.message.value.trim(),
      locale: msg.locale ?? '',
      page: location.pathname,
    };

    if (msg.endpoint) {
      submit.disabled = true;
      submitLabel.textContent = msg.msgSending ?? idleLabel;
      try {
        const res = await fetch(msg.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus('success', msg.msgSuccess ?? '');
        form.reset();
        track('contact_form_sent', { topic: payload.topic || 'none', channel: 'endpoint' });
      } catch {
        setStatus('error', msg.msgError ?? '');
        track('contact_form_error');
      } finally {
        submit.disabled = false;
        submitLabel.textContent = idleLabel;
      }
      return;
    }

    if (msg.email) {
      const subject = `ULDERO — ${payload.topic || 'zpráva'} — ${payload.name}`;
      const body = `${payload.message}\n\n— ${payload.name} <${payload.email}>`;
      window.location.href = `mailto:${msg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('success', msg.msgSuccessMail ?? '');
      track('contact_form_sent', { topic: payload.topic || 'none', channel: 'mailto' });
      return;
    }

    // The standing notice already says this; replace it with the live status.
    form.querySelector<HTMLElement>('[data-form-notice]')?.setAttribute('hidden', '');
    setStatus('info', msg.msgNotConfigured ?? '');
    track('contact_form_unconfigured');
  });
}
