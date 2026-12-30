// Läuft nur unter der alten Adresse: leitet auf dieselbe Seite der neuen weiter und gibt mit, was der Browser hier gespeichert hat.
// Die Einträge stehen hinter dem #, diesen Teil schickt der Browser an keinen Server. Hier gelöscht wird nichts.
(() => {
  const NEW = 'https://felinopia.com/';
  const OLD = '/katzentarot/';
  const KEYS = ['katzentarot-album', 'katzentarot-notizen', 'katzentarot-jahreskarten', 'katzentarot-rueckseite', 'cat', 'cat-2', 'theme', 'sound'];

  const path = location.pathname.startsWith(OLD) ? location.pathname.slice(OLD.length).replace(/index\.html$/, '') : '';
  const data = {};
  try {
    for (const key of KEYS) {
      const value = localStorage.getItem(key);
      if (value !== null) data[key] = value;
    }
  } catch { /* Speicher gesperrt: nichts mitzunehmen */ }
  const encode = (text) => btoa(Array.from(new TextEncoder().encode(text), (byte) => String.fromCharCode(byte)).join('')).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  const addressOf = (target) => (Object.keys(data).length > 0 ? `${NEW}umzug.html#${encode(JSON.stringify({ target, data }))}` : NEW + target);

  // Die App auf dem Startbildschirm gehört fest zur alten Adresse. Dort hilft nur eine Erklärung, und weiter geht es zur Anleitung für die neue.
  const isApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (!isApp) { location.replace(addressOf(path + location.hash)); return; }
  document.addEventListener('DOMContentLoaded', () => {
    const copy = document.getElementById('copy');
    const button = document.getElementById('open');
    const address = addressOf(button.dataset.app);
    button.href = address;
    document.getElementById('app').hidden = false;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      const status = document.querySelector('[role=status]');
      try { await navigator.clipboard.writeText(address); status.textContent = copy.dataset.done; } catch { status.textContent = copy.dataset.failed; }
    });
  });
})();
