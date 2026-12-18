/*
 * DATEN: Fotografie
 * ---------------------------------------------------------------
 * pairs    Vorher-Nachher-Paare für die „Dunkelkammer“.
 *          name         Text auf dem Auswahl-Knopf
 *          before/after Bildpfade (beide Bilder müssen gleich groß sein)
 *          aperture, shutter, iso, focal  Aufnahmedaten
 *          description  Beschreibung für Screenreader
 *
 * gallery  Galerie in Gruppen (z. B. Porträts, Natur).
 *          learned  „Was ich gelernt habe“-Sätze neben den Fotos
 *          photos   die Fotos. slot bestimmt die Größe im Raster:
 *                   "gross" (2 Reihen hoch, breite Spalte),
 *                   "hoch"  (2 Reihen hoch), "breit" (2 Spalten breit),
 *                   "normal"
 *          Tipp: Mit 4 Fotos: gross, normal, normal, breit.
 *                Mit 6 Fotos: gross, normal, hoch, normal, breit, normal.
 */

export const photoPairs = [
  {
    name: "Schwarz-Weiß",
    before: "assets/img/fotografie/paar-schwarzweiss-vorher.jpg",
    after: "assets/img/fotografie/paar-schwarzweiss-nachher.jpg",
    aperture: "f/8",
    shutter: "1/60 s",
    iso: "6400",
    focal: "27 mm",
    description: "Vorher und nachher: Porträt vor dem Greenscreen und fertig bearbeitet in kühlem Schwarz-Weiß vor grauer Wand. Antippen wechselt die Ansicht."
  },
  {
    name: "Mandala",
    before: "assets/img/fotografie/paar-mandala-vorher.jpg",
    after: "assets/img/fotografie/paar-mandala-nachher.jpg",
    aperture: "f/7.8",
    shutter: "1/2125 s",
    iso: "5000",
    focal: "27 mm",
    description: "Vorher und nachher: Porträt vor dem Greenscreen und fertig bearbeitet vor heller Wand mit goldenem Mandala. Antippen wechselt die Ansicht."
  },
  {
    name: "Blau",
    before: "assets/img/fotografie/paar-blau-vorher.jpg",
    after: "assets/img/fotografie/paar-blau-nachher.jpg",
    aperture: "f/7.8",
    shutter: "1/2125 s",
    iso: "5000",
    focal: "27 mm",
    description: "Vorher und nachher: Nahaufnahme mit pinkem Tuch vor dem Greenscreen und fertig bearbeitet vor tiefblauer Textur. Antippen wechselt die Ansicht."
  }
];

export const galleryGroups = [
  {
    title: "Porträts",
    learned: [
      "Der richtige Gesichtsausdruck entsteht nicht auf Kommando.",
      "Licht macht oft den größten Unterschied.",
      "Weniger Posen wirken häufig natürlicher."
    ],
    photos: [
      {
        src: "assets/img/fotografie/portraet-katze.jpg",
        title: "Mit Katze",
        exif: "f/8 · 1/60 s · ISO 6400 · 27 mm",
        alt: "Frau in schwarzem Oberteil sitzt vor einem warmen, hellen Hintergrund, neben ihr eine schwarze Katze.",
        width: 1400,
        height: 933,
        slot: "gross"
      },
      {
        src: "assets/img/fotografie/portraet-tuch.jpg",
        title: "Grünes Tuch",
        exif: "Canon EOS R6 Mark II · FH Hagenberg",
        alt: "Frau mit schwarzen Locken von hinten, ein hellgrünes Tuch im Haar, vor dem Greenscreen.",
        width: 780,
        height: 525,
        slot: "normal"
      },
      {
        src: "assets/img/fotografie/portraet-tuell.jpg",
        title: "Blauer Tüll",
        exif: "Canon EOS R6 Mark II · FH Hagenberg",
        alt: "Frau mit geschlossenen Augen, blauer Tüll um Kopf und Schultern, vor grünem Hintergrund.",
        width: 696,
        height: 965,
        slot: "hoch"
      },
      {
        src: "assets/img/fotografie/portraet-wald.jpg",
        title: "Im Wald",
        exif: "f/4 · 1/125 s · ISO 500 · 24 mm",
        alt: "Frau von hinten im sonnigen Wald, langes blondes Haar, Tattoo im Nacken.",
        width: 1400,
        height: 787,
        slot: "normal"
      },
      {
        src: "assets/img/fotografie/portraet-blaetter.jpg",
        title: "Zwischen Blättern",
        exif: "Canon EOS R6 Mark II · Hagenberg",
        alt: "Nahaufnahme: Eine Frau schaut zwischen grünen Blättern hindurch, die sie mit der Hand zur Seite hält.",
        width: 1151,
        height: 749,
        slot: "breit",
        position: "50% 40%"
      },
      {
        src: "assets/img/fotografie/portraet-bewegung.jpg",
        title: "Bewegung",
        exif: "f/4 · 1/160 s · ISO 1250 · 24 mm",
        alt: "Person vor weißer Wand wirft ein gelbes Tuch in die Luft.",
        width: 1400,
        height: 715,
        slot: "normal"
      }
    ]
  },
  {
    title: "Natur",
    learned: [
      "Die schönsten Motive entdeckt man oft erst beim genauen Hinsehen.",
      "Ein kleiner Perspektivwechsel kann ein Bild komplett verändern."
    ],
    photos: [
      {
        src: "assets/img/fotografie/natur-fingerhut.jpg",
        title: "Fingerhut",
        exif: "f/7.1 · 1/320 s · ISO 100 · 105 mm",
        alt: "Lila Fingerhut-Blüte vor einem unscharfen Felsen.",
        width: 1400,
        height: 933,
        slot: "gross"
      },
      {
        src: "assets/img/fotografie/natur-tanne.jpg",
        title: "Tannenzweig",
        exif: "f/5.6 · 1/25 s · ISO 100 · 57 mm",
        alt: "Frischer Tannenzweig mit hellgrünen Spitzen vor dunklem Hintergrund.",
        width: 1400,
        height: 658,
        slot: "normal"
      },
      {
        src: "assets/img/fotografie/natur-wiese.jpg",
        title: "Wiesenblumen",
        exif: "f/5.6 · 1/25 s · ISO 100 · 57 mm",
        alt: "Drei weiße Wiesenblumen mit gelber Mitte am schattigen Waldboden.",
        width: 1400,
        height: 933,
        slot: "normal"
      },
      {
        src: "assets/img/fotografie/natur-bluete.jpg",
        title: "Im Gegenlicht",
        exif: "f/11 · 1/80 s · ISO 100 · 105 mm",
        alt: "Weiße Blüte mit Knospen in einer Hand, weich im Gegenlicht.",
        width: 1400,
        height: 933,
        slot: "breit"
      }
    ]
  }
];
