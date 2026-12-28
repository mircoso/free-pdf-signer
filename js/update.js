// Free PDF Signer - Copyright (C) 2026 Mirco Solato - AGPL-3.0-or-later
// Automatic updates: the app looks for a new version once a week, or on demand.
// When releasing, change the version here and in version.json.
import { t } from './i18n.js';

export const APP_VERSION = '1.8.0';

const OFFICIAL = 'https://mircoso.github.io/free-pdf-signer/';
const WEEK = 7 * 24 * 60 * 60 * 1000;
const LAST_KEY = 'fps.lastUpdateCheck';
const RELOAD_KEY = 'fps.reloadedFor';

function isNewer(a, b) {
  const pa = String(a).split('.').map(Number), pb = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    const x = pa[i] || 0, y = pb[i] || 0;
    if (x !== y) return x > y;
  }
  return false;
}

async function publishedVersion(base) {
  const res = await fetch(`${base}version.json?t=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return String((await res.json()).version);
}

async function apply(version, isDirty, notify) {
  let reloaded = null;
  try { reloaded = sessionStorage.getItem(RELOAD_KEY); } catch (e) { /* ignore */ }
  if (reloaded === version) { notify(t('updManual')); return; }
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) await reg.update();
    }
    if (window.caches) for (const key of await caches.keys()) await caches.delete(key);
  } catch (e) { /* the reload below still fetches the new files */ }
  if (isDirty()) { notify(t('updReady').replace('{v}', version)); return; }
  try { sessionStorage.setItem(RELOAD_KEY, version); } catch (e) { /* ignore */ }
  notify(t('updApplying').replace('{v}', version));
  setTimeout(() => location.reload(), 1500);
}

// manual = true when the user pressed the button: every outcome is reported.
export async function checkForUpdates({ manual, isDirty, notify }) {
  let version;
  try {
    version = await publishedVersion('./');
  } catch (e) {
    if (manual) notify(t('updOffline'), true);
    return;
  }
  try { localStorage.setItem(LAST_KEY, String(Date.now())); } catch (e) { /* ignore */ }
  if (isNewer(version, APP_VERSION)) { await apply(version, isDirty, notify); return; }

  // Copies hosted elsewhere (your own server, localhost) cannot update themselves:
  // they only tell the user that a newer release exists on the official site.
  if (!location.href.startsWith(OFFICIAL)) {
    try {
      const official = await publishedVersion(OFFICIAL);
      if (isNewer(official, APP_VERSION)) { notify(t('updGithub').replace('{v}', official)); return; }
    } catch (e) { /* official site unreachable: nothing to report */ }
  }
  if (manual) notify(t('updNone').replace('{v}', APP_VERSION));
}

export function scheduleWeeklyCheck(options) {
  let last = 0;
  try { last = Number(localStorage.getItem(LAST_KEY)) || 0; } catch (e) { /* ignore */ }
  if (Date.now() - last >= WEEK) checkForUpdates({ ...options, manual: false });
}
