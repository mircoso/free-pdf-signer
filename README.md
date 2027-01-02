# Free PDF Signer

**Free PDF reader and signer: read, fill and sign PDF files for free.** Open source, no account, no upload: your documents never leave your device.

> 🇮🇹 **Leggi, compila e firma i PDF gratis.** Open source, senza account e senza caricare nulla online: i documenti restano sul tuo dispositivo. [Istruzioni in italiano](#italiano) più sotto.

**Use it now: <https://free-pdf-signer.mircoso.com/>**

<p align="center">
  <img src="docs/demo.gif" alt="Demo: filling in a PDF form, adding the date and signing with Free PDF Signer" width="820">
</p>
<p align="center">
  <img src="docs/screenshot-start.jpg" alt="Start page of Free PDF Signer" width="470">
  &nbsp;
  <img src="docs/screenshot-phone.jpg" alt="Free PDF Signer on a phone" width="200">
</p>

## Features

- **Read** any PDF, with fast page rendering and zoom from 10% to 400%: buttons, two-finger pinch on phones and tablets, `Ctrl` + mouse wheel on computers.
- **Fill forms**: PDF form fields (text boxes, check boxes, radio buttons, lists) can be filled in directly and are saved into the form.
- **Add text**: click anywhere on the page to add text, check marks (✓) or today's date. Choose size and color, move things around.
- **Sign**: draw your signature with mouse, finger or pen, type it, or import a picture of it (the white background is removed automatically).
- **Copy and duplicate**: select a text or a signature and duplicate it, or copy it to another page with `Ctrl+C` / `Ctrl+V` (handy to initial every page).
- **Print** the document with everything you added, straight from the app (button or `Ctrl+P`).
- **Multiple signatures**: save as many signatures as you need (yours, your initials, the company stamp…) and pick the right one each time.
- **Save** a new PDF with text and signatures embedded. The original file is never modified.
- **Private by design**: everything runs in your browser and your documents never leave your device. No cookies, no ads, no account.
- **Works offline** and can be installed as an app (PWA).
- **Automatic updates**: the app checks for a new version once a week and updates itself; *Check for updates* at the bottom of the window forces the check.
- Interface in English, Italian, Spanish, French, German and Chinese.

> **Note** – signatures are *visual* signatures (an image placed on the page, like signing on paper and scanning).
> They are not certified/qualified digital signatures (PAdES, CAdES, smart card or SPID).

## Privacy

Your PDF files, their content, the text you type and your signatures stay on your device: they are never sent anywhere.

The official site counts anonymous usage with [GoatCounter](https://www.goatcounter.com), an open source, privacy-friendly counter: how many times the app is opened (web page or installed app), installed, how many times a PDF is saved or printed, and how many times the donation link is clicked. It uses no cookies and does not identify you; nothing about your documents is included. Copies of the app hosted elsewhere, or run on your own computer, do not contact the counter at all. The code is in [`js/stats.js`](js/stats.js).

All the details are on the [privacy page](https://free-pdf-signer.mircoso.com/privacy/).

## Supported systems

Free PDF Signer is a web app, so it runs wherever a modern browser runs:

| System | How |
| --- | --- |
| Windows, macOS, Linux, ChromeOS | Chrome, Edge, Firefox, Safari, Opera, Brave… |
| Android | Chrome, Firefox, Samsung Internet |
| iPhone / iPad | Safari and any other browser |

To **install it as an app**, open the site and press **Install app** in the toolbar (Windows, macOS, Linux, Android), or on iPhone/iPad use *Share → Add to Home Screen* in Safari. You get an icon on the desktop or home screen, and after the first visit the app also works without a connection.

Once installed on a computer (Chrome or Edge), Free PDF Signer appears in the *Open with* menu of PDF files and can be chosen as the default PDF app. On Android you can send it a PDF from any app with *Share*.

## How to use

1. Open the app and choose a PDF (or drop it into the window).
2. **Text** → click on the page and type. **✓** and **Date** work the same way.
3. **Signature** → create a signature (draw, type or image) or pick a saved one, then click where it goes. Drag to move it, use the round handle to resize it.
4. **Save PDF** → a signed copy is downloaded.

Shortcuts: `Ctrl+O` open, `Ctrl+S` save, `Ctrl+D` duplicate, `Ctrl+C` / `Ctrl+V` copy and paste, `Del` delete the selected element, `Esc` cancel.

## Run it on your computer

No build step and no dependencies to install. Download or clone the repository and serve the folder with any static web server:

```sh
git clone https://github.com/mircoso/free-pdf-signer.git
cd free-pdf-signer
node serve.js          # then open http://localhost:5180/
```

Any other static server works as well (`python -m http.server`, `npx serve`, nginx, Apache…).
Opening `index.html` directly with a double click does not work, because browsers block JavaScript modules on `file://`.

The folders `it/`, `es/`, `fr/`, `de/` and `zh/` hold a copy of the page in each language, so that search engines can read it. They are written by a script: after changing `index.html` or the texts in `js/i18n.js` or `tools/privacy-texts.js` (the privacy page), run `node tools/build-pages.js` and commit the result.

## Support the project ♥

Free PDF Signer is free and always will be, with no advertising. After saving a PDF the app may show a small donation invite, once a day at most, that can be switched off for good. If it saved you time, you can offer me a coffee:

**[Donate with PayPal → paypal.me/MircoSolato](https://paypal.me/MircoSolato)**

<a href="https://paypal.me/MircoSolato"><img src="docs/paypal-qr.jpeg" alt="PayPal donation QR code" width="220"></a>

## Contributing

Bug reports, ideas and pull requests are welcome: open an [issue](https://github.com/mircoso/free-pdf-signer/issues).
To publish a new release, change the version number in `version.json` and in `js/update.js`: installed copies pick it up at their next check.
The code is plain HTML, CSS and JavaScript (`index.html`, `css/`, `js/`), with no framework and no build tools.

## License

Copyright © 2026 [Mirco Solato](https://mircoso.com/).

Free PDF Signer is free software released under the **[GNU Affero General Public License v3.0](LICENSE)** or later.
In short: you can use, study, share and modify it freely, but if you distribute it or offer a modified version as an online service, you must publish your source code under the same license and keep the copyright notices. It cannot be turned into a closed-source product.

Bundled libraries (PDF.js, pdf-lib) keep their own licenses: see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

---

## Italiano

**Free PDF Signer** è un programma gratuito e open source per leggere, compilare e firmare i PDF, alternativa semplice alla funzione "Compila e firma" di Acrobat Reader.

**Usalo subito: <https://free-pdf-signer.mircoso.com/>**

- **Leggi** qualsiasi PDF, con zoom.
- **Compila i moduli**: i campi modulo del PDF (caselle di testo, spunte, pulsanti di opzione, elenchi) si compilano direttamente e vengono salvati nel modulo.
- **Aggiungi testo**: clicca sulla pagina per aggiungere testo, spunte (✓) o la data di oggi; scegli dimensione e colore e sposta gli elementi.
- **Firma**: disegna la firma con mouse, dito o penna, scrivila oppure importa una foto (lo sfondo bianco viene rimosso).
- **Copia e duplica**: seleziona un testo o una firma e duplicalo, oppure copialo su un'altra pagina con `Ctrl+C` / `Ctrl+V` (comodo per siglare ogni pagina).
- **Stampa** il documento con tutto ciò che hai aggiunto, direttamente dall'app (pulsante o `Ctrl+P`).
- **Più firme**: salva tutte le firme che ti servono (la tua, la sigla, il timbro aziendale…) e scegli quella giusta ogni volta.
- **Salva** un nuovo PDF con testo e firme incorporati; il file originale non viene modificato.
- **Privacy**: tutto avviene nel browser, nessun file viene caricato online. Il sito ufficiale conta in forma anonima aperture, installazioni, salvataggi, stampe e clic sul collegamento per donare con [GoatCounter](https://www.goatcounter.com): niente cookie, nulla sui documenti. Tutti i dettagli nella [pagina privacy](https://free-pdf-signer.mircoso.com/it/privacy/).
- **Aggiornamento automatico**: l'app cerca una nuova versione una volta a settimana e si aggiorna da sola; *Controlla aggiornamenti* in fondo alla finestra forza il controllo.
- Interfaccia in italiano, inglese, spagnolo, francese, tedesco e cinese.
- Con **Installa app** ottieni l'icona sul desktop o sulla schermata Home del telefono; su computer l'app installata compare in *Apri con* per i file PDF e può diventare l'app predefinita.
- Funziona **offline**, si può installare come app e gira su Windows, macOS, Linux, Android, iPhone e iPad.

> Le firme sono firme *grafiche* (un'immagine sulla pagina), non firme digitali certificate o qualificate (PAdES, CAdES, smart card, SPID).

### Sostieni il progetto ♥

Il programma è gratuito e lo resterà. Se ti è stato utile puoi offrirmi un caffè:
**[Dona con PayPal → paypal.me/MircoSolato](https://paypal.me/MircoSolato)** oppure inquadra il QR code qui sopra.

### Licenza

Software libero con licenza **GNU AGPL v3.0** o successiva: puoi usarlo, studiarlo, condividerlo e modificarlo, ma chi lo ridistribuisce o ne offre una versione modificata come servizio online deve pubblicare i sorgenti con la stessa licenza e mantenere le note di copyright.
