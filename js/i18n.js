// Free PDF Signer - Copyright (C) 2026 Mirco Solato - AGPL-3.0-or-later

const STRINGS = {
  en: {
    open: 'Open PDF', select: 'Select', text: 'Text', date: 'Date', sign: 'Signature',
    checkTitle: 'Check mark', size: 'Size', color: 'Color', delete: 'Delete', save: 'Save PDF',
    language: 'Language', ok: 'OK',
    f1t: 'Fill in forms and add text',
    f1x: 'Type into PDF form fields or click anywhere on the page to add text, check marks and dates.',
    f2t: 'Sign with your own signature',
    f2x: 'Draw it, type it or import a photo. Save several signatures and pick the right one each time.',
    f3t: 'Your files stay with you',
    f3x: 'Everything runs on your device. Documents are never uploaded and no account is needed.',
    f4t: 'Free on every device',
    f4x: 'Open source and free of charge. Works on Windows, macOS, Linux, Android, iPhone and iPad, even offline.',
    howTitle: 'How it works',
    how1: 'Open your PDF.',
    how2: 'Fill it in and place your signature.',
    how3: 'Save the signed copy.',
    donateText: 'Was this useful? Free PDF Signer is free and has no ads: a coffee helps keep it going.', donateNever: 'Do not show again',
    install: 'Install app', installTitle: 'Install the app',
    installAndroid: '1. Open the browser menu (⋮).\n2. Choose "Add to Home screen" or "Install app".\n3. Confirm: PDF Signer appears among your apps.',
    installPc: 'Chrome or Edge: click the install icon in the address bar, or open the menu and choose "Install".\n\nSafari on Mac: choose File, then "Add to Dock".\n\nOther browsers may not be able to install web apps: there you can add the page to your bookmarks.',
    tipPhone: 'Keep PDF Signer on your home screen: it opens like an app, even offline.',
    tipPc: 'Keep PDF Signer on your computer: it opens like a program, even offline.', tipHow: 'How to do it',
    installIos: '1. Open this page in Safari and tap the Share button.\n2. Choose "Add to Home Screen".\n3. Tap "Add": the app appears among your apps.',
    assocTitle: 'Open PDF files with this app?',
    assocText: 'Free PDF Signer is now among the apps that can open PDF files.\n\nTo make it the default one: right-click a PDF file, choose "Open with" and then "Choose another app", select Free PDF Signer and confirm "Always".\n\nThe first time you open a PDF this way, the browser asks whether this app may open PDF files: choose "Allow" and tick "Remember my choice". Closing that question counts as a refusal.',
    emptyTitle: 'Fill and sign your PDF',
    emptyText: 'Drop a PDF here or choose a file. Everything happens on your device: nothing is uploaded.',
    choose: 'Choose a PDF', privacy: 'Your files never leave this device.', privacyPage: 'Privacy', donate: '♥ Donate',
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
    textSize: 'Text size', sizeDown: 'Smaller text', sizeUp: 'Larger text',
    print: 'Print',
    printPrep: 'Preparing the pages to print…',
    errPrint: 'This PDF could not be prepared for printing.',
    errNotPdf: 'Please choose a PDF file.',
    errSigEmpty: 'The signature is empty.',
    errStorage: 'The signature could not be stored in this browser.',
    errFields: 'PDF saved, but {n} form field(s) could not be written.',
    saved: 'PDF saved.', sigStored: 'Signature saved.', signature: 'Signature',
    confirmDelSig: 'Delete this signature?', unsaved: 'You have unsaved changes. Open another file anyway?',
    signedSuffix: '-signed', close: 'Close PDF', duplicate: 'Duplicate', duplicateTitle: 'Duplicate the selected element (Ctrl+D). Ctrl+C and Ctrl+V copy it, also to another page.', unsavedClose: 'You have unsaved changes. Close the PDF anyway?',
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
    language: 'Lingua', ok: 'OK',
    f1t: 'Compila moduli e aggiungi testo',
    f1x: 'Scrivi nei campi modulo del PDF o clicca in qualsiasi punto della pagina per aggiungere testo, spunte e date.',
    f2t: 'Firma con la tua firma',
    f2x: 'Disegnala, scrivila o importa una foto. Salva più firme e scegli quella giusta ogni volta.',
    f3t: 'I tuoi file restano tuoi',
    f3x: 'Tutto avviene sul tuo dispositivo. I documenti non vengono mai caricati online e non serve un account.',
    f4t: 'Gratis su ogni dispositivo',
    f4x: 'Open source e gratuito. Funziona su Windows, macOS, Linux, Android, iPhone e iPad, anche offline.',
    howTitle: 'Come funziona',
    how1: 'Apri il tuo PDF.',
    how2: 'Compilalo e posiziona la firma.',
    how3: 'Salva la copia firmata.',
    donateText: 'Ti è stato utile? Free PDF Signer è gratuito e senza pubblicità: un caffè aiuta a mantenerlo.', donateNever: 'Non mostrare più',
    install: 'Installa app', installTitle: 'Installa l\'app',
    installAndroid: '1. Apri il menu del browser (⋮).\n2. Scegli "Aggiungi a schermata Home" o "Installa app".\n3. Conferma: PDF Signer compare tra le tue app.',
    installPc: 'Chrome o Edge: premi l\'icona di installazione nella barra degli indirizzi, oppure apri il menu e scegli "Installa".\n\nSafari su Mac: scegli File e poi "Aggiungi al Dock".\n\nAltri browser potrebbero non installare le app web: lì puoi aggiungere la pagina ai preferiti.',
    tipPhone: 'Tieni PDF Signer nella schermata Home: si apre come un\'app, anche offline.',
    tipPc: 'Tieni PDF Signer sul computer: si apre come un programma, anche offline.', tipHow: 'Come si fa',
    installIos: '1. Apri questa pagina in Safari e tocca il pulsante Condividi.\n2. Scegli "Aggiungi alla schermata Home".\n3. Tocca "Aggiungi": l\'app compare tra le tue app.',
    assocTitle: 'Aprire i file PDF con questa app?',
    assocText: 'Free PDF Signer ora è tra le app che possono aprire i file PDF.\n\nPer renderla predefinita: clic destro su un file PDF, scegli "Apri con" e poi "Scegli un\'altra app", seleziona Free PDF Signer e conferma "Sempre".\n\nLa prima volta che apri un PDF in questo modo, il browser chiede se questa app può aprire i file PDF: scegli "Consenti" e spunta "Ricorda la mia scelta". Chiudere quella domanda equivale a rifiutare.',
    emptyTitle: 'Compila e firma il tuo PDF',
    emptyText: 'Trascina qui un PDF o scegli un file. Tutto avviene sul tuo dispositivo: nulla viene caricato online.',
    choose: 'Scegli un PDF', privacy: 'I tuoi file non lasciano mai questo dispositivo.', privacyPage: 'Privacy', donate: '♥ Dona',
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
    textSize: 'Dimensione del testo', sizeDown: 'Testo più piccolo', sizeUp: 'Testo più grande',
    print: 'Stampa',
    printPrep: 'Preparo le pagine per la stampa…',
    errPrint: 'Impossibile preparare questo PDF per la stampa.',
    errNotPdf: 'Scegli un file PDF.',
    errSigEmpty: 'La firma è vuota.',
    errStorage: 'Impossibile salvare la firma in questo browser.',
    errFields: 'PDF salvato, ma {n} campi del modulo non sono stati scritti.',
    saved: 'PDF salvato.', sigStored: 'Firma salvata.', signature: 'Firma',
    confirmDelSig: 'Eliminare questa firma?', unsaved: 'Ci sono modifiche non salvate. Aprire comunque un altro file?',
    signedSuffix: '-firmato', close: 'Chiudi PDF', duplicate: 'Duplica', duplicateTitle: 'Duplica l\'elemento selezionato (Ctrl+D). Ctrl+C e Ctrl+V lo copiano, anche su un\'altra pagina.', unsavedClose: 'Ci sono modifiche non salvate. Chiudere comunque il PDF?',
    updCheck: 'Controlla aggiornamenti', updNone: 'Hai già l\'ultima versione ({v}).',
    updOffline: 'Impossibile controllare gli aggiornamenti. Sei offline?',
    updApplying: 'Aggiornamento alla versione {v}…',
    updReady: 'La versione {v} è pronta: salva il lavoro e ricarica la pagina.',
    updManual: 'È disponibile una nuova versione: chiudi e riapri l\'app per ottenerla.',
    updGithub: 'La versione {v} è disponibile su github.com/mircoso/free-pdf-signer.'
  },
  es: {
    open: 'Abrir PDF', select: 'Seleccionar', text: 'Texto', date: 'Fecha', sign: 'Firma',
    checkTitle: 'Marca de verificación', size: 'Tamaño', color: 'Color', delete: 'Eliminar', save: 'Guardar PDF',
    language: 'Idioma', ok: 'OK',
    f1t: 'Rellena formularios y añade texto',
    f1x: 'Escribe en los campos del formulario PDF o haz clic en cualquier punto de la página para añadir texto, marcas y fechas.',
    f2t: 'Firma con tu propia firma',
    f2x: 'Dibújala, escríbela o importa una foto. Guarda varias firmas y elige la adecuada cada vez.',
    f3t: 'Tus archivos siguen siendo tuyos',
    f3x: 'Todo ocurre en tu dispositivo. Los documentos nunca se suben y no hace falta una cuenta.',
    f4t: 'Gratis en todos los dispositivos',
    f4x: 'Código abierto y gratuito. Funciona en Windows, macOS, Linux, Android, iPhone y iPad, incluso sin conexión.',
    howTitle: 'Cómo funciona',
    how1: 'Abre tu PDF.',
    how2: 'Rellénalo y coloca tu firma.',
    how3: 'Guarda la copia firmada.',
    donateText: '¿Te ha sido útil? Free PDF Signer es gratuito y sin publicidad: un café ayuda a mantenerlo.', donateNever: 'No volver a mostrar',
    install: 'Instalar app', installTitle: 'Instalar la app',
    installAndroid: '1. Abre el menú del navegador (⋮).\n2. Elige "Añadir a pantalla de inicio" o "Instalar aplicación".\n3. Confirma: PDF Signer aparece entre tus aplicaciones.',
    installPc: 'Chrome o Edge: pulsa el icono de instalación en la barra de direcciones, o abre el menú y elige "Instalar".\n\nSafari en Mac: elige Archivo y luego "Añadir al Dock".\n\nEs posible que otros navegadores no instalen aplicaciones web: en ese caso puedes añadir la página a tus favoritos.',
    tipPhone: 'Ten PDF Signer en la pantalla de inicio: se abre como una app, incluso sin conexión.',
    tipPc: 'Ten PDF Signer en tu ordenador: se abre como un programa, incluso sin conexión.', tipHow: 'Cómo se hace',
    installIos: '1. Abre esta página en Safari y toca el botón Compartir.\n2. Elige "Añadir a pantalla de inicio".\n3. Toca "Añadir": la app aparece entre tus aplicaciones.',
    assocTitle: '¿Abrir los archivos PDF con esta app?',
    assocText: 'Free PDF Signer ya está entre las aplicaciones que pueden abrir archivos PDF.\n\nPara que sea la predeterminada: clic derecho en un archivo PDF, elige "Abrir con" y luego "Elegir otra aplicación", selecciona Free PDF Signer y confirma "Siempre".\n\nLa primera vez que abras un PDF así, el navegador preguntará si esta app puede abrir archivos PDF: elige "Permitir" y marca "Recordar mi elección". Cerrar esa pregunta equivale a rechazar.',
    emptyTitle: 'Rellena y firma tu PDF',
    emptyText: 'Arrastra aquí un PDF o elige un archivo. Todo ocurre en tu dispositivo: no se sube nada.',
    choose: 'Elegir un PDF', privacy: 'Tus archivos nunca salen de este dispositivo.', privacyPage: 'Privacidad', donate: '♥ Donar',
    sigTitle: 'Firmas', sigSaved: 'Tus firmas', sigNone: 'Aún no hay firmas guardadas. Crea una abajo.',
    sigNew: 'Nueva firma', sigDraw: 'Dibujar', sigType: 'Escribir', sigImage: 'Imagen',
    black: 'Negro', blue: 'Azul', clear: 'Borrar', style: 'Estilo', typePlaceholder: 'Tu nombre',
    removeBg: 'Quitar fondo blanco', sigNamePlaceholder: 'Nombre (opcional)', sigSave: 'Guardar firma',
    sigNote: 'Las firmas se guardan solo en este navegador. Son firmas visuales, no firmas digitales certificadas.',
    hintText: 'Haz clic en la página donde quieras añadir texto.',
    hintCheck: 'Haz clic en la página donde quieras la marca.',
    hintDate: 'Haz clic en la página donde quieras la fecha.',
    hintPlace: 'Haz clic en la página donde quieras colocar la firma.',
    errOpen: 'No se pudo abrir este PDF (dañado o protegido con contraseña).',
    errSave: 'No se pudo guardar este PDF (puede estar cifrado).',
    textSize: 'Tamaño del texto', sizeDown: 'Texto más pequeño', sizeUp: 'Texto más grande',
    print: 'Imprimir',
    printPrep: 'Preparando las páginas para imprimir…',
    errPrint: 'No se pudo preparar este PDF para imprimir.',
    errNotPdf: 'Elige un archivo PDF.',
    errSigEmpty: 'La firma está vacía.',
    errStorage: 'No se pudo guardar la firma en este navegador.',
    errFields: 'PDF guardado, pero {n} campos del formulario no se pudieron escribir.',
    saved: 'PDF guardado.', sigStored: 'Firma guardada.', signature: 'Firma',
    confirmDelSig: '¿Eliminar esta firma?', unsaved: 'Hay cambios sin guardar. ¿Abrir otro archivo de todos modos?',
    signedSuffix: '-firmado', close: 'Cerrar PDF', duplicate: 'Duplicar', duplicateTitle: 'Duplica el elemento seleccionado (Ctrl+D). Ctrl+C y Ctrl+V lo copian, también a otra página.', unsavedClose: 'Hay cambios sin guardar. ¿Cerrar el PDF de todos modos?',
    updCheck: 'Buscar actualizaciones', updNone: 'Ya tienes la última versión ({v}).',
    updOffline: 'No se pudieron buscar actualizaciones. ¿Estás sin conexión?',
    updApplying: 'Actualizando a la versión {v}…',
    updReady: 'La versión {v} está lista: guarda tu trabajo y recarga la página.',
    updManual: 'Hay una nueva versión disponible: cierra y vuelve a abrir la aplicación.',
    updGithub: 'La versión {v} está disponible en github.com/mircoso/free-pdf-signer.'
  },
  fr: {
    open: 'Ouvrir un PDF', select: 'Sélectionner', text: 'Texte', date: 'Date', sign: 'Signature',
    checkTitle: 'Coche', size: 'Taille', color: 'Couleur', delete: 'Supprimer', save: 'Enregistrer le PDF',
    language: 'Langue', ok: 'OK',
    f1t: 'Remplissez les formulaires et ajoutez du texte',
    f1x: 'Écrivez dans les champs du formulaire PDF ou cliquez sur la page pour ajouter du texte, des coches et des dates.',
    f2t: 'Signez avec votre signature',
    f2x: 'Dessinez-la, tapez-la ou importez une photo. Enregistrez plusieurs signatures et choisissez la bonne à chaque fois.',
    f3t: 'Vos fichiers restent chez vous',
    f3x: 'Tout se passe sur votre appareil. Les documents ne sont jamais envoyés en ligne et aucun compte ne vous est demandé.',
    f4t: 'Gratuit sur tous les appareils',
    f4x: 'Open source et gratuit. Fonctionne sur Windows, macOS, Linux, Android, iPhone et iPad, même hors ligne.',
    howTitle: 'Comment ça marche',
    how1: 'Ouvrez votre PDF.',
    how2: 'Remplissez-le et placez votre signature.',
    how3: 'Enregistrez la copie signée.',
    donateText: 'Cela vous a été utile ? Free PDF Signer est gratuit et sans publicité : un café aide à le faire vivre.', donateNever: 'Ne plus afficher',
    install: 'Installer l\'app', installTitle: 'Installer l\'app',
    installAndroid: '1. Ouvrez le menu du navigateur (⋮).\n2. Choisissez "Ajouter à l\'écran d\'accueil" ou "Installer l\'application".\n3. Confirmez : PDF Signer apparaît parmi vos applications.',
    installPc: 'Chrome ou Edge : cliquez sur l\'icône d\'installation dans la barre d\'adresse, ou ouvrez le menu et choisissez "Installer".\n\nSafari sur Mac : choisissez Fichier, puis "Ajouter au Dock".\n\nD\'autres navigateurs peuvent ne pas installer les applications web : vous pouvez alors ajouter la page à vos favoris.',
    tipPhone: 'Gardez PDF Signer sur l\'écran d\'accueil : il s\'ouvre comme une app, même hors ligne.',
    tipPc: 'Gardez PDF Signer sur votre ordinateur : il s\'ouvre comme un programme, même hors ligne.', tipHow: 'Comment faire',
    installIos: '1. Ouvrez cette page dans Safari et touchez le bouton Partager.\n2. Choisissez "Sur l\'écran d\'accueil".\n3. Touchez "Ajouter" : l\'app apparaît parmi vos applications.',
    assocTitle: 'Ouvrir les fichiers PDF avec cette app ?',
    assocText: 'Free PDF Signer fait maintenant partie des applications qui peuvent ouvrir les fichiers PDF.\n\nPour en faire l\'application par défaut : clic droit sur un fichier PDF, choisissez "Ouvrir avec" puis "Choisir une autre application", sélectionnez Free PDF Signer et confirmez "Toujours".\n\nLa première fois que vous ouvrez un PDF de cette façon, le navigateur demande si cette app peut ouvrir les fichiers PDF : choisissez "Autoriser" et cochez "Mémoriser mon choix". Fermer cette question revient à refuser.',
    emptyTitle: 'Remplissez et signez votre PDF',
    emptyText: 'Déposez un PDF ici ou choisissez un fichier. Tout se passe sur votre appareil : rien n\'est envoyé en ligne.',
    choose: 'Choisir un PDF', privacy: 'Vos fichiers ne quittent jamais cet appareil.', privacyPage: 'Confidentialité', donate: '♥ Faire un don',
    sigTitle: 'Signatures', sigSaved: 'Vos signatures', sigNone: 'Aucune signature enregistrée. Créez-en une ci-dessous.',
    sigNew: 'Nouvelle signature', sigDraw: 'Dessiner', sigType: 'Écrire', sigImage: 'Image',
    black: 'Noir', blue: 'Bleu', clear: 'Effacer', style: 'Style', typePlaceholder: 'Votre nom',
    removeBg: 'Supprimer le fond blanc', sigNamePlaceholder: 'Nom (facultatif)', sigSave: 'Enregistrer la signature',
    sigNote: 'Les signatures sont enregistrées uniquement dans ce navigateur. Ce sont des signatures visuelles, pas des signatures numériques certifiées.',
    hintText: 'Cliquez sur la page à l\'endroit où ajouter du texte.',
    hintCheck: 'Cliquez sur la page à l\'endroit où placer la coche.',
    hintDate: 'Cliquez sur la page à l\'endroit où insérer la date.',
    hintPlace: 'Cliquez sur la page à l\'endroit où placer la signature.',
    errOpen: 'Impossible d\'ouvrir ce PDF (endommagé ou protégé par mot de passe).',
    errSave: 'Impossible d\'enregistrer ce PDF (il est peut-être chiffré).',
    textSize: 'Taille du texte', sizeDown: 'Texte plus petit', sizeUp: 'Texte plus grand',
    print: 'Imprimer',
    printPrep: 'Préparation des pages à imprimer…',
    errPrint: 'Impossible de préparer ce PDF pour l\'impression.',
    errNotPdf: 'Veuillez choisir un fichier PDF.',
    errSigEmpty: 'La signature est vide.',
    errStorage: 'Impossible d\'enregistrer la signature dans ce navigateur.',
    errFields: 'PDF enregistré, mais {n} champs du formulaire n\'ont pas pu être écrits.',
    saved: 'PDF enregistré.', sigStored: 'Signature enregistrée.', signature: 'Signature',
    confirmDelSig: 'Supprimer cette signature ?', unsaved: 'Des modifications ne sont pas enregistrées. Ouvrir quand même un autre fichier ?',
    signedSuffix: '-signe', close: 'Fermer le PDF', duplicate: 'Dupliquer', duplicateTitle: 'Duplique l\'élément sélectionné (Ctrl+D). Ctrl+C et Ctrl+V le copient, aussi sur une autre page.', unsavedClose: 'Des modifications ne sont pas enregistrées. Fermer quand même le PDF ?',
    updCheck: 'Rechercher des mises à jour', updNone: 'Vous avez la dernière version ({v}).',
    updOffline: 'Impossible de rechercher des mises à jour. Êtes-vous hors ligne ?',
    updApplying: 'Mise à jour vers la version {v}…',
    updReady: 'La version {v} est prête : enregistrez votre travail et rechargez la page.',
    updManual: 'Une nouvelle version est disponible : fermez et rouvrez l\'application.',
    updGithub: 'La version {v} est disponible sur github.com/mircoso/free-pdf-signer.'
  },
  de: {
    open: 'PDF öffnen', select: 'Auswählen', text: 'Text', date: 'Datum', sign: 'Unterschrift',
    checkTitle: 'Häkchen', size: 'Größe', color: 'Farbe', delete: 'Löschen', save: 'PDF speichern',
    language: 'Sprache', ok: 'OK',
    f1t: 'Formulare ausfüllen und Text hinzufügen',
    f1x: 'Schreiben Sie in die Formularfelder des PDFs oder klicken Sie auf die Seite, um Text, Häkchen und Datum einzufügen.',
    f2t: 'Mit der eigenen Unterschrift unterschreiben',
    f2x: 'Zeichnen, tippen oder als Foto importieren. Speichern Sie mehrere Unterschriften und wählen Sie jedes Mal die passende.',
    f3t: 'Ihre Dateien bleiben bei Ihnen',
    f3x: 'Alles geschieht auf Ihrem Gerät. Dokumente werden nie hochgeladen und es ist kein Konto nötig.',
    f4t: 'Kostenlos auf jedem Gerät',
    f4x: 'Open Source und kostenlos. Läuft unter Windows, macOS, Linux, Android, iPhone und iPad, auch offline.',
    howTitle: 'So funktioniert es',
    how1: 'PDF öffnen.',
    how2: 'Ausfüllen und Unterschrift platzieren.',
    how3: 'Unterschriebene Kopie speichern.',
    donateText: 'War das hilfreich? Free PDF Signer ist kostenlos und werbefrei: Ein Kaffee hilft, es am Leben zu halten.', donateNever: 'Nicht mehr anzeigen',
    install: 'App installieren', installTitle: 'App installieren',
    installAndroid: '1. Öffnen Sie das Browsermenü (⋮).\n2. Wählen Sie "Zum Startbildschirm hinzufügen" oder "App installieren".\n3. Bestätigen Sie: PDF Signer erscheint bei Ihren Apps.',
    installPc: 'Chrome oder Edge: Klicken Sie auf das Installationssymbol in der Adressleiste oder öffnen Sie das Menü und wählen Sie "Installieren".\n\nSafari auf dem Mac: Wählen Sie Ablage und dann "Zum Dock hinzufügen".\n\nAndere Browser können Web-Apps eventuell nicht installieren: Dort können Sie die Seite als Lesezeichen speichern.',
    tipPhone: 'PDF Signer auf dem Home-Bildschirm: öffnet sich wie eine App, auch offline.',
    tipPc: 'PDF Signer auf Ihrem Computer: öffnet sich wie ein Programm, auch offline.', tipHow: 'So geht es',
    installIos: '1. Öffnen Sie diese Seite in Safari und tippen Sie auf Teilen.\n2. Wählen Sie "Zum Home-Bildschirm".\n3. Tippen Sie auf "Hinzufügen": Die App erscheint bei Ihren Apps.',
    assocTitle: 'PDF-Dateien mit dieser App öffnen?',
    assocText: 'Free PDF Signer gehört jetzt zu den Apps, die PDF-Dateien öffnen können.\n\nUm sie als Standard festzulegen: Rechtsklick auf eine PDF-Datei, "Öffnen mit" und dann "Andere App auswählen" wählen, Free PDF Signer auswählen und "Immer" bestätigen.\n\nBeim ersten Öffnen einer PDF-Datei auf diese Weise fragt der Browser, ob diese App PDF-Dateien öffnen darf: "Zulassen" wählen und "Auswahl merken" ankreuzen. Das Schließen dieser Frage gilt als Ablehnung.',
    emptyTitle: 'PDF ausfüllen und unterschreiben',
    emptyText: 'Ziehen Sie ein PDF hierher oder wählen Sie eine Datei. Alles geschieht auf Ihrem Gerät: Es wird nichts hochgeladen.',
    choose: 'PDF auswählen', privacy: 'Ihre Dateien verlassen dieses Gerät nie.', privacyPage: 'Datenschutz', donate: '♥ Spenden',
    sigTitle: 'Unterschriften', sigSaved: 'Ihre Unterschriften', sigNone: 'Noch keine Unterschrift gespeichert. Erstellen Sie unten eine.',
    sigNew: 'Neue Unterschrift', sigDraw: 'Zeichnen', sigType: 'Tippen', sigImage: 'Bild',
    black: 'Schwarz', blue: 'Blau', clear: 'Leeren', style: 'Stil', typePlaceholder: 'Ihr Name',
    removeBg: 'Weißen Hintergrund entfernen', sigNamePlaceholder: 'Name (optional)', sigSave: 'Unterschrift speichern',
    sigNote: 'Unterschriften werden nur in diesem Browser gespeichert. Es sind sichtbare Unterschriften, keine zertifizierten digitalen Signaturen.',
    hintText: 'Klicken Sie auf die Stelle der Seite, an der Text eingefügt werden soll.',
    hintCheck: 'Klicken Sie auf die Stelle der Seite, an der das Häkchen stehen soll.',
    hintDate: 'Klicken Sie auf die Stelle der Seite, an der das Datum stehen soll.',
    hintPlace: 'Klicken Sie auf die Stelle der Seite, an der die Unterschrift stehen soll.',
    errOpen: 'Dieses PDF konnte nicht geöffnet werden (beschädigt oder passwortgeschützt).',
    errSave: 'Dieses PDF konnte nicht gespeichert werden (möglicherweise verschlüsselt).',
    textSize: 'Textgröße', sizeDown: 'Text kleiner', sizeUp: 'Text größer',
    print: 'Drucken',
    printPrep: 'Seiten werden für den Druck vorbereitet…',
    errPrint: 'Dieses PDF konnte nicht für den Druck vorbereitet werden.',
    errNotPdf: 'Bitte wählen Sie eine PDF-Datei.',
    errSigEmpty: 'Die Unterschrift ist leer.',
    errStorage: 'Die Unterschrift konnte in diesem Browser nicht gespeichert werden.',
    errFields: 'PDF gespeichert, aber {n} Formularfelder konnten nicht geschrieben werden.',
    saved: 'PDF gespeichert.', sigStored: 'Unterschrift gespeichert.', signature: 'Unterschrift',
    confirmDelSig: 'Diese Unterschrift löschen?', unsaved: 'Es gibt ungespeicherte Änderungen. Trotzdem eine andere Datei öffnen?',
    signedSuffix: '-unterschrieben', close: 'PDF schließen', duplicate: 'Duplizieren', duplicateTitle: 'Dupliziert das ausgewählte Element (Strg+D). Strg+C und Strg+V kopieren es, auch auf eine andere Seite.', unsavedClose: 'Es gibt ungespeicherte Änderungen. PDF trotzdem schließen?',
    updCheck: 'Nach Updates suchen', updNone: 'Sie haben die neueste Version ({v}).',
    updOffline: 'Die Suche nach Updates ist fehlgeschlagen. Sind Sie offline?',
    updApplying: 'Aktualisierung auf Version {v}…',
    updReady: 'Version {v} ist bereit: Speichern Sie Ihre Arbeit und laden Sie die Seite neu.',
    updManual: 'Eine neue Version ist verfügbar: Schließen und öffnen Sie die App erneut.',
    updGithub: 'Version {v} ist auf github.com/mircoso/free-pdf-signer verfügbar.'
  },
  zh: {
    open: '打开 PDF', select: '选择', text: '文本', date: '日期', sign: '签名',
    checkTitle: '勾号', size: '字号', color: '颜色', delete: '删除', save: '保存 PDF',
    language: '语言', ok: 'OK',
    f1t: '填写表单并添加文本',
    f1x: '直接在 PDF 表单字段中输入,或点击页面任意位置添加文本、勾号和日期。',
    f2t: '使用您自己的签名',
    f2x: '手写、输入或导入照片。可保存多个签名,每次选择合适的一个。',
    f3t: '文件始终在您手中',
    f3x: '一切都在您的设备上完成。文档不会被上传,也无需注册账号。',
    f4t: '所有设备免费使用',
    f4x: '开源且免费。支持 Windows、macOS、Linux、Android、iPhone 和 iPad,离线也能使用。',
    howTitle: '使用方法',
    how1: '打开您的 PDF。',
    how2: '填写并放置签名。',
    how3: '保存已签名的副本。',
    donateText: '对您有帮助吗?Free PDF Signer 免费且无广告:请作者喝杯咖啡,支持它继续发展。', donateNever: '不再显示',
    install: '安装应用', installTitle: '安装应用',
    installAndroid: '1. 打开浏览器菜单(⋮)。\n2. 选择“添加到主屏幕”或“安装应用”。\n3. 确认后,PDF Signer 会出现在您的应用中。',
    installPc: 'Chrome 或 Edge:点击地址栏中的安装图标,或打开菜单并选择“安装”。\n\nMac 上的 Safari:选择“文件”,然后选择“添加到程序坞”。\n\n其他浏览器可能无法安装网页应用:您可以将此页面加入书签。',
    tipPhone: '将 PDF Signer 放到主屏幕:像应用一样打开,离线也能使用。',
    tipPc: '将 PDF Signer 安装到电脑:像程序一样打开,离线也能使用。', tipHow: '查看方法',
    installIos: '1. 在 Safari 中打开此页面,然后点按“分享”按钮。\n2. 选择“添加到主屏幕”。\n3. 点按“添加”:应用会出现在您的应用中。',
    assocTitle: '用此应用打开 PDF 文件?',
    assocText: 'Free PDF Signer 现已出现在可打开 PDF 文件的应用列表中。\n\n要将其设为默认应用:右键点击 PDF 文件,选择“打开方式”→“选择其他应用”,选中 Free PDF Signer 并确认“始终”。\n\n第一次以这种方式打开 PDF 时，浏览器会询问是否允许此应用打开 PDF 文件：请选择“允许”并勾选“记住我的选择”。关闭该询问即视为拒绝。',
    emptyTitle: '填写并签署您的 PDF',
    emptyText: '将 PDF 拖到此处或选择文件。所有操作都在您的设备上完成,不会上传任何内容。',
    choose: '选择 PDF', privacy: '您的文件不会离开此设备。', privacyPage: '隐私', donate: '♥ 捐赠',
    sigTitle: '签名', sigSaved: '您的签名', sigNone: '尚未保存签名。请在下方创建。',
    sigNew: '新建签名', sigDraw: '手写', sigType: '输入', sigImage: '图片',
    black: '黑色', blue: '蓝色', clear: '清除', style: '样式', typePlaceholder: '您的姓名',
    removeBg: '去除白色背景', sigNamePlaceholder: '名称(可选)', sigSave: '保存签名',
    sigNote: '签名仅保存在此浏览器中。它们是图形签名,不是经过认证的数字签名。',
    hintText: '点击页面上要添加文本的位置。',
    hintCheck: '点击页面上要添加勾号的位置。',
    hintDate: '点击页面上要插入日期的位置。',
    hintPlace: '点击页面上要放置签名的位置。',
    errOpen: '无法打开此 PDF(文件已损坏或受密码保护)。',
    errSave: '无法保存此 PDF(可能已加密)。',
    textSize: '文字大小', sizeDown: '缩小文字', sizeUp: '放大文字',
    print: '打印',
    printPrep: '正在准备要打印的页面…',
    errPrint: '无法准备打印此 PDF。',
    errNotPdf: '请选择 PDF 文件。',
    errSigEmpty: '签名为空。',
    errStorage: '无法在此浏览器中保存签名。',
    errFields: 'PDF 已保存,但有 {n} 个表单字段未能写入。',
    saved: 'PDF 已保存。', sigStored: '签名已保存。', signature: '签名',
    confirmDelSig: '删除此签名?', unsaved: '有未保存的更改。仍要打开其他文件吗?',
    signedSuffix: '-已签名', close: '关闭 PDF', duplicate: '复制', duplicateTitle: '复制所选元素(Ctrl+D)。Ctrl+C 和 Ctrl+V 可将其复制到其他页面。', unsavedClose: '有未保存的更改。仍要关闭 PDF 吗?',
    updCheck: '检查更新', updNone: '您已使用最新版本({v})。',
    updOffline: '无法检查更新。您是否处于离线状态?',
    updApplying: '正在更新到版本 {v}…',
    updReady: '版本 {v} 已就绪:请保存您的工作并重新加载页面。',
    updManual: '有新版本可用:请关闭并重新打开应用。',
    updGithub: '版本 {v} 已在 github.com/mircoso/free-pdf-signer 发布。'
  }
};

