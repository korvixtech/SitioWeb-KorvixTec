/**
 * Modo claro u oscuro. BaseLayout aplica el modo antes de pintar la página; aquí se atiende
 * el botón y los cambios del dispositivo. Solo se guarda una elección distinta a la del dispositivo.
 */
const KEY = 'kt-theme';
type Theme = 'light' | 'dark';
const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: dark)');
const systemTheme = (): Theme => (system.matches ? 'dark' : 'light');
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-switch]');

function saved(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch { return null; }
}
function save(theme: Theme) {
  try {
    if (theme === systemTheme()) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch { /* sin almacenamiento, el cambio dura hasta salir de la página */ }
}
function apply(theme: Theme) {
  root.dataset.theme = theme;
  buttons.forEach((button) => button.setAttribute('aria-pressed', String(theme === 'dark')));
}

buttons.forEach((button) => button.addEventListener('click', () => {
  const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  save(next);
  apply(next);
}));
system.addEventListener('change', () => apply(saved() ?? systemTheme()));
addEventListener('storage', (e) => { if (e.key === KEY) apply(saved() ?? systemTheme()); });
apply(saved() ?? systemTheme());

export {};
