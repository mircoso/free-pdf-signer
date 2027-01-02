// Free PDF Signer - Copyright (C) 2026 Mirco Solato - AGPL-3.0-or-later
// Texts of the privacy page, one block per language, read by tools/build-pages.js.
// They must describe what the code really does: when js/stats.js, the data kept in the browser
// or the hosting change, update every language and the date, then run the build script again.
// [text](key) is a link: the addresses are in LINKS.

exports.UPDATED = '2027-01-02';

exports.LINKS = {
  goatcounter: 'https://www.goatcounter.com/help/privacy',
  cloudflare: 'https://www.cloudflare.com/privacypolicy/',
  github: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
  kofi: 'https://more.ko-fi.com/privacy',
  paypal: 'https://www.paypal.com/it/legalhub/paypal/privacy-full',
  google: 'https://policies.google.com/privacy',
  linkedin: 'https://www.linkedin.com/in/mirco-solato-60523829/',
  garante: 'https://www.garanteprivacy.it/',
  source: 'https://github.com/mircoso/free-pdf-signer'
};

exports.TEXTS = {
  en: {
    locale: 'en-GB',
    title: 'Privacy - Free PDF Signer',
    desc: 'What happens to the PDF files you open with Free PDF Signer, what stays on your device and what the anonymous usage counter receives.',
    back: '← Back to the app',
    h1: 'Privacy',
    lead: 'In short: your documents never leave your device. The app has no accounts, no cookies and no advertising; it only counts, without knowing who you are, how often it is used.',
    updated: 'Last updated: {date}',
    sections: [
      ['Your documents', [
        'The PDF files you open, the text you type and your signatures are handled by your browser, on your device. They are never sent to me or to anyone else.',
        'When you share a PDF to the app on Android, the file waits in the browser\'s storage, on your device, until the app opens it; then it is removed from there.'
      ]],
      ['What stays on your device', [
        'The app keeps a few things in the browser\'s storage: the signatures you choose to save, the language, the notices you closed, the dates of the last update check and of the last donation invite, and the app\'s own files, so that it works offline.',
        'You can delete a signature from the signatures window, or everything by clearing the site\'s data in the browser. On a computer shared with other people, delete your signatures when you have finished.'
      ]],
      ['The usage counter', [
        'The official site counts how it is used with GoatCounter, an open source counter without cookies. It counts:',
        ['how many times the app is opened, as a web page or as an installed app;', 'how many times it is installed;', 'how many times a PDF is saved or printed;', 'how many times the donation link is clicked.'],
        'With each count it receives the screen size and, when the app is opened, the address of the page you came from. Like any site your browser contacts, it also sees your IP address, browser type and language. It never receives anything about your documents, not even their name.',
        'GoatCounter states that it uses this data to obtain the country, browser and operating system, that it does not store the IP address, and that it keeps it in memory for 8 hours at most, so as not to count the same visit twice. Its servers are in Finland and Germany: see [GoatCounter\'s privacy policy](goatcounter).',
        'Copies of the app published by others do not use this counter; they only ask the official site whether a new version exists.'
      ]],
      ['Hosting and updates', [
        'The site is hosted by Cloudflare, and its former address by GitHub. Like any hosting provider, they process technical data such as the IP address to deliver the pages and protect them from abuse: see the privacy policies of [Cloudflare](cloudflare) and [GitHub](github).',
        'About once a week the app asks the site for the latest version number, to update itself. Nothing about you or your documents is sent.'
      ]],
      ['Donations and Google Play', [
        'Donations are optional. Those who donate do so on Ko-fi, which collects the payment through PayPal or by card. Ko-fi and PayPal process their data on their own account, under their own policies: see the privacy policies of [Ko-fi](kofi) and [PayPal](paypal).',
        'The site receives no payment data, but the donation reaches the data controller: on Ko-fi and PayPal I can see some data of those who donate, such as the name, the amount and the message, if there is one.',
        'If you install the app from Google Play, Google handles the installation data under its own rules: see [Google\'s privacy policy](google).'
      ]],
      ['Who is responsible and what you can ask', [
        'The data controller is Mirco Solato. You can write to me on [LinkedIn](linkedin).',
        'You can ask to access, correct or delete your data, limit its use or object to it. The counter only keeps totals that are not linked to a person, so I cannot tell which ones come from you.',
        'If you think your rights are not respected, you can contact your data protection authority; in Italy it is the [Garante per la protezione dei dati personali](garante).',
        'The app is open source: anyone can check what is written here in the [source code](source).'
      ]]
    ]
  },
  it: {
    locale: 'it-IT',
    title: 'Privacy - Free PDF Signer',
    desc: 'Cosa succede ai PDF che apri con Free PDF Signer, cosa resta sul tuo dispositivo e cosa riceve il contatore anonimo di utilizzo.',
    back: '← Torna all\'app',
    h1: 'Privacy',
    lead: 'In breve: i tuoi documenti non lasciano mai il tuo dispositivo. L\'app non ha account, cookie né pubblicità; conta soltanto, senza sapere chi sei, quante volte viene usata.',
    updated: 'Ultimo aggiornamento: {date}',
    sections: [
      ['I tuoi documenti', [
        'I PDF che apri, il testo che scrivi e le tue firme sono gestiti dal browser, sul tuo dispositivo. Non vengono mai inviati né a me né ad altri.',
        'Quando condividi un PDF con l\'app su Android, il file aspetta nella memoria del browser, sul tuo dispositivo, finché l\'app non lo apre; poi viene tolto da lì.'
      ]],
      ['Cosa resta sul tuo dispositivo', [
        'L\'app conserva alcune cose nella memoria del browser: le firme che scegli di salvare, la lingua, gli avvisi che hai chiuso, le date dell\'ultimo controllo aggiornamenti e dell\'ultimo invito a donare, e i file dell\'app stessa, così funziona anche offline.',
        'Puoi eliminare una firma dalla finestra delle firme, oppure tutto cancellando i dati del sito nel browser. Su un computer condiviso con altre persone, elimina le tue firme quando hai finito.'
      ]],
      ['Il contatore di utilizzo', [
        'Il sito ufficiale conta l\'utilizzo con GoatCounter, un contatore open source senza cookie. Conta:',
        ['quante volte l\'app viene aperta, come pagina web o come app installata;', 'quante volte viene installata;', 'quante volte un PDF viene salvato o stampato;', 'quante volte si clicca sul collegamento per donare.'],
        'A ogni conteggio riceve le dimensioni dello schermo e, all\'apertura dell\'app, l\'indirizzo della pagina da cui arrivi. Come ogni sito contattato dal browser, vede anche l\'indirizzo IP, il tipo di browser e la lingua. Non riceve mai nulla sui tuoi documenti, nemmeno il nome.',
        'GoatCounter dichiara di usare questi dati per ricavare paese, browser e sistema operativo, di non salvare l\'indirizzo IP e di tenerlo in memoria per 8 ore al massimo, per non contare due volte la stessa visita. I suoi server sono in Finlandia e Germania: vedi la [privacy di GoatCounter](goatcounter).',
        'Le copie dell\'app pubblicate da altri non usano questo contatore; chiedono solo al sito ufficiale se esiste una nuova versione.'
      ]],
      ['Hosting e aggiornamenti', [
        'Il sito è ospitato da Cloudflare e il suo vecchio indirizzo da GitHub. Come ogni fornitore di hosting, trattano dati tecnici come l\'indirizzo IP per consegnare le pagine e proteggerle dagli abusi: vedi le pagine privacy di [Cloudflare](cloudflare) e di [GitHub](github).',
        'Circa una volta a settimana l\'app chiede al sito il numero dell\'ultima versione, per aggiornarsi. Non viene inviato nulla su di te o sui tuoi documenti.'
      ]],
      ['Donazioni e Google Play', [
        'Le donazioni sono facoltative. Chi fa una donazione la fa su Ko-fi, che la incassa tramite PayPal o carta. Ko-fi e PayPal ne trattano i dati per conto proprio, secondo le loro informative: vedi le pagine privacy di [Ko-fi](kofi) e di [PayPal](paypal).',
        'Il sito non riceve dati del pagamento, ma la donazione arriva al titolare: su Ko-fi e PayPal posso vedere alcuni dati di chi dona, come il nome, l\'importo e il messaggio, se c\'è.',
        'Se installi l\'app da Google Play, i dati dell\'installazione sono gestiti da Google con le sue regole: vedi la [privacy di Google](google).'
      ]],
      ['Chi risponde e cosa puoi chiedere', [
        'Il titolare del trattamento è Mirco Solato. Puoi scrivermi su [LinkedIn](linkedin).',
        'Puoi chiedere di accedere ai tuoi dati, correggerli, cancellarli o limitarne l\'uso, e opporti al trattamento. Il contatore conserva solo totali non collegati a una persona, quindi non posso sapere quali vengono da te.',
        'Se pensi che i tuoi diritti non siano rispettati, puoi rivolgerti al [Garante per la protezione dei dati personali](garante).',
        'L\'app è open source: chiunque può verificare quanto scritto qui nel [codice sorgente](source).'
      ]]
    ]
  },
  es: {
    locale: 'es-ES',
    title: 'Privacidad - Free PDF Signer',
    desc: 'Qué ocurre con los PDF que abres con Free PDF Signer, qué se queda en tu dispositivo y qué recibe el contador de uso anónimo.',
    back: '← Volver a la aplicación',
    h1: 'Privacidad',
    lead: 'En resumen: tus documentos nunca salen de tu dispositivo. La aplicación no tiene cuentas, cookies ni publicidad; solo cuenta, sin saber quién eres, cuántas veces se usa.',
    updated: 'Última actualización: {date}',
    sections: [
      ['Tus documentos', [
        'Los PDF que abres, el texto que escribes y tus firmas los gestiona el navegador, en tu dispositivo. Nunca se envían ni a mí ni a nadie más.',
        'Cuando compartes un PDF con la aplicación en Android, el archivo espera en el almacenamiento del navegador, en tu dispositivo, hasta que la aplicación lo abre; después se elimina de ahí.'
      ]],
      ['Qué se queda en tu dispositivo', [
        'La aplicación guarda algunas cosas en el almacenamiento del navegador: las firmas que decides guardar, el idioma, los avisos que has cerrado, las fechas de la última búsqueda de actualizaciones y de la última invitación a donar, y los archivos de la propia aplicación, para que funcione sin conexión.',
        'Puedes eliminar una firma desde la ventana de firmas, o todo borrando los datos del sitio en el navegador. En un ordenador compartido con otras personas, elimina tus firmas cuando termines.'
      ]],
      ['El contador de uso', [
        'El sitio oficial cuenta el uso con GoatCounter, un contador de código abierto sin cookies. Cuenta:',
        ['cuántas veces se abre la aplicación, como página web o como aplicación instalada;', 'cuántas veces se instala;', 'cuántas veces se guarda o se imprime un PDF;', 'cuántas veces se hace clic en el enlace para donar.'],
        'Con cada recuento recibe el tamaño de la pantalla y, al abrir la aplicación, la dirección de la página de la que vienes. Como cualquier sitio con el que contacta tu navegador, también ve la dirección IP, el tipo de navegador y el idioma. Nunca recibe nada sobre tus documentos, ni siquiera su nombre.',
        'GoatCounter declara que usa estos datos para obtener el país, el navegador y el sistema operativo, que no almacena la dirección IP y que la mantiene en memoria 8 horas como máximo, para no contar dos veces la misma visita. Sus servidores están en Finlandia y Alemania: consulta la [privacidad de GoatCounter](goatcounter).',
        'Las copias de la aplicación publicadas por otros no usan este contador; solo preguntan al sitio oficial si existe una versión nueva.'
      ]],
      ['Alojamiento y actualizaciones', [
        'El sitio está alojado en Cloudflare y su antigua dirección en GitHub. Como cualquier proveedor de alojamiento, tratan datos técnicos como la dirección IP para entregar las páginas y protegerlas de abusos: consulta las políticas de privacidad de [Cloudflare](cloudflare) y de [GitHub](github).',
        'Aproximadamente una vez por semana la aplicación pide al sitio el número de la última versión, para actualizarse. No se envía nada sobre ti ni sobre tus documentos.'
      ]],
      ['Donaciones y Google Play', [
        'Las donaciones son opcionales. Quien dona lo hace en Ko-fi, que cobra la donación mediante PayPal o tarjeta. Ko-fi y PayPal tratan sus datos por cuenta propia, según sus propias políticas: consulta las políticas de privacidad de [Ko-fi](kofi) y de [PayPal](paypal).',
        'El sitio no recibe datos del pago, pero la donación llega al responsable: en Ko-fi y PayPal puedo ver algunos datos de quien dona, como el nombre, el importe y el mensaje, si lo hay.',
        'Si instalas la aplicación desde Google Play, Google gestiona los datos de la instalación con sus propias reglas: consulta la [privacidad de Google](google).'
      ]],
      ['Quién es el responsable y qué puedes pedir', [
        'El responsable del tratamiento es Mirco Solato. Puedes escribirme por [LinkedIn](linkedin).',
        'Puedes pedir acceder a tus datos, corregirlos, eliminarlos o limitar su uso, y oponerte al tratamiento. El contador solo conserva totales que no están vinculados a una persona, así que no puedo saber cuáles proceden de ti.',
        'Si crees que no se respetan tus derechos, puedes acudir a la autoridad de protección de datos de tu país; en Italia es el [Garante per la protezione dei dati personali](garante).',
        'La aplicación es de código abierto: cualquiera puede comprobar lo que se dice aquí en el [código fuente](source).'
      ]]
    ]
  },
  fr: {
    locale: 'fr-FR',
    title: 'Confidentialité - Free PDF Signer',
    desc: 'Ce que deviennent les PDF que vous ouvrez avec Free PDF Signer, ce qui reste sur votre appareil et ce que reçoit le compteur d\'utilisation anonyme.',
    back: '← Retour à l\'application',
    h1: 'Confidentialité',
    lead: 'En bref : vos documents ne quittent jamais votre appareil. L\'application n\'a ni compte, ni cookies, ni publicité ; elle compte seulement, sans savoir qui vous êtes, combien de fois elle est utilisée.',
    updated: 'Dernière mise à jour : {date}',
    sections: [
      ['Vos documents', [
        'Les PDF que vous ouvrez, le texte que vous saisissez et vos signatures sont traités par le navigateur, sur votre appareil. Ils ne sont jamais envoyés, ni à moi ni à qui que ce soit d\'autre.',
        'Lorsque vous partagez un PDF avec l\'application sur Android, le fichier attend dans le stockage du navigateur, sur votre appareil, jusqu\'à ce que l\'application l\'ouvre ; il en est ensuite supprimé.'
      ]],
      ['Ce qui reste sur votre appareil', [
        'L\'application conserve quelques éléments dans le stockage du navigateur : les signatures que vous choisissez d\'enregistrer, la langue, les avis que vous avez fermés, les dates de la dernière recherche de mise à jour et de la dernière invitation à faire un don, ainsi que ses propres fichiers, pour fonctionner hors ligne.',
        'Vous pouvez supprimer une signature depuis la fenêtre des signatures, ou tout supprimer en effaçant les données du site dans le navigateur. Sur un ordinateur partagé avec d\'autres personnes, supprimez vos signatures lorsque vous avez terminé.'
      ]],
      ['Le compteur d\'utilisation', [
        'Le site officiel mesure l\'utilisation avec GoatCounter, un compteur open source sans cookies. Il compte :',
        ['le nombre d\'ouvertures de l\'application, comme page web ou comme application installée ;', 'le nombre d\'installations ;', 'le nombre de PDF enregistrés ou imprimés ;', 'le nombre de clics sur le lien de don.'],
        'À chaque comptage, il reçoit la taille de l\'écran et, à l\'ouverture de l\'application, l\'adresse de la page d\'où vous venez. Comme tout site contacté par votre navigateur, il voit aussi l\'adresse IP, le type de navigateur et la langue. Il ne reçoit jamais rien sur vos documents, pas même leur nom.',
        'GoatCounter déclare utiliser ces données pour déterminer le pays, le navigateur et le système d\'exploitation, ne pas enregistrer l\'adresse IP et la garder en mémoire 8 heures au maximum, pour ne pas compter deux fois la même visite. Ses serveurs se trouvent en Finlande et en Allemagne : voir la [politique de confidentialité de GoatCounter](goatcounter).',
        'Les copies de l\'application publiées par d\'autres n\'utilisent pas ce compteur ; elles demandent seulement au site officiel s\'il existe une nouvelle version.'
      ]],
      ['Hébergement et mises à jour', [
        'Le site est hébergé par Cloudflare et son ancienne adresse par GitHub. Comme tout hébergeur, ils traitent des données techniques telles que l\'adresse IP pour fournir les pages et les protéger des abus : voir les politiques de confidentialité de [Cloudflare](cloudflare) et de [GitHub](github).',
        'Environ une fois par semaine, l\'application demande au site le numéro de la dernière version, pour se mettre à jour. Rien n\'est envoyé sur vous ni sur vos documents.'
      ]],
      ['Dons et Google Play', [
        'Les dons sont facultatifs. Ils se font sur Ko-fi, qui les encaisse par PayPal ou par carte. Ko-fi et PayPal traitent les données des donateurs pour leur propre compte, selon leurs propres règles : voir les politiques de confidentialité de [Ko-fi](kofi) et de [PayPal](paypal).',
        'Le site ne reçoit aucune donnée de paiement, mais le don parvient au responsable du traitement : sur Ko-fi et PayPal, je peux voir certaines données des donateurs, comme le nom, le montant et le message, s\'il y en a un.',
        'Si vous installez l\'application depuis Google Play, Google traite les données d\'installation selon ses propres règles : voir les [règles de confidentialité de Google](google).'
      ]],
      ['Qui est responsable et ce que vous pouvez demander', [
        'Le responsable du traitement est Mirco Solato. Vous pouvez m\'écrire sur [LinkedIn](linkedin).',
        'Vous pouvez demander à accéder à vos données, à les corriger, à les supprimer ou à en limiter l\'usage, et vous opposer au traitement. Le compteur ne conserve que des totaux qui ne sont pas liés à une personne : je ne peux donc pas savoir lesquels viennent de vous.',
        'Si vous pensez que vos droits ne sont pas respectés, vous pouvez vous adresser à l\'autorité de protection des données de votre pays ; en Italie, c\'est le [Garante per la protezione dei dati personali](garante).',
        'L\'application est open source : chacun peut vérifier ce qui est écrit ici dans le [code source](source).'
      ]]
    ]
  },
  de: {
    locale: 'de-DE',
    title: 'Datenschutz - Free PDF Signer',
    desc: 'Was mit den PDF-Dateien geschieht, die Sie mit Free PDF Signer öffnen, was auf Ihrem Gerät bleibt und was der anonyme Nutzungszähler erhält.',
    back: '← Zurück zur App',
    h1: 'Datenschutz',
    lead: 'Kurz gesagt: Ihre Dokumente verlassen Ihr Gerät nie. Die App hat keine Konten, keine Cookies und keine Werbung; sie zählt nur, wie oft sie benutzt wird, ohne zu wissen, wer Sie sind.',
    updated: 'Letzte Aktualisierung: {date}',
    sections: [
      ['Ihre Dokumente', [
        'Die PDF-Dateien, die Sie öffnen, der Text, den Sie eingeben, und Ihre Unterschriften werden vom Browser auf Ihrem Gerät verarbeitet. Sie werden niemals an mich oder an andere gesendet.',
        'Wenn Sie unter Android eine PDF-Datei mit der App teilen, wartet die Datei im Speicher des Browsers auf Ihrem Gerät, bis die App sie öffnet; danach wird sie dort entfernt.'
      ]],
      ['Was auf Ihrem Gerät bleibt', [
        'Die App bewahrt einige Dinge im Speicher des Browsers auf: die Unterschriften, die Sie speichern möchten, die Sprache, die geschlossenen Hinweise, den Zeitpunkt der letzten Suche nach Updates und der letzten Spendeneinladung sowie die Dateien der App selbst, damit sie offline funktioniert.',
        'Sie können eine Unterschrift im Fenster der Unterschriften löschen oder alles, indem Sie die Websitedaten im Browser löschen. Löschen Sie auf einem gemeinsam genutzten Computer Ihre Unterschriften, wenn Sie fertig sind.'
      ]],
      ['Der Nutzungszähler', [
        'Die offizielle Website zählt die Nutzung mit GoatCounter, einem Open-Source-Zähler ohne Cookies. Gezählt wird:',
        ['wie oft die App geöffnet wird, als Webseite oder als installierte App;', 'wie oft sie installiert wird;', 'wie oft eine PDF-Datei gespeichert oder gedruckt wird;', 'wie oft der Spendenlink angeklickt wird.'],
        'Bei jeder Zählung erhält er die Bildschirmgröße und beim Öffnen der App die Adresse der Seite, von der Sie kommen. Wie jede Website, die Ihr Browser aufruft, sieht er auch die IP-Adresse, den Browsertyp und die Sprache. Über Ihre Dokumente erhält er nie etwas, nicht einmal ihren Namen.',
        'GoatCounter gibt an, aus diesen Daten Land, Browser und Betriebssystem abzuleiten, die IP-Adresse nicht zu speichern und sie höchstens 8 Stunden im Arbeitsspeicher zu halten, um denselben Besuch nicht doppelt zu zählen. Die Server stehen in Finnland und Deutschland: siehe die [Datenschutzerklärung von GoatCounter](goatcounter).',
        'Von anderen veröffentlichte Kopien der App verwenden diesen Zähler nicht; sie fragen nur die offizielle Website, ob es eine neue Version gibt.'
      ]],
      ['Hosting und Updates', [
        'Die Website wird von Cloudflare gehostet, ihre frühere Adresse von GitHub. Wie jeder Hosting-Anbieter verarbeiten sie technische Daten wie die IP-Adresse, um die Seiten auszuliefern und vor Missbrauch zu schützen: siehe die Datenschutzerklärungen von [Cloudflare](cloudflare) und [GitHub](github).',
        'Etwa einmal pro Woche fragt die App die Website nach der Nummer der neuesten Version, um sich zu aktualisieren. Über Sie oder Ihre Dokumente wird dabei nichts gesendet.'
      ]],
      ['Spenden und Google Play', [
        'Spenden sind freiwillig. Sie erfolgen auf Ko-fi, das sie über PayPal oder per Karte einzieht. Ko-fi und PayPal verarbeiten die Daten der Spender in eigener Verantwortung nach ihren eigenen Regeln: siehe die Datenschutzerklärungen von [Ko-fi](kofi) und [PayPal](paypal).',
        'Die Website erhält keine Zahlungsdaten, aber die Spende geht an den Verantwortlichen: Auf Ko-fi und PayPal kann ich einige Daten der Spender sehen, etwa den Namen, den Betrag und die Nachricht, falls vorhanden.',
        'Wenn Sie die App über Google Play installieren, verarbeitet Google die Installationsdaten nach eigenen Regeln: siehe die [Datenschutzerklärung von Google](google).'
      ]],
      ['Wer verantwortlich ist und was Sie verlangen können', [
        'Verantwortlich für die Datenverarbeitung ist Mirco Solato. Sie können mir auf [LinkedIn](linkedin) schreiben.',
        'Sie können Auskunft über Ihre Daten, ihre Berichtigung, Löschung oder eingeschränkte Verarbeitung verlangen und der Verarbeitung widersprechen. Der Zähler bewahrt nur Summen auf, die keiner Person zugeordnet sind; ich kann daher nicht erkennen, welche von Ihnen stammen.',
        'Wenn Sie meinen, dass Ihre Rechte nicht gewahrt werden, können Sie sich an die Datenschutzbehörde Ihres Landes wenden; in Italien ist das der [Garante per la protezione dei dati personali](garante).',
        'Die App ist Open Source: Jeder kann das hier Geschriebene im [Quellcode](source) überprüfen.'
      ]]
    ]
  },
  zh: {
    locale: 'zh-CN',
    title: '隐私 - Free PDF Signer',
    desc: '您用 Free PDF Signer 打开的 PDF 会如何处理、哪些内容保留在您的设备上，以及匿名使用计数器会收到什么。',
    back: '← 返回应用',
    h1: '隐私',
    lead: '简而言之：您的文档绝不会离开您的设备。本应用没有账户、没有 Cookie、没有广告；它只统计使用次数，并不知道您是谁。',
    updated: '最后更新：{date}',
    sections: [
      ['您的文档', [
        '您打开的 PDF、输入的文字和您的签名都由浏览器在您的设备上处理，绝不会发送给我或任何其他人。',
        '在 Android 上将 PDF 分享到本应用时，文件会暂存在您设备上的浏览器存储中，待应用打开后即从那里删除。'
      ]],
      ['保留在您设备上的内容', [
        '本应用会在浏览器存储中保留少量内容：您选择保存的签名、语言、已关闭的提示、上次检查更新和上次捐赠邀请的日期，以及应用自身的文件，以便离线使用。',
        '您可以在签名窗口中删除某个签名，也可以在浏览器中清除本网站的数据以删除全部内容。如果与他人共用电脑，请在使用完毕后删除您的签名。'
      ]],
      ['使用计数器', [
        '官方网站使用 GoatCounter 统计使用情况，这是一个不使用 Cookie 的开源计数器。它统计：',
        ['应用被打开的次数（网页或已安装的应用）；', '应用被安装的次数；', 'PDF 被保存或打印的次数；', '捐赠链接被点击的次数。'],
        '每次计数时，它会收到屏幕尺寸；打开应用时，还会收到您来自哪个页面的地址。与浏览器访问的任何网站一样，它也能看到 IP 地址、浏览器类型和语言。它绝不会收到任何有关您文档的信息，连文件名也不会。',
        'GoatCounter 声明：它用这些数据得出国家/地区、浏览器和操作系统；不保存 IP 地址，仅在内存中最多保留 8 小时，以免重复统计同一次访问。其服务器位于芬兰和德国：请参阅 [GoatCounter 的隐私政策](goatcounter)。',
        '他人发布的应用副本不使用此计数器，只会向官方网站查询是否有新版本。'
      ]],
      ['托管与更新', [
        '本网站由 Cloudflare 托管，旧地址由 GitHub 托管。与任何托管服务商一样，它们会处理 IP 地址等技术数据，以便提供页面并防止滥用：请参阅 [Cloudflare](cloudflare) 和 [GitHub](github) 的隐私政策。',
        '应用大约每周向网站查询一次最新版本号，以便自行更新。不会发送任何有关您或您文档的信息。'
      ]],
      ['捐赠与 Google Play', [
        '捐赠完全自愿。捐赠在 Ko-fi 上进行，由其通过 PayPal 或银行卡收款。Ko-fi 和 PayPal 依据各自的政策自行处理捐赠者的数据：请参阅 [Ko-fi](kofi) 和 [PayPal](paypal) 的隐私政策。',
        '本网站不会收到任何付款数据，但捐赠会到达数据控制者：我可以在 Ko-fi 和 PayPal 上看到捐赠者的部分数据，例如姓名、金额和留言（如有）。',
        '如果您从 Google Play 安装本应用，安装数据由 Google 按其规则处理：请参阅 [Google 的隐私政策](google)。'
      ]],
      ['负责人与您的权利', [
        '数据控制者为 Mirco Solato。您可以通过 [LinkedIn](linkedin) 与我联系。',
        '您可以要求访问、更正或删除您的数据，限制其使用，或反对处理。计数器只保存与个人无关的总数，因此我无法分辨哪些来自您。',
        '如果您认为自己的权利未得到尊重，可以联系您所在国家/地区的数据保护机构；在意大利为 [Garante per la protezione dei dati personali](garante)。',
        '本应用是开源的：任何人都可以在[源代码](source)中核实此处所写的内容。'
      ]]
    ]
  }
};