function star(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * (i / 5 - 0.5), k = i % 2 ? r * 0.382 : r;
    pts.push((cx + k * Math.cos(a)).toFixed(2) + ',' + (cy + k * Math.sin(a)).toFixed(2));
  }
  return `<polygon points="${pts.join(' ')}" fill="#ffde00"/>`;
}
const svg = (box, body) => `<svg class="flag" viewBox="0 0 ${box}" aria-hidden="true">${body}</svg>`;
const bars = (a, b, c) => svg('3 2', `<rect width="1" height="2" fill="${a}"/><rect x="1" width="1" height="2" fill="${b}"/><rect x="2" width="1" height="2" fill="${c}"/>`);

// Flags are drawn as SVG because Windows has no flag emoji.
const LANGS = [
  { code: 'en', name: 'English', locale: undefined, flag: svg('60 40',
    '<rect width="60" height="40" fill="#012169"/><path d="M0,0 60,40M60,0 0,40" stroke="#fff" stroke-width="8"/>' +
    '<path d="M0,0 60,40M60,0 0,40" stroke="#c8102e" stroke-width="3"/><path d="M30,0v40M0,20h60" stroke="#fff" stroke-width="13"/>' +
    '<path d="M30,0v40M0,20h60" stroke="#c8102e" stroke-width="8"/>') },
  { code: 'it', name: 'Italiano', locale: 'it-IT', flag: bars('#009246', '#fff', '#ce2b37') },
  { code: 'es', name: 'Español', locale: 'es-ES', flag: svg('3 2',
    '<rect width="3" height="2" fill="#aa151b"/><rect y="0.5" width="3" height="1" fill="#f1bf00"/>') },
  { code: 'fr', name: 'Français', locale: 'fr-FR', flag: bars('#0055a4', '#fff', '#ef4135') },
  { code: 'de', name: 'Deutsch', locale: 'de-DE', flag: svg('3 2',
    '<rect width="3" height="2" fill="#000"/><rect y="0.667" width="3" height="1.333" fill="#dd0000"/><rect y="1.333" width="3" height="0.667" fill="#ffce00"/>') },
  { code: 'zh', name: '中文', locale: 'zh-CN', flag: svg('30 20',
    '<rect width="30" height="20" fill="#ee1c25"/>' + star(5, 5, 3) + star(10, 2, 1) + star(12, 4, 1) + star(12, 7, 1) + star(10, 9, 1)) }
];

