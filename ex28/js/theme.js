const preference = window.matchMedia('(prefers-color-scheme: dark)');
const key = 'cse122.theme';
const button = document.querySelector('#theme');
let choice;
try {
  const value = localStorage.getItem(key);
  if (['light', 'dark'].includes(value)) choice = value;
} catch {
  /* Bộ nhớ có thể bị chặn khi mở tệp cục bộ. */
}

function applyTheme() {
  const mode = choice ?? (preference.matches ? 'dark' : 'light');
  document.documentElement.dataset.bsTheme = mode;
  button.setAttribute('aria-pressed', String(mode === 'dark'));
  button.textContent = mode === 'dark' ? '☀ Sáng' : '☾ Tối';
}
preference.addEventListener('change', applyTheme);
button.addEventListener('click', () => {
  choice = document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(key, choice);
  } catch {
    /* Chỉ áp dụng cho lần mở này. */
  }
  applyTheme();
});
applyTheme();
