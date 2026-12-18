# Code-Erklärung – Portfolio Michaela Pichler

Diese Datei erklärt, **was im Code passiert** – in der Reihenfolge, in der es passiert.
Sie ist als Spickzettel für die Präsentation gedacht.

---

## 1. Die Idee in einem Satz

Die Website trennt **Inhalte**, **Aussehen** und **Verhalten**:
HTML ist das Gerüst, CSS das Aussehen, und JavaScript füllt die Seite mit den Projekten, Fotos und dem Werdegang – aufgeteilt nach dem **MVC-Prinzip**.

| Was | Wo | Aufgabe |
|---|---|---|
| Gerüst | `index.html` | Alle Abschnitte. Manche sind leer und werden von JavaScript gefüllt (z. B. `<div id="project-list">`). |
| Aussehen | `css/` | Farben, Schriften, Layout, Animationen. Aufgeteilt nach Bereichen (Hero, Projekte, Fotografie …). |
| Inhalte | `js/daten/` | Alle Texte und Bilder als JavaScript-Listen. |
| **M**odel | `js/model/` | Verwaltet die Daten und beantwortet Fragen: „Welche Projekte gibt es?“ |
| **V**iew | `js/view/` | Baut aus den Daten HTML und zeigt es an. |
| **C**ontroller | `js/controller/` | Reagiert auf Klicks, Hovern und Tippen und sagt Model und View, was zu tun ist. |

---

## 2. Was passiert, wenn die Seite lädt?

**Schritt 1 – `index.html` lädt das JavaScript**

```html
<script type="module" src="js/main.js"></script>
```
`type="module"` erlaubt `import` und `export` zwischen den Dateien.
Darum muss die Seite über einen Server laufen (in WebStorm automatisch).

**Schritt 2 – `main.js` baut alles zusammen**

```js
const projectController = new ProjectController(new ProjectModel(), new ProjectView());
projectController.init();
```
In einer Zeile entstehen Model, View und Controller. Der Controller bekommt Model und View „in die Hand“.

**Schritt 3 – der Controller holt Daten und gibt sie der View**

```js
// ProjectController.js
this.view.renderMainProjects(this.model.getMainProjects());
```
- `getMainProjects()` (Model) filtert aus allen Projekten die großen heraus.
- `renderMainProjects()` (View) macht daraus HTML-Karten.

**Schritt 4 – die View schreibt HTML in die Seite**

```js
// ProjectView.js
this.mainList.innerHTML = projects.map((project) => this.cardTemplate(project)).join("");
```
`map` macht aus jedem Projekt eine Karte, `join("")` klebt alle Karten zusammen, `innerHTML` setzt sie in die Seite.

**Schritt 5 – der Controller meldet die Klicks an**

Danach wartet die Seite auf die Besucherin.

---

## 3. Beispiel: Klick auf eine Projektkarte

Das ist der beste Ablauf, um MVC zu zeigen, weil alle drei Teile vorkommen.

```
Klick auf „TaskZilla“
   │
   ▼
CONTROLLER  ProjectController  → merkt den Klick, liest die id "taskzilla"
   │
   ▼
MODEL       ProjectModel.getProjectById("taskzilla")  → liefert alle Daten zu TaskZilla
   │
   ▼
VIEW        ProjectView.openDetail(projekt)  → baut die Detailansicht und öffnet das Fenster
```

Im Code sieht das so aus:

```js
// 1. CONTROLLER: Klick abfangen
section.addEventListener("click", (event) => {
    const card = event.target.closest("[data-project-id]");   // welche Karte?
    if (!card) return;                                         // daneben geklickt → nichts tun
    this.openProject(card.dataset.projectId);                  // z. B. "taskzilla"
});

// 2. CONTROLLER fragt das MODEL, gibt das Ergebnis an die VIEW
openProject(id) {
    const project = this.model.getProjectById(id);
    if (project) this.view.openDetail(project);
}

// 3. MODEL: Projekt suchen
getProjectById(id) {
    return this.projects.find((project) => project.id === id);
}

// 4. VIEW: Fenster füllen und öffnen
this.dialogContent.innerHTML = `…HTML mit Titel, Fakten, Abschnitten…`;
this.dialog.showModal();
```

**Event Delegation:** Statt jede der neun Karten einzeln anzumelden, hört der Controller auf den ganzen Bereich und prüft mit `closest()`, welche Karte gemeint war. Kommt ein neues Projekt dazu, funktioniert der Klick automatisch.

---

## 4. Beispiel: die Dunkelkammer (Fotografie)

Hier zeigt sich ein zweiter Teil des Models: der **Zustand** (englisch *state*).
Das `PhotoModel` merkt sich, welches Foto ausgewählt ist und ob es gerade „entwickelt“ ist.

```js
// PhotoModel.js
this.activeIndex = 0;     // welches Foto?
this.developed = false;   // Vorher oder Nachher?
this.pinned = false;      // per Klick festgehalten?
```

Fährt man mit der Maus darüber:

```js
// PhotoController.js
develop(isDeveloped) {
    this.model.setDeveloped(isDeveloped);   // 1. Zustand im Model ändern
    this.view.setDeveloped(isDeveloped);    // 2. View zeigt den neuen Zustand
}
```
Die View setzt nur die CSS-Klasse `is-developed`. Das weiche Überblenden macht das CSS.

