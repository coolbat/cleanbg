import type { IntentBundle } from './types';

// German (du). Main terms: "Hintergrund entfernen", "Bild freistellen".
// No "Passbild" claims: biometric rules are strict. See docs/i18n-keywords.md.
export const de: IntentBundle = {
  fitHeading: 'Passt gut für',
  notFitHeading: 'Besser eine andere Seite',
  relatedHeading: 'Weitere Seiten',
  faqHeading: 'Fragen',
  homeLabel: 'Start',
  howToSteps: [
    'Zieh ein Bild auf die Seite, füge es ein oder wähle eine Datei. Mehrere auf einmal gehen auch.',
    'Warte kurz, während die KI den Hintergrund auf deinem Gerät entfernt. Es wird nichts hochgeladen.',
    'Wähle Hintergrund, Größe und Format. Korrigiere Kanten mit dem Maskenpinsel.',
    'Lade die Datei herunter – oder alle Ergebnisse als ZIP.',
  ],
  pages: {
    'remove-bg-alternative': {
      id: 'remove-bg-alternative',
      path: '/remove-bg-alternative',
      preset: 'default',
      navLabel: 'remove.bg-Alternative',
      title: 'remove.bg-Alternative kostenlos – Hintergrund entfernen ohne Upload',
      description:
        'remove.bg ist seit dem 1. Dezember 2026 offline. CleanBG ist eine kostenlose remove.bg-Alternative, die Bilder direkt im Browser freistellt: ohne Konto, ohne Credits, ohne Upload.',
      h1: 'Die kostenlose remove.bg-Alternative, die im Browser läuft',
      lead: 'Die eigenständige Website von remove.bg wurde am 1. Dezember 2026 abgeschaltet. Zieh unten ein Bild hinein und du bekommst dasselbe transparente PNG in Originalauflösung – ohne Konto, ohne Credits und ohne Upload. Die KI läuft auf deinem Gerät.',
      fit: 'Alles, was du bisher mit remove.bg freigestellt hast: Produktfotos, Porträts, Haustiere und Logos. Und ganze Stapel als ZIP, ohne pro Bild zu zahlen.',
      notFit: 'Eine API aus einem Skript aufrufen: CleanBG hat keine API, und die von remove.bg ist zu Leonardo.Ai umgezogen. Wenn du ohnehin in Canva gestaltest, ist dessen Hintergrundentferner näher.',
      caution: 'CleanBG ist ein unabhängiges Projekt und steht in keiner Verbindung zu remove.bg, Canva oder Leonardo.Ai.',
      comparison: {
        heading: 'remove.bg, Canva und CleanBG im Vergleich',
        columns: ['', 'remove.bg', 'Canva Hintergrundentferner', 'CleanBG'],
        rows: [
          { label: 'Status', cells: ['Seit 1. Dezember 2026 offline', 'Im Canva-Editor', 'Kostenlose Web-App, installierbar'] },
          {
            label: 'Kosten',
            cells: ['Kostenlose Vorschau in niedriger Auflösung; HD mit Credits', 'Einmal kostenlos testen, danach Canva Pro', 'Kostenlos, ohne Tageslimit'],
          },
          { label: 'Konto', cells: ['Für HD nötig', 'Canva-Konto', 'Nicht nötig'] },
          { label: 'Wo das Foto verarbeitet wird', cells: ['Server von remove.bg', 'Server von Canva', 'In deinem Browser, auf deinem Gerät'] },
          { label: 'API', cells: ['Eingestellt; jetzt bei Leonardo.Ai', 'Separates Produkt (Leonardo.Ai)', 'Keine API'] },
          { label: 'Offline nutzbar', cells: ['Nein', 'Nein', 'Ja, nach dem ersten Download'] },
        ],
        note: 'Angaben zu remove.bg und Canva laut [Canva-Hilfe](https://www.canva.com/help/removebg-migrated-to-canva/) und Canvas Seiten zum Hintergrundentfernen, Stand Dezember 2026.',
      },
      faqs: [
        {
          question: 'Ist remove.bg wirklich weg?',
          answer:
            'Ja. Die eigenständige Website ist seit dem 1. Dezember 2026, 9:00 Uhr MEZ, nicht mehr erreichbar. Das Hintergrundentfernen ist in den Canva-Editor gewandert, die Self-Service-API zu Leonardo.Ai.',
        },
        {
          question: 'Was ist mit meinen remove.bg-Credits passiert?',
          answer:
            'Laut Canva-Hilfe sind nicht genutzte Pay-as-you-go-Credits am 1. Dezember 2026 verfallen. CleanBG kennt keine Credits – es kann also nichts aufgebraucht werden.',
        },
        {
          question: 'Stellt CleanBG so gut frei wie remove.bg?',
          answer:
            'Bei Personen, Produkten und Tieren ist das Ergebnis bei den meisten Fotos gleichwertig, auch bei Haaren. Der Modus „Qualität“ macht einen zweiten Durchgang, der Maskenpinsel korrigiert den Rest. Glas, Rauch und sehr dünne Drähte bleiben für jedes Tool schwierig.',
        },
        {
          question: 'Kann ich viele Bilder auf einmal freistellen?',
          answer:
            'Ja. Zieh viele Dateien gleichzeitig hinein – sie werden in diesem Tab nacheinander verarbeitet und als ZIP heruntergeladen. Kosten pro Bild gibt es nicht, weil dein Gerät rechnet.',
        },
      ],
    },
    'white-background': {
      id: 'white-background',
      path: '/white-background',
      preset: 'white',
      navLabel: 'Weißer Hintergrund',
      title: 'Weißer Hintergrund für Fotos – reines Weiß, ohne Upload',
      description:
        'Hintergrund entfernen und als JPG mit rein weißem Hintergrund (#FFFFFF) speichern – direkt auf deinem Gerät. Optional quadratisch für Produktfotos. Nichts wird hochgeladen.',
      h1: 'Motiv auf reinweißen Hintergrund setzen',
      lead: 'Der Freisteller bleibt in diesem Tab. Der Download ist standardmäßig ein quadratisches JPG mit weißem Hintergrund. Nimm das Häkchen bei „Quadratisch auffüllen“ raus, wenn du den Originalausschnitt behalten willst.',
      fit: 'Produktfotos, Profilbilder und Angebotsfotos, die eine glatte weiße Fläche hinter dem Motiv brauchen.',
      notFit: 'Grafiken, die echte Transparenz brauchen. Dafür ist [transparentes PNG](/transparent-png) da.',
      faqs: [
        {
          question: 'Ist das Weiß genau #FFFFFF?',
          answer: 'Ja. Leere Bereiche werden vor dem JPG-Export mit #FFFFFF gefüllt. JPG kennt keine Transparenz, das Weiß steckt also fest in der Datei.',
        },
        {
          question: 'Erfüllt das Foto damit die Regeln meines Shops?',
          answer: 'Du bekommst den weißen Hintergrund und auf Wunsch ein Quadrat. Mindestgröße, Füllgrad und die aktuellen Bildregeln deines Marktplatzes prüft das Tool nicht.',
        },
        {
          question: 'Wird das Foto hochgeladen?',
          answer: 'Nein. Das Modell läuft im Browser, das JPG entsteht im Arbeitsspeicher und wird direkt auf dein Gerät geladen.',
        },
      ],
    },
    'transparent-png': {
      id: 'transparent-png',
      path: '/transparent-png',
      preset: 'transparent',
      navLabel: 'Transparentes PNG',
      title: 'Bild freistellen als transparentes PNG – ohne Upload',
      description:
        'Mach aus einem Foto im Browser ein PNG mit transparentem Hintergrund. Prüf den Freisteller auf Weiß und auf Schwarz, bevor du ihn speicherst. Die Datei verlässt dein Gerät nicht.',
      h1: 'Ein PNG mit echtem Alphakanal herunterladen',
      lead: 'Leere Pixel bleiben leer. Nach dem Freistellen siehst du dasselbe Ergebnis auf Weiß und auf Schwarz, damit Säume sofort auffallen.',
      fit: 'Freisteller, die auf eine andere Farbe, eine Folie oder in ein Layout kommen.',
      notFit: 'Eine Datei mit weißem Hintergrund für einen Shop. JPG speichert keine Transparenz – nimm [weißer Hintergrund](/white-background).',
      faqs: [
        {
          question: 'Warum ist der Hintergrund als JPG weiß?',
          answer: 'JPG hat keinen Alphakanal. Wählst du JPG, werden leere Bereiche weiß gefüllt. Bleib bei PNG, wenn der Hintergrund transparent bleiben soll.',
        },
        {
          question: 'Wie prüfe ich die Kanten?',
          answer: 'Die Vorschauen auf Weiß und Schwarz nutzen dasselbe PNG. Ein Saum, der auf Weiß verschwindet, zeigt sich oft auf Schwarz.',
        },
        {
          question: 'Wird das Foto hochgeladen?',
          answer: 'Nein. Freistellen und PNG-Export passieren in diesem Tab.',
        },
      ],
    },
    logo: {
      id: 'logo',
      path: '/logo',
      preset: 'logo',
      navLabel: 'Logo',
      title: 'Logo freistellen – Hintergrund entfernen als transparentes PNG',
      description:
        'Mach aus einem Logo auf Foto oder Farbfläche ein transparentes PNG, direkt im Browser. JPG füllt leere Bereiche weiß. Die Datei wird nicht hochgeladen.',
      h1: 'Logo als transparentes PNG freistellen',
      lead: 'Zieh Wortmarke oder Icon hinein und exportiere als PNG. Bei JPG kommt das weiße Rechteck zurück, weil JPG keine Transparenz speichern kann.',
      fit: 'Logos und Icons auf einem einfachen Foto oder einer Farbfläche, die weg soll.',
      notFit: 'Logos, bei denen die farbige Fläche zum Zeichen gehört, etwa ein Kreis. Mal diesen Bereich mit dem Maskenpinsel zurück.',
      faqs: [
        {
          question: 'Bleibt feine Schrift scharf?',
          answer: 'Der Modus „Qualität“ macht einen zweiten, näheren Durchgang und hilft bei kleinen Marken. Sehr feine Linien können trotzdem ausfransen – prüf die Vorschau auf Schwarz.',
        },
        {
          question: 'Kann ich das Logo als JPG speichern?',
          answer: 'Ja, aber der leere Bereich wird weiß. Für ein Logo, das auf jeder Farbe funktionieren soll, nimm PNG.',
        },
        {
          question: 'Wird die Datei hochgeladen?',
          answer: 'Nein. Das Logo wird auf deinem Gerät geöffnet und verarbeitet.',
        },
      ],
    },
    'passport-photo': {
      id: 'passport-photo',
      path: '/passport-photo',
      preset: 'passport',
      navLabel: 'Porträt-Hintergrund',
      title: 'Porträt-Hintergrund weiß machen – privat, kein biometrisches Passbild',
      description:
        'Ersetze den Hintergrund eines Porträts auf deinem eigenen Gerät durch Weiß. Kein Passbild-Service: Biometrie-Vorgaben werden nicht geprüft.',
      h1: 'Porträt-Hintergrund ändern, ohne dein Gesicht hochzuladen',
      lead: 'Der Download ist ein quadratisches JPG mit weißem Hintergrund. Gedacht für Fälle, in denen das Bild auf diesem Gerät bleiben soll. Es ist kein biometrisches Pass- oder Ausweisbild.',
      fit: 'Eine private Vorschau deines Gesichts vor hellem Hintergrund, zum Beispiel für Bewerbungsfotos oder Profilbilder.',
      notFit: 'Ein biometrisches Passbild für Pass oder Personalausweis. Größe, Kopfposition, Ausdruck und Hintergrund sind dort genau vorgeschrieben, und diese Seite prüft nichts davon.',
      caution:
        'CleanBG entfernt nur den Hintergrund auf deinem Gerät. Es erstellt keine biometrischen Pass-, Ausweis- oder Visumbilder und erfüllt keine behördlichen Vorgaben.',
      faqs: [
        {
          question: 'Ist das ein biometrisches Passbild?',
          answer: 'Nein. Behörden legen Maße, Kopfhöhe, Ausdruck und Hintergrund fest. Diese Seite misst nichts davon – halte dich an die Vorgaben der Stelle, die das Foto verlangt.',
        },
        {
          question: 'Verlässt das Porträt mein Gerät?',
          answer: 'Nein. Es gibt keinen Upload: Das Modell läuft im Browser, das JPG wird direkt heruntergeladen.',
        },
        {
          question: 'Wie sieht der Standard-Export aus?',
          answer: 'Ein quadratisches JPG mit #FFFFFF-Hintergrund. Schalte das Quadrat aus oder wähle eine andere Farbe, wenn du etwas anderes brauchst.',
        },
      ],
    },
    'iphone-heic': {
      id: 'iphone-heic',
      path: '/iphone-heic',
      preset: 'heic',
      navLabel: 'iPhone-HEIC',
      title: 'Hintergrund entfernen bei iPhone-HEIC-Fotos',
      description:
        'Zieh eine HEIC-Datei vom iPhone hinein und entferne den Hintergrund im Browser. Safari öffnet HEIC direkt, andere Browser wandeln lokal um. Das Foto wird nicht hochgeladen.',
      h1: 'Hintergrund aus einem HEIC-Foto entfernen',
      lead: 'Du musst die Mediathek nicht erst in JPG umwandeln. Zieh die HEIC-Datei hinein, das Ergebnis ist standardmäßig ein transparentes PNG.',
      fit: 'Fotos, die noch als .HEIC oder .HEIF vom iPhone kommen.',
      notFit: 'Eine Datei, die du schon als JPG oder PNG exportiert hast. Die [Startseite](/) verarbeitet sie genauso, ohne HEIC-Decoder.',
      faqs: [
        {
          question: 'Muss ich HEIC vorher in JPG umwandeln?',
          answer: 'Nein. Safari öffnet HEIC direkt. Chrome, Edge und Firefox laden nur für diese Datei eine lokale Kopie von libheif – alles in diesem Tab.',
        },
        {
          question: 'Wird das Foto zum Umwandeln hochgeladen?',
          answer: 'Nein. Umwandeln und Freistellen passieren auf dem Gerät. Der Lizenzhinweis zu libheif steht auf der Lizenzseite.',
        },
        {
          question: 'Was bekomme ich heraus?',
          answer: 'Ein transparentes PNG in der Auflösung des Fotos, außer du änderst Hintergrund oder Format. HEIC ist nur die Eingabe.',
        },
      ],
    },
    'for-product-photographers': {
      id: 'for-product-photographers',
      path: '/for-product-photographers',
      preset: 'transparent',
      navLabel: 'Produktfotografen',
      title: 'Produktfotos freistellen – kostenlos für Produktfotografen',
      description:
        'Stell Produktfotos direkt im Browser frei: Packshots, Katalogbilder und Kundenauswahl. Kostenlos, schnell, ohne Anmeldung.',
      h1: 'Produktfotos freistellen für Fotografen',
      lead: 'Zieh die Auswahl aus dem Shooting hinein. Die Packshots laufen in diesem Tab nacheinander durch und kommen als transparente PNGs in voller Auflösung heraus. Katalog-Weiß gefällig? Stell den Hintergrund vor dem Export auf Weiß. Nichts wird hochgeladen.',
      fit: 'Packshots und Katalogfotos von Flaschen, Kartons, Schuhen, Taschen und Elektronik auf Hohlkehle oder Tisch. Ein schneller erster Durchgang vor Retusche oder Kundenabgabe.',
      notFit: 'Eine Schritt-für-Schritt-Anleitung für Aufnahme und Bearbeitung (siehe [Produktfotos freistellen](/blog/remove-background-from-product-photos), auf Englisch). Für weiße JPGs nimm [weißer Hintergrund](/white-background).',
      faqs: [
        {
          question: 'Gehen Tethering-JPGs und HEIC-Originale?',
          answer: 'Ja: JPG, PNG, WebP oder HEIC aus Tethering oder Smartphone. HEIC wird lokal umgewandelt. Dateien über 32 Megapixel brauchen einen kleineren Export, RAW musst du vorher im Editor konvertieren.',
        },
        {
          question: 'Wie bleiben Haare, Glas und Metall sauber?',
          answer: 'Nimm den Modus „Qualität“, prüf die Vorschau auf Weiß und Schwarz und korrigier mit dem Maskenpinsel. Chrom, klares Glas und Rauch brauchen weiterhin Handarbeit.',
        },
        {
          question: 'Werden Kundenbilder irgendwo hochgeladen?',
          answer: 'Nein. Das Modell läuft im Browser, die Dateien bleiben auf deinem Rechner. Kein Konto, keine Credits, kein Wasserzeichen.',
        },
      ],
    },
    'for-amazon-sellers': {
      id: 'for-amazon-sellers',
      path: '/for-amazon-sellers',
      preset: 'white',
      navLabel: 'Amazon-Händler',
      title: 'Weißer Hintergrund für Amazon- und eBay-Produktfotos – kostenlos',
      description:
        'Entferne den Hintergrund deiner Produktfotos und setz sie auf reines Weiß für Amazon, eBay oder deinen Shop. Kostenlos und ohne Upload. Keine Verbindung zu Amazon oder eBay.',
      h1: 'Produktfotos mit weißem Hintergrund für Amazon und eBay',
      lead: 'Zieh deine Produktfotos hinein. Der Download ist standardmäßig ein quadratisches JPG mit reinweißem Hintergrund (#FFFFFF) für das Hauptbild. Stell auf Transparent, wenn du ein PNG für Montagen brauchst. Die Fotos bleiben auf deinem Gerät.',
      fit: 'Hauptbilder mit weißem Hintergrund für Amazon und freigestellte PNGs für Zusatzbilder. Funktioniert genauso für eBay, Etsy und Onlineshops.',
      notFit: 'Die Einhaltung von Richtlinien prüfen. Lies die [Bildanforderungen von Amazon](https://sellercentral.amazon.com/help/hub/reference/external/G1881) und die Regeln deines Marktplatzes. Für Freisteller mit Transparenz nimm [transparentes PNG](/transparent-png).',
      caution:
        'CleanBG ist weder mit Amazon noch mit eBay verbunden, wird von ihnen nicht unterstützt oder gesponsert. Es entfernt Hintergründe und füllt Weiß auf deinem Gerät; Bildrichtlinien prüft es nicht, und eine Freigabe deines Angebots ist nicht garantiert.',
      faqs: [
        {
          question: 'Braucht das Amazon-Hauptbild einen weißen Hintergrund?',
          answer: 'Amazons Bildrichtlinien verlangen für das Hauptbild einen reinweißen Hintergrund. Hier wird der Export standardmäßig mit #FFFFFF gefüllt und quadratisch aufgefüllt. Mindestgröße und Füllgrad prüfst du in Seller Central.',
        },
        {
          question: 'Bleiben Schatten erhalten?',
          answer: 'Beim Freistellen verschwinden Schlagschatten und Spiegelungen mit dem Hintergrund. Mit der Option „Schatten“ setzt du einen weichen Schatten – prüf, ob das zu den Regeln deines Marktplatzes passt.',
        },
        {
          question: 'Geht das für den ganzen Katalog?',
          answer: 'Ja. Zieh viele Fotos auf einmal hinein und lade alles als ZIP herunter. Keine Credits, keine Kosten pro Bild.',
        },
      ],
    },
    'for-clothing-sellers': {
      id: 'for-clothing-sellers',
      path: '/for-clothing-sellers',
      preset: 'transparent',
      navLabel: 'Kleidung verkaufen',
      title: 'Kleidung freistellen – Hintergrund entfernen für Modefotos, kostenlos',
      description:
        'Entferne den Hintergrund von Kleidungsfotos online: Flatlays, Bügelfotos und Second-Hand-Angebote für Vinted & Co. Kostenlos und ohne Upload.',
      h1: 'Hintergrund aus Kleidungsfotos entfernen',
      lead: 'Zieh Flatlays, Bügelfotos oder Second-Hand-Bilder hinein. Der Download ist standardmäßig ein transparentes PNG für deine Shop-Vorlage. Nimm Hellgrau für einen Studio-Look. Kostenlos, und die Fotos verlassen dein Gerät nicht.',
      fit: 'T-Shirts und Hemden als Flatlay, Kleider auf dem Bügel, Jeansdetails und Second-Hand-Fotos, die zu Hause entstanden sind – etwa für Vinted oder Kleinanzeigen.',
      notFit: 'Virtuelle Anprobe oder Kleidung auf ein generiertes Model setzen: CleanBG entfernt nur den Hintergrund. Für weiße JPGs nimm [weißer Hintergrund](/white-background).',
      faqs: [
        {
          question: 'Was ist mit Tüll, Netzstoff und Fransen?',
          answer: 'Nimm den Modus „Qualität“ und prüf die Vorschau auf Schwarz, dort fallen feine Fäden auf. Kragen, Träger oder Fransen, die abgeschnitten wurden, malst du mit dem Pinsel zurück. Sehr transparenter Tüll kann etwas vom alten Hintergrund durchscheinen lassen.',
        },
        {
          question: 'Stören Falten im Flatlay?',
          answer: 'Falten im Kleidungsstück bleiben – das Tool bügelt nicht. Wichtiger sind Falten und Schatten im Untergrund: Eine glatte Fläche, die sich farblich vom Teil abhebt, gibt die saubersten Kanten.',
        },
        {
          question: 'Ist das kostenlos?',
          answer: 'Ja. Keine Anmeldung, keine Credits, kein Wasserzeichen. Die KI läuft auf deinem Gerät, deshalb werden die Fotos nicht hochgeladen.',
        },
      ],
    },
  },
};
