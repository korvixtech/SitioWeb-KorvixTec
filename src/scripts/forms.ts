/** Validación y envío de todos los formularios [data-form]. Al terminar emite `form:sent`. */
const digits = (value: string) => value.replace(/\D/g, '').length;
const rules: Record<string, (value: string) => boolean> = {
  name: (v) => v.length >= 3,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
  phone: (v) => digits(v) >= 9 && digits(v) <= 15,
  message: (v) => v.length >= 20,
};
type Control = HTMLInputElement | HTMLTextAreaElement;

function check(control: Control): boolean {
  if (control instanceof HTMLInputElement && control.type === 'checkbox') {
    const valid = !control.required || control.checked;
    control.closest('.check')?.classList.toggle('err', !valid);
    control.setAttribute('aria-invalid', String(!valid));
    return valid;
  }
  if (!control.required) return true;
  const value = control.value.trim();
  const valid = (rules[control.name] ?? ((v: string) => v.length > 0))(value);
  const field = control.closest('.fld');
  field?.classList.toggle('err', !valid);
  field?.classList.toggle('okk', valid);
  control.setAttribute('aria-invalid', String(!valid));
  return valid;
}

/** Texto legible de los campos llenados, para el envío por WhatsApp. */
function summary(form: HTMLFormElement): string {
  const skip = ['form-name', 'bot-field', 'privacy'];
  return [...new FormData(form)]
    .filter(([key, value]) => !skip.includes(key) && typeof value === 'string' && value.trim())
    .map(([key, value]) => {
      const label = form.querySelector(`[name="${key}"]`)?.closest('.fld')?.querySelector('.fl')?.textContent?.replace('*', '').trim();
      return label ? `${label}: ${value}` : String(value);
    }).join('\n');
}

document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((form) => {
  const error = form.querySelector<HTMLElement>('[data-form-error]')!;
  const button = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
  const controls = () => [...form.querySelectorAll<Control>('input:not([type="hidden"]):not([name="bot-field"]), textarea')];

  form.addEventListener('input', (e) => { const c = e.target as Control; if (c.getAttribute('aria-invalid') === 'true') check(c); });
  form.addEventListener('focusout', (e) => { const c = e.target as Control; if (c.matches('input, textarea') && c.type !== 'checkbox' && c.value.trim()) check(c); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const invalid = controls().filter((c) => !check(c));
    if (invalid.length) { invalid[0].focus(); return; }
    error.classList.remove('on');
    button.disabled = true;
    try {
      const body = new URLSearchParams([...new FormData(form)] as [string, string][]);
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
      if (!response.ok) throw new Error(String(response.status));
      form.dispatchEvent(new CustomEvent('form:sent', { bubbles: true }));
    } catch {
      const link = document.createElement('a');
      link.href = `https://wa.me/${error.dataset.wa}?text=${encodeURIComponent(summary(form))}`;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = error.dataset.link!;
      error.replaceChildren(`${error.dataset.text} `, link, '.');
      error.classList.add('on');
    } finally {
      button.disabled = false;
    }
  });
});

/* Cambia el formulario por el mensaje de confirmación */
document.addEventListener('form:sent', (e) => {
  const box = (e.target as HTMLElement).closest<HTMLElement>('[data-form-box]');
  if (!box) return;
  box.classList.add('sent');
  box.querySelector<HTMLElement>('[data-form-ok]')?.focus();
});

export {};
