# Portfolio Michaela Pichler

Persönliche Portfolio-Website, gebaut mit **HTML, CSS und JavaScript** nach dem **MVC-Prinzip**.
Keine Frameworks, keine Installation nötig. Die drei Schriften (Bricolage Grotesque, DM Sans, JetBrains Mono) liegen im Projekt – es werden keine Daten an Google Fonts übertragen.

> 📖 **Für die Präsentation:** In `CODE-ERKLAERUNG.md` steht Schritt für Schritt, was beim Laden der Seite und bei einem Klick im Code passiert – mit Sprechtext und möglichen Fragen.

---

## 1. Projekt in WebStorm starten

1. WebStorm öffnen → **File → Open…** → den Ordner `portfolio-michaela` auswählen.
2. Im Projektbaum links mit Rechtsklick auf `index.html` → **Open In → Browser** (oder oben rechts im Editor auf ein Browser-Symbol klicken).
3. Die Seite öffnet sich unter einer Adresse wie `http://localhost:63342/...`.

> ⚠️ **Wichtig:** Die Datei `index.html` **nicht** per Doppelklick im Explorer öffnen.
> Das JavaScript ist in Module aufgeteilt (`import` / `export`). Module funktionieren nur über einen
> Webserver – den bringt WebStorm automatisch mit. Per Doppelklick bleibt die Seite ohne Projekte und Fotos.

---

## Online stellen mit GitHub Pages

Die Seite ist eine reine HTML/CSS/JS-Seite – GitHub Pages kann sie direkt anzeigen, ohne Build-Schritt.

1. Auf github.com ein neues Repository anlegen, z. B. `portfolio` (Public).
2. Den Inhalt dieses Ordners hochladen – `index.html` muss ganz oben liegen, nicht in einem Unterordner.
3. Im Repository: **Settings → Pages → Branch: `main`, Ordner `/ (root)` → Save**.
4. Nach 1–2 Minuten ist die Seite online unter `https://DEIN-NAME.github.io/portfolio/`.

Wichtig: GitHub unterscheidet Groß- und Kleinschreibung in Dateinamen. `Bild.jpg` und `bild.jpg` sind zwei verschiedene Dateien.

---

## 2. Ordnerstruktur

```
portfolio-michaela/
│
├── index.html                  ← das Gerüst der Seite (alle Abschnitte)
├── README.md                   ← diese Anleitung
├── CODE-ERKLAERUNG.md          ← der Code erklärt, für die Präsentation
│
├── css/                        ← AUSSEHEN
│   ├── main.css                ← lädt alle anderen CSS-Dateien
│   ├── 00-schriften.css        ← bindet die drei Schriften aus assets/fonts ein (Bricolage Grotesque, DM Sans, JetBrains Mono)
│   ├── 01-variablen.css        ← Farben, Schriften, Zeiten  ← hier Farben ändern
│   ├── 02-basis.css            ← Grundlagen: Seite, Buttons, Abschnitte, Tags
│   ├── 03-hero.css             ← Startbereich mit Lotusblüte
│   ├── 04-projekte.css         ← Projektkarten und Coding-Übungen
│   ├── 05-fotografie.css       ← Dunkelkammer und Galerie
│   ├── 06-about-werdegang.css  ← About und Zeitleiste
│   ├── 07-kontakt.css          ← Kontakt und Footer
│   ├── 08-dialoge.css          ← Detailansicht und Foto-Großansicht
│   └── 09-responsive.css       ← Anpassungen für Tablet und Handy
│
├── js/                         ← VERHALTEN
│   ├── main.js                 ← Startpunkt: verbindet Model, View und Controller
│   │
│   ├── daten/                  ← INHALTE  ← hier Texte und Bilder ändern
│   │   ├── projekte.js         ← alle Projekte inkl. Detailansicht
│   │   ├── fotografie.js       ← Vorher-Nachher-Paare und Galerie
│   │   └── werdegang.js        ← Ausbildung und Berufserfahrung
│   │
│   ├── model/                  ← M: verwaltet die Daten
│   │   ├── ProjectModel.js
│   │   ├── PhotoModel.js
│   │   └── CvModel.js
│   │
│   ├── view/                   ← V: baut HTML und zeigt es an
│   │   ├── helpers.js          ← kleine Hilfsfunktionen (z. B. escapeHtml, Icons)
│   │   ├── HeroView.js
│   │   ├── ProjectView.js
│   │   ├── PhotoView.js
│   │   └── CvView.js
│   │
│   └── controller/             ← C: reagiert auf Klicks, Hovern, Tippen
│       ├── HeroController.js
│       ├── ProjectController.js
│       └── PhotoController.js
│
└── assets/
    ├── img/
    │   ├── person/             ← Porträt (Startbereich) und About-Foto
    │   ├── projekte/           ← Bilder zu den Projekten
    │   ├── fotografie/         ← Vorher-Nachher-Paare und Galerie
    │   └── deko/               ← Lotusblüte in drei Stufen (Knospe, offen, erblüht)
    └── fonts/                  ← Schriften: DM Serif Display, Source Serif 4 und Doto (frei nutzbar, OFL-Lizenz)
```

---

## 3. Was bedeutet MVC?

