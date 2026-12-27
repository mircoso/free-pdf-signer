// Free PDF Signer - Copyright (C) 2026 Mirco Solato - AGPL-3.0-or-later

const STRINGS = {
  en: {
    open: 'Open PDF', select: 'Select', text: 'Text', date: 'Date', sign: 'Signature',
    checkTitle: 'Check mark', size: 'Size', color: 'Color', delete: 'Delete', save: 'Save PDF',
    emptyTitle: 'Fill and sign your PDF',
    emptyText: 'Drop a PDF here or choose a file. Everything happens on your device: nothing is uploaded.',
    choose: 'Choose a PDF', privacy: 'Your files never leave this device.', donate: '♥ Donate',
    sigTitle: 'Signatures', sigSaved: 'Your signatures', sigNone: 'No saved signatures yet. Create one below.',
    sigNew: 'New signature', sigDraw: 'Draw', sigType: 'Type', sigImage: 'Image',
    black: 'Black', blue: 'Blue', clear: 'Clear', style: 'Style', typePlaceholder: 'Your name',
    removeBg: 'Remove white background', sigNamePlaceholder: 'Name (optional)', sigSave: 'Save signature',
    sigNote: 'Signatures are stored only in this browser. They are visual signatures, not certified digital signatures.',
    hintText: 'Click on the page where you want to add text.',
    hintCheck: 'Click on the page where you want the check mark.',
    hintDate: 'Click on the page where you want the date.',
    hintPlace: 'Click on the page where you want to place the signature.',
    errOpen: 'This PDF could not be opened (damaged or password protected).',
    errSave: 'This PDF could not be saved (it may be encrypted).',
    errNotPdf: 'Please choose a PDF file.',
    errSigEmpty: 'The signature is empty.',
    errStorage: 'The signature could not be stored in this browser.',
    saved: 'PDF saved.', sigStored: 'Signature saved.', signature: 'Signature',
    confirmDelSig: 'Delete this signature?', unsaved: 'You have unsaved changes. Open another file anyway?',
    signedSuffix: '-signed',
    updCheck: 'Check for updates', updNone: 'You have the latest version ({v}).',
    updOffline: 'Could not check for updates. Are you offline?',
    updApplying: 'Updating to version {v}…',
    updReady: 'Version {v} is ready: save your work and reload the page.',
    updManual: 'A new version is available: close and reopen the app to get it.',
    updGithub: 'Version {v} is available on github.com/mircoso/free-pdf-signer.'
  },
  it: {
    open: 'Apri PDF', select: 'Seleziona', text: 'Testo', date: 'Data', sign: 'Firma',
    checkTitle: 'Segno di spunta', size: 'Dim.', color: 'Colore', delete: 'Elimina', save: 'Salva PDF',
    emptyTitle: 'Compila e firma il tuo PDF',
    emptyText: 'Trascina qui un PDF o scegli un file. Tutto avviene sul tuo dispositivo: nulla viene caricato online.',
    choose: 'Scegli un PDF', privacy: 'I tuoi file non lasciano mai questo dispositivo.', donate: '♥ Dona',
    sigTitle: 'Firme', sigSaved: 'Le tue firme', sigNone: 'Nessuna firma salvata. Creane una qui sotto.',
    sigNew: 'Nuova firma', sigDraw: 'Disegna', sigType: 'Scrivi', sigImage: 'Immagine',
    black: 'Nero', blue: 'Blu', clear: 'Cancella', style: 'Stile', typePlaceholder: 'Il tuo nome',
    removeBg: 'Rimuovi sfondo bianco', sigNamePlaceholder: 'Nome (facoltativo)', sigSave: 'Salva firma',
    sigNote: 'Le firme sono salvate solo in questo browser. Sono firme grafiche, non firme digitali certificate.',
    hintText: 'Clicca sulla pagina nel punto in cui aggiungere il testo.',
    hintCheck: 'Clicca sulla pagina nel punto in cui mettere la spunta.',
    hintDate: 'Clicca sulla pagina nel punto in cui inserire la data.',
    hintPlace: 'Clicca sulla pagina nel punto in cui posizionare la firma.',
    errOpen: 'Impossibile aprire questo PDF (danneggiato o protetto da password).',
    errSave: 'Impossibile salvare questo PDF (potrebbe essere cifrato).',
    errNotPdf: 'Scegli un file PDF.',
    errSigEmpty: 'La firma è vuota.',
    errStorage: 'Impossibile salvare la firma in questo browser.',
    saved: 'PDF salvato.', sigStored: 'Firma salvata.', signature: 'Firma',
    confirmDelSig: 'Eliminare questa firma?', unsaved: 'Ci sono modifiche non salvate. Aprire comunque un altro file?',
    signedSuffix: '-firmato',
    updCheck: 'Controlla aggiornamenti', updNone: 'Hai già l\'ultima versione ({v}).',
    updOffline: 'Impossibile controllare gli aggiornamenti. Sei offline?',
    updApplying: 'Aggiornamento alla versione {v}…',
    updReady: 'La versione {v} è pronta: salva il lavoro e ricarica la pagina.',
    updManual: 'È disponibile una nuova versione: chiudi e riapri l\'app per ottenerla.',
    updGithub: 'La versione {v} è disponibile su github.com/mircoso/free-pdf-signer.'
  }
};

const LANG_KEY = 'fps.lang';
let lang = 'en';
try { lang = localStorage.getItem(LANG_KEY) || ''; } catch (e) { lang = ''; }
if (!STRINGS[lang]) lang = (navigator.language || 'en').toLowerCase().startsWith('it') ? 'it' : 'en';

export function t(key) {
  return STRINGS[lang][key] || STRINGS.en[key] || key;
}

export function getLang() { return lang; }

export function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  const btn = document.getElementById('btnLang');
  if (btn) btn.textContent = lang === 'it' ? 'EN' : 'IT';
}

export function toggleLang() {
  lang = lang === 'it' ? 'en' : 'it';
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
  applyI18n();
}
