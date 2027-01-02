// Free PDF Signer - Copyright (C) 2026 Mirco Solato - AGPL-3.0-or-later
// Writes the search metadata of index.html and one copy of the page per language
// (it/, es/, fr/, de/, zh/) with the texts already translated, so that search engines
// can read every language. It also writes the privacy page of every language from
// tools/privacy-texts.js. Run it after changing index.html, js/i18n.js or those texts:
//
//   node tools/build-pages.js
//
// No dependencies; works with old versions of Node.
const fs = require('fs');
const path = require('path');

const privacy = require('./privacy-texts.js');

const root = path.join(__dirname, '..');
const SITE = 'https://free-pdf-signer.mircoso.com/';

const META = {
  en: {
    hreflang: 'en',
    title: 'Free PDF Signer - free PDF reader to fill and sign PDF online',
    desc: 'Free PDF reader and signer: open, read, fill in forms and sign PDF files online. Open source, no account, works offline, nothing is uploaded.',
    og: 'Open, read, fill in and sign PDF files for free. Open source, works offline, nothing is uploaded.'
  },
  it: {
    hreflang: 'it',
    title: 'Firmare PDF gratis online, senza registrazione - Free PDF Signer',
    desc: 'Compila e firma i PDF gratis dal browser. Open source, senza account e senza caricare nulla: i documenti restano sul tuo dispositivo. Funziona anche offline.',
    og: 'Apri, compila e firma i PDF gratis. Open source, funziona offline, non viene caricato nulla.'
  },
  es: {
    hreflang: 'es',
    title: 'Firmar PDF gratis online, sin registro - Free PDF Signer',
    desc: 'Rellena y firma archivos PDF gratis desde el navegador. Código abierto, sin cuenta y sin subir nada: tus documentos se quedan en tu dispositivo. Funciona sin conexión.',
    og: 'Abre, rellena y firma archivos PDF gratis. Código abierto, funciona sin conexión, no se sube nada.'
  },
  fr: {
    hreflang: 'fr',
    title: 'Signer un PDF gratuitement en ligne, sans inscription - Free PDF Signer',
    desc: 'Remplissez et signez vos PDF gratuitement dans le navigateur. Open source, sans compte et sans envoi : vos documents restent sur votre appareil. Fonctionne hors ligne.',
    og: 'Ouvrez, remplissez et signez vos PDF gratuitement. Open source, fonctionne hors ligne, rien n\'est envoyé.'
  },
  de: {
    hreflang: 'de',
    title: 'PDF kostenlos ausfüllen und unterschreiben, ohne Anmeldung - Free PDF Signer',
    desc: 'PDF-Dateien kostenlos im Browser ausfüllen und unterschreiben. Open Source, ohne Konto und ohne Upload: Ihre Dokumente bleiben auf Ihrem Gerät. Funktioniert auch offline.',
    og: 'PDF-Dateien kostenlos öffnen, ausfüllen und unterschreiben. Open Source, funktioniert offline, nichts wird hochgeladen.'
  },
  zh: {
    hreflang: 'zh-Hans',
    title: '免费在线填写和签署 PDF，无需注册 - Free PDF Signer',
    desc: '在浏览器中免费填写和签署 PDF 文件。开源、无需账户、无需上传：文档始终保留在您的设备上，离线也能使用。',
    og: '免费打开、填写和签署 PDF 文件。开源，可离线使用，不上传任何内容。'
  }
};
const CODES = Object.keys(META);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const urlOf = code => SITE + (code === 'en' ? '' : code + '/');

// The texts live in js/i18n.js, a browser module: take the STRINGS object out of its source.
function readStrings() {
  const src = fs.readFileSync(path.join(root, 'js', 'i18n.js'), 'utf8');
  const start = src.indexOf('const STRINGS = ');
  const end = src.indexOf('\n};', start);
  if (start < 0 || end < 0) throw new Error('STRINGS not found in js/i18n.js');
  return new Function('return ' + src.slice(start + 'const STRINGS = '.length, end + 2))();
}

function seoBlock(code) {
  const m = META[code];
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Free PDF Signer',
    url: urlOf(code),
    description: m.desc,
    inLanguage: m.hreflang,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Windows, macOS, Linux, Android, iOS',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    image: SITE + 'icons/icon-512.png',
    license: 'https://www.gnu.org/licenses/agpl-3.0.html',
    author: { '@type': 'Person', name: 'Mirco Solato', url: 'https://mircoso.com/' }
  };
  const lines = [
    '<!-- seo:start (written by tools/build-pages.js) -->',
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.desc)}">`,
    `<link rel="canonical" href="${urlOf(code)}">`
  ];
  for (const c of CODES) lines.push(`<link rel="alternate" hreflang="${META[c].hreflang}" href="${urlOf(c)}">`);
  lines.push(
    `<link rel="alternate" hreflang="x-default" href="${SITE}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.og)}">`,
    `<meta property="og:image" content="${SITE}icons/icon-512.png">`,
    `<meta property="og:url" content="${urlOf(code)}">`,
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
    '<!-- seo:end -->'
  );
  return lines.map(l => '  ' + l).join('\n');
}

function withSeo(html, code) {
  const a = html.indexOf('  <!-- seo:start');
  const endMark = '<!-- seo:end -->';
  const b = html.indexOf(endMark);
  if (a < 0 || b < 0) throw new Error('seo markers not found in index.html');
  return html.slice(0, a) + seoBlock(code) + html.slice(b + endMark.length);
}