const LANG_KEY = 'fps.lang';
let lang = '';
try { lang = localStorage.getItem(LANG_KEY) || ''; } catch (e) { lang = ''; }
// A page written in one language (it/, es/, ...) opens in that language, unless the user chose another.
if (!STRINGS[lang]) lang = document.documentElement.dataset.lang || '';
if (!STRINGS[lang]) {
  const wanted = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'])
    .map(l => String(l).toLowerCase().slice(0, 2));
  lang = wanted.find(l => STRINGS[l]) || 'en';
}

export function t(key) {
  return STRINGS[lang][key] || STRINGS.en[key] || key;
}

export function getLocale() {
  return LANGS.find(l => l.code === lang).locale;
}

export function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  // The privacy page exists in every language: open the one in use.
  document.querySelectorAll('.privacy-link').forEach(el => { el.setAttribute('href', (lang === 'en' ? '' : lang + '/') + 'privacy/'); });
  const current = LANGS.find(l => l.code === lang);
  const btn = document.getElementById('btnLang');
  if (btn) btn.innerHTML = `${current.flag}<span>${current.code.toUpperCase()}</span><span class="caret">▾</span>`;
  document.querySelectorAll('#langMenu [data-lang]').forEach(el => el.setAttribute('aria-selected', String(el.dataset.lang === lang)));
}

// Builds the language drop-down; onChange runs after the interface has been translated.
export function initLangMenu(onChange) {
  const btn = document.getElementById('btnLang');
  const menu = document.getElementById('langMenu');
  const close = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  for (const l of LANGS) {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'lang-item';
    item.dataset.lang = l.code;
    item.setAttribute('role', 'option');
    item.innerHTML = `${l.flag}<span>${l.name}</span>`;
    item.addEventListener('click', () => {
      lang = l.code;
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
      close();
      applyI18n();
      if (onChange) onChange();
    });
    menu.append(item);
  }
  btn.addEventListener('click', e => {
    e.stopPropagation();
    menu.hidden = !menu.hidden;
    btn.setAttribute('aria-expanded', String(!menu.hidden));
  });
  document.addEventListener('click', e => { if (!menu.contains(e.target)) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  applyI18n();
}
