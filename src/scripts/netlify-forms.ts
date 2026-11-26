/**
 * Submits Netlify forms in the background and shows the result in place.
 * Without JavaScript, the forms still post normally and Netlify shows /thanks.
 * See https://docs.netlify.com/forms/setup/#submit-javascript-rendered-forms-with-ajax
 */
import { site } from '../data/site';

const PHONE = site.phone;

function setBusy(form: HTMLFormElement, busy: boolean) {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!button) return;
  if (busy) {
    button.dataset.label = button.textContent ?? '';
    button.textContent = 'Sending…';
  } else if (button.dataset.label) {
    button.textContent = button.dataset.label;
  }
  button.disabled = busy;
  form.setAttribute('aria-busy', String(busy));
}

function showError(form: HTMLFormElement, message: string | null) {
  const region = form.querySelector<HTMLElement>('[data-form-error]');
  if (!region) return;
  region.textContent = message ?? '';
  region.hidden = !message;
}

function showSuccess(form: HTMLFormElement) {
  const panel = document.createElement('div');
  panel.tabIndex = -1;
  panel.setAttribute('role', 'status');
  panel.className = 'appear border-t-2 border-gold bg-white px-6 py-8 sm:px-8';

  const heading = document.createElement('p');
  heading.className = 'font-sans text-xl font-medium text-navy';
  heading.textContent = 'Thank you. Your message is sent.';

  const text = document.createElement('p');
  text.className = 'mt-3 text-muted';
  text.textContent = `We will reply by email or phone soon. If it is urgent, call us on ${PHONE}.`;

  panel.append(heading, text);
  form.replaceWith(panel);
  panel.focus();
}

document.addEventListener('submit', async (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.matches('[data-netlify]')) return;

  event.preventDefault();
  showError(form, null);
  setBusy(form, true);

  const data = new URLSearchParams();
  new FormData(form).forEach((value, key) => data.append(key, String(value)));

  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: data.toString(),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    showSuccess(form);
  } catch {
    setBusy(form, false);
    showError(
      form,
      `Your message did not send. Check your connection and try again, or call us on ${PHONE}.`
    );
  }
});
