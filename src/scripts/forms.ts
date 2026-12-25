import { incomingUtm } from './analytics';

/**
 * Netlify forms (book, call): a plain POST that works without JS — the browser checks
 * required / type / pattern. With JS: errors at the field (aria-describedby), focus on the first
 * invalid field, the hidden `source` filled in. Messages come from the markup: data-missing and
 * data-invalid on each input, so no copy or config gets into the client bundle. A radio group is a
 * <fieldset data-missing data-group="name"> with its error in #<fieldset id>-error.
 */

/** Hidden `source`: utm_source / utm_campaign from the address (or saved from the entry), else the referrer's host. */
export function entrySource(): string {
  const utm = incomingUtm();
  if (utm?.utm_source) return [utm.utm_source, utm.utm_campaign].filter(Boolean).join(' / ');
  try {
    const r = document.referrer ? new URL(document.referrer) : null;
    if (r && r.host !== location.host) return `referrer: ${r.host}`;
  } catch {
    /* bad referrer */
  }
  return '';
}

type Field = HTMLInputElement;

function messageFor(input: Field): string {
  const v = input.value.trim();
  if (!v) return input.required ? (input.dataset.missing ?? '') : '';
  if (input.type === 'email' && input.validity.typeMismatch) return input.dataset.invalid ?? '';
  if (input.type === 'tel' && v.replace(/\D/g, '').length < 10) return input.dataset.invalid ?? '';
  return '';
}

function show(input: HTMLElement, msg: string) {
  const err = document.getElementById(`${input.id}-error`);
  if (!err) return;
  err.textContent = msg;
  err.hidden = !msg;
  if (msg) {
    if (input instanceof HTMLInputElement) input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', err.id);
  } else {
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  }
}

type Group = HTMLFieldSetElement;
const radios = (g: Group) => Array.from(g.querySelectorAll<HTMLInputElement>(`input[name="${g.dataset.group}"]`));
const groupMessage = (g: Group): string => (radios(g).some((r) => r.checked) ? '' : (g.dataset.missing ?? ''));

/** Enhance a form; `onValid` runs right before a valid submit goes out — return false to stop it. */
export function enhanceForm(form: HTMLFormElement, onValid?: () => void | boolean) {
  const source = form.querySelector<HTMLInputElement>('input[name="source"]');
  if (source) source.value = entrySource();

  const fields = Array.from(form.querySelectorAll<Field>('input[data-missing]'));
  const groups = Array.from(form.querySelectorAll<Group>('fieldset[data-missing]'));
  form.noValidate = true;
  let tried = false;
  for (const input of fields) {
    const recheck = () => tried && show(input, messageFor(input));
    input.addEventListener('input', recheck);
    input.addEventListener('blur', recheck);
  }
  for (const g of groups) g.addEventListener('change', () => tried && show(g, groupMessage(g)));
  form.addEventListener('submit', (e) => {
    tried = true;
    // Fields and groups in the order they stand in the form, so focus lands on the first problem.
    const all: HTMLElement[] = Array.from(form.querySelectorAll<HTMLElement>('input[data-missing], fieldset[data-missing]'));
    const bad = all.filter((el) => {
      const msg = el instanceof HTMLFieldSetElement ? groupMessage(el) : messageFor(el as Field);
      show(el, msg);
      return Boolean(msg);
    });
    if (bad.length) {
      e.preventDefault();
      const first = bad[0];
      (first instanceof HTMLFieldSetElement ? radios(first)[0] : first)?.focus();
      return;
    }
    if (onValid?.() === false) e.preventDefault();
  });
}