function translate(html, strings, code) {
  const s = strings[code];
  return html.replace(/(data-i18n="(\w+)"[^>]*>)[^<]*(?=<)/g, (all, open, key) => {
    const text = s[key] || strings.en[key];
    return text ? open + esc(text) : all;
  });
}

const strings = readStrings();
for (const c of CODES) if (!strings[c]) throw new Error('no texts for ' + c);

const indexFile = path.join(root, 'index.html');
const base = withSeo(fs.readFileSync(indexFile, 'utf8'), 'en');
fs.writeFileSync(indexFile, base);

for (const code of CODES) {
  if (code === 'en') continue;
  let html = withSeo(base, code);
  html = html.replace('<html lang="en">', `<html lang="${code}" data-lang="${code}">`);
  // The copy sits one folder down: every relative address keeps pointing at the main folder.
  html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  <base href="../">');
  html = html.replace(/href="privacy\/"/g, `href="${code}/privacy/"`);
  html = translate(html, strings, code);
  const dir = path.join(root, code);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

// The privacy page: plain HTML, no scripts and no counter.
const NAMES = { en: 'English', it: 'Italiano', es: 'Español', fr: 'Français', de: 'Deutsch', zh: '中文' };
const privacyUrl = code => urlOf(code) + 'privacy/';

function rich(text) {
  return esc(text).replace(/\[([^\]]+)\]\((\w+)\)/g, (all, label, key) => {
    if (!privacy.LINKS[key]) throw new Error('unknown link: ' + key);
    return `<a href="${privacy.LINKS[key]}" target="_blank" rel="noopener">${label}</a>`;
  });
}

// Written by hand because old versions of Node only know the English month names.
const MONTHS = {
  en: 'January February March April May June July August September October November December',
  it: 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre',
  es: 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre',
  fr: 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre',
  de: 'Januar Februar März April Mai Juni Juli August September Oktober November Dezember'
};
function dateText(iso, code) {
  const [y, m, d] = iso.split('-').map(Number);
  if (code === 'zh') return `${y}年${m}月${d}日`;
  const month = MONTHS[code].split(' ')[m - 1];
  if (code === 'es') return `${d} de ${month} de ${y}`;
  if (code === 'de') return `${d}. ${month} ${y}`;
  return `${code === 'fr' && d === 1 ? '1er' : d} ${month} ${y}`;
}

function privacyPage(code) {
  const p = privacy.TEXTS[code];
  const up = code === 'en' ? '../' : '../../';
  const out = ['<!DOCTYPE html>',
    '<!-- Free PDF Signer - Copyright (C) 2026 Mirco Solato - AGPL-3.0-or-later. Written by tools/build-pages.js. -->',
    `<html lang="${code}">`, '<head>',
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    `  <title>${esc(p.title)}</title>`,
    `  <meta name="description" content="${esc(p.desc)}">`,
    `  <link rel="canonical" href="${privacyUrl(code)}">`];
  for (const c of CODES) out.push(`  <link rel="alternate" hreflang="${META[c].hreflang}" href="${privacyUrl(c)}">`);
  out.push(`  <link rel="alternate" hreflang="x-default" href="${privacyUrl('en')}">`,
    '  <meta name="theme-color" content="#1f4e8c">',
    `  <link rel="icon" href="${up}icon.svg" type="image/svg+xml">`,
    `  <link rel="stylesheet" href="${up}css/style.css">`,
    '</head>', '<body class="text-page">', '  <header>',
    `    <a class="brand" href="../"><img src="${up}icon.svg" alt="" width="26" height="26"><span>Free PDF Signer</span></a>`,
    '    <nav>');
  for (const c of CODES) {
    const href = up + (c === 'en' ? '' : c + '/') + 'privacy/';
    out.push(c === code ? `      <span aria-current="page">${NAMES[c]}</span>` : `      <a href="${href}" hreflang="${META[c].hreflang}" lang="${c}">${NAMES[c]}</a>`);
  }
  out.push('    </nav>', '  </header>', '  <main>', `    <h1>${esc(p.h1)}</h1>`, `    <p class="lead">${rich(p.lead)}</p>`);
  for (const [title, parts] of p.sections) {
    out.push(`    <h2>${esc(title)}</h2>`);
    for (const part of parts) {
      if (Array.isArray(part)) out.push('    <ul>', ...part.map(x => `      <li>${rich(x)}</li>`), '    </ul>');
      else out.push(`    <p>${rich(part)}</p>`);
    }
  }
  out.push(`    <p class="small">${esc(p.updated.replace('{date}', dateText(privacy.UPDATED, code)))}</p>`,
    `    <p><a href="../">${esc(p.back)}</a></p>`, '  </main>', '</body>', '</html>', '');
  return out.join('\n');
}

for (const code of CODES) {
  const dir = path.join(root, code === 'en' ? '' : code, 'privacy');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, 'index.html'), privacyPage(code));
}

const map = ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
for (const address of [urlOf, privacyUrl]) {
  for (const code of CODES) {
    map.push('  <url>', `    <loc>${address(code)}</loc>`);
    for (const c of CODES) map.push(`    <xhtml:link rel="alternate" hreflang="${META[c].hreflang}" href="${address(c)}"/>`);
    map.push('  </url>');
  }
}
map.push('</urlset>', '');
fs.writeFileSync(path.join(root, 'sitemap.xml'), map.join('\n'));

console.log('Written: index.html, sitemap.xml, ' + CODES.filter(c => c !== 'en').map(c => c + '/index.html').join(', ') + ' and the privacy pages');
