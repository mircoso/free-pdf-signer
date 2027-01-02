// Free PDF Signer - Copyright (C) 2026 Mirco Solato - AGPL-3.0-or-later
// Anonymous usage counter (GoatCounter): how many times the app is opened, installed and used.
// No cookies, nothing that identifies the user, and nothing about the documents: only the names listed below.
// The privacy page (tools/privacy-texts.js) describes what is sent: keep it up to date.
// It runs on the official site (and its former address) only; other copies of the app never contact the counter.

const ENDPOINT = 'https://free-pdf-signer.goatcounter.com/count';
const OFFICIAL_HOSTS = ['free-pdf-signer.mircoso.com', 'mircoso.github.io'];

function send(path, title, isEvent) {
  if (!OFFICIAL_HOSTS.includes(location.hostname)) return;
  try {
    const params = new URLSearchParams({
      p: path,
      t: title,
      s: `${screen.width},${screen.height},${window.devicePixelRatio || 1}`,
      rnd: Math.random().toString(36).slice(2, 7)
    });
    if (isEvent) params.set('e', 'true');
    else if (document.referrer) params.set('r', document.referrer);
    new Image().src = `${ENDPOINT}?${params}`;
  } catch (e) { /* counting must never get in the way */ }
}

// One visit per opening; the installed app is counted separately from the browser.
export function countVisit(installed) {
  send(installed ? '/installed-app' : '/', installed ? 'Installed app' : 'Web page', false);
}

// name: 'install' (app installed) or 'save-pdf' (a PDF was saved).
export function countEvent(name) {
  send(name, name, true);
}