---

## 5. Die Lotusblüte (Hero)

Die Blüte braucht keine Daten – darum gibt es nur **View + Controller**, kein Model.

- Der **Controller** erkennt, ob Maus, Finger oder Tastatur benutzt wird (`event.pointerType`).
- Die **View** setzt die Position, an der die Farbe startet (`--x`, `--y`), und die Klasse `is-bloom`.
- Das **CSS** (`css/03-hero.css`) lässt die Farbe von diesem Punkt aus aufblühen.

So funktioniert es für alle: Maus (Hovern), Handy (Tippen und Wischen) und Tastatur (Tab).

---

## 5b. Die Lotusblüte beim Kontakt

Über „Lass uns gemeinsam etwas gestalten“ stehen drei Lotusblüten nebeneinander: Knospe, offene Blüte, erblühte Blüte. Das ist reines HTML und CSS (`.lotus-reihe` in `css/06-about-werdegang.css`) und steht für die Entwicklung vom Anfang bis zum Ziel – passend zur Bewerbung. Im Portfolio-PDF wächst dieselbe Blüte über drei Seiten.

---

## 6. Warum MVC? (für die Präsentation)

1. **Übersicht:** Jede Datei hat genau eine Aufgabe. Wer etwas am Aussehen ändern will, schaut in die View, nicht in die Daten.
2. **Inhalte ohne Programmieren ändern:** Ein neues Projekt ist nur ein neuer Eintrag in `js/daten/projekte.js`. Karte und Detailansicht entstehen automatisch.
3. **Wiederverwendbar:** Dieselbe View baut die großen Projekte **und** die Coding-Übungen.
4. **Weniger Fehler:** Model und View kennen sich nicht. Ändert man das eine, geht das andere nicht kaputt.

---

## 7. Sprechtext (ca. 2 Minuten)

> Meine Portfolio-Website habe ich mit HTML, CSS und JavaScript gebaut, ohne Framework.
> Den JavaScript-Teil habe ich nach dem MVC-Prinzip aufgeteilt.
>
> Das **Model** verwaltet die Daten, also meine Projekte, Fotos und den Werdegang.
> Die **View** macht daraus HTML und zeigt es an.
> Der **Controller** reagiert auf das, was die Besucherin tut, zum Beispiel einen Klick.
>
> Ein Beispiel: Wenn man auf die Karte von TaskZilla klickt, merkt das der Controller und liest die id der Karte.
> Er fragt das Model nach dem Projekt mit dieser id und gibt es an die View weiter.
> Die View baut die Detailansicht und öffnet sie in einem Dialog-Fenster.
>
> Der Vorteil: Alle Texte stehen in einer eigenen Datei.
> Wenn ich ein neues Projekt hinzufügen will, schreibe ich nur einen neuen Eintrag. Die Karte und die Detailansicht entstehen automatisch.
>
> Außerdem war mir Barrierefreiheit wichtig: Alles funktioniert mit Maus, Touch und Tastatur, und Bilder haben Alternativtexte.

---

## 8. Mögliche Fragen – und Antworten

**Warum kein Framework wie React?**
Ich wollte verstehen, wie es ohne funktioniert. Für eine Seite dieser Größe reicht reines JavaScript, und sie lädt schneller.

**Warum kennen sich Model und View nicht?**
Damit man eines ändern kann, ohne das andere anzufassen. Nur der Controller verbindet die beiden.

**Warum gibt es für den Werdegang keinen Controller?**
Weil dort nichts passiert, wenn man klickt. Die Daten werden einmal angezeigt – dafür reichen Model und View (siehe `main.js`).

**Was macht `escapeHtml`?**
Es wandelt Zeichen wie `<` in sicheren Text um, bevor sie ins HTML kommen. So kann kein Text versehentlich als Code ausgeführt werden.

**Warum funktioniert die Seite nicht per Doppelklick auf `index.html`?**
Weil JavaScript-Module (`import`/`export`) aus Sicherheitsgründen nur über einen Webserver laden. WebStorm startet diesen automatisch.

**Wie hast du die Schriften eingebunden?**
Die Schriftdateien liegen im Projekt (`assets/fonts`) und werden mit `@font-face` geladen – nicht von Google. So werden keine Daten an Google übertragen (DSGVO).

---

## 9. Wo finde ich was? (Kurzübersicht)

| Ich will zeigen … | Datei | Stelle |
|---|---|---|
| wie alles startet | `js/main.js` | ganze Datei (kurz) |
| wie Daten gefiltert werden | `js/model/ProjectModel.js` | `getMainProjects()` |
| wie aus Daten HTML wird | `js/view/ProjectView.js` | `cardTemplate()` |
| wie ein Klick verarbeitet wird | `js/controller/ProjectController.js` | `init()` und `openProject()` |
| wie ein Zustand gespeichert wird | `js/model/PhotoModel.js` | `developed`, `pinned` |
| wie die Blüte aufblüht | `js/controller/HeroController.js` + `css/03-hero.css` | `pointerenter` / `.is-bloom` |
| wo die Farben stehen | `css/01-variablen.css` | `:root` |