MVC teilt den Code in drei Rollen auf. Jede Datei hat **eine** Aufgabe – so findet man sich schneller zurecht.

| Teil | Frage, die er beantwortet | Beispiel hier |
|---|---|---|
| **Model** | *Welche Daten gibt es?* | `ProjectModel.getCodingProjects()` liefert alle Coding-Übungen |
| **View** | *Wie sieht es aus?* | `ProjectView.renderCodingProjects()` baut daraus die Karten |
| **Controller** | *Was passiert bei einer Aktion?* | `ProjectController` öffnet beim Klick die Detailansicht |

So hängen sie zusammen:

```
   Besucherin klickt auf eine Karte
                │
                ▼
        ┌──────────────┐   fragt nach Daten   ┌─────────┐
        │  CONTROLLER  │ ───────────────────▶ │  MODEL  │
        │              │ ◀─────────────────── │         │
        └──────────────┘    gibt Projekt      └─────────┘
                │
                │ „zeig dieses Projekt an“
                ▼
           ┌────────┐
           │  VIEW  │ ──▶ schreibt HTML in die Seite
           └────────┘
```

**Regel:** Model und View kennen sich **nicht**. Nur der Controller spricht mit beiden.
`main.js` erzeugt am Anfang alle drei und gibt Model und View an den Controller weiter.

---

## 4. Häufige Aufgaben

### Einen Text ändern
- **Projekte, Coding-Übungen, Detailansichten:** `js/daten/projekte.js`
- **Fotos, Aufnahmedaten, Galerie:** `js/daten/fotografie.js`
- **Werdegang:** `js/daten/werdegang.js`
- **Startbereich, About, Kontakt:** direkt in `index.html` (dort mit Kommentaren markiert)

### Ein neues Projekt hinzufügen
In `js/daten/projekte.js` ein neues Objekt in die Liste einfügen, z. B.:

```js
{
  id: "mein-projekt",                 // ohne Leerzeichen, wird zu #projekt-mein-projekt
  group: "coding",                    // "main" oder "coding"
  featured: false,
  title: "Mein Projekt",
  year: "FH",
  kind: "Coding-Übung · JavaScript",
  badge: null,
  teaser: "Ein kurzer Satz für die Karte.",
  tags: ["JavaScript", "CSS"],
  image: {
    src: "assets/img/projekte/mein-projekt.jpg",
    alt: "Beschreibung des Bildes für Screenreader",
    width: 1600,
    height: 900
  },
  detail: {
    lead: "Einleitung für die Detailansicht.",
    facts: [
      { label: "Art", value: "Programmier-Übung an der FH" },
      { label: "Technik", value: "HTML, CSS, JavaScript" },
      { label: "Dauer", value: "2 Wochen" },
      { label: "Extra", value: "…" }
    ],
    blocks: [
      { type: "text", title: "So funktioniert es", list: ["Punkt 1", "Punkt 2"] },
      { type: "text", title: "Was ich gelernt habe", paragraphs: ["Ein Absatz."] }
    ]
  }
},
```
Das Bild in `assets/img/projekte/` ablegen – fertig. Karte **und** Detailansicht entstehen automatisch.

### Ein Foto zur Galerie hinzufügen
In `js/daten/fotografie.js` bei der passenden Gruppe ein Foto ergänzen.
Mit `slot` legst du die Größe fest: `"gross"`, `"hoch"`, `"breit"` oder `"normal"`.

### Farben ändern
Nur in `css/01-variablen.css` die Werte bei `:root` anpassen.
Die Blütenfarben stehen in `css/03-hero.css` bei `.hero.is-bloom .lotus--color`.


---

## 5. Kleines Wörterbuch

| Begriff | Bedeutung |
|---|---|
| **Modul** (`import` / `export`) | Eine JS-Datei gibt mit `export` etwas frei, eine andere holt es mit `import`. |
| **Klasse** (`class`) | Bauplan für ein Objekt, z. B. `new ProjectModel()`. |
| **Template String** | Text in \` Backticks \`, in den man mit `${…}` Werte einsetzen kann – so bauen die Views HTML. |
| **Event** | Ein Ereignis wie `click` oder `pointerenter`, auf das man mit `addEventListener` reagiert. |
| **Event Delegation** | Statt jede Karte einzeln: auf den ganzen Bereich hören und mit `closest()` prüfen, was geklickt wurde. |
| **`<dialog>`** | HTML-Element für Fenster über der Seite; öffnet mit `showModal()`, schließt mit `close()` oder Esc. |
| **CSS-Variable** | `--primary: #2F6B4F;` festlegen, mit `var(--primary)` verwenden. |
| **BEM** (`.project__title`, `.project--featured`) | Namensregel für Klassen: `Block__Element--Variante`. |
| **`.map()` + `.join("")`** | Macht aus jedem Eintrag einer Liste ein Stück HTML und klebt alles zu einem Text zusammen. |
| **`? :`** (Ternär-Operator) | Kurzes Wenn-Dann: `bedingung ? "ja" : "nein"`. |
| **`?.`** (Optional Chaining) | Führt etwas nur aus, wenn der Wert nicht leer ist – verhindert Fehler. |
| **`data-…`-Attribut** | Eigene Infos im HTML, z. B. `data-project-id="taskzilla"`; in JS über `element.dataset` lesbar. |
