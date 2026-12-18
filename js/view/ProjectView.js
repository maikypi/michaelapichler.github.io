/*
 * VIEW: ProjectView
 * ---------------------------------------------------------------
 * Die View ist für das AUSSEHEN zuständig: Sie baut aus den Daten
 * HTML und schreibt es in die Seite. Sie entscheidet aber nicht,
 * WANN etwas passiert – das macht der Controller.
 *
 * Diese View kümmert sich um:
 *  - die Projektkarten (große Projekte und Coding-Übungen)
 *  - die Detailansicht im Dialog-Fenster
 */

import { escapeHtml, icons } from "./helpers.js?v=20261221a";

export class ProjectView {

    constructor() {
        // Die Stellen im HTML, in die wir schreiben (siehe index.html)
        this.mainList = document.querySelector("#project-list");
        this.codingList = document.querySelector("#coding-list");
        this.dialog = document.querySelector("#project-dialog");
        this.dialogContent = this.dialog.querySelector(".case__content");
    }

    /* ---------- Karten ---------- */

    /** Alle großen Projekte als Karten anzeigen */
    renderMainProjects(projects) {
        this.mainList.innerHTML = projects.map((project) => this.cardTemplate(project)).join("");
    }

    /** Alle Coding-Übungen als Karten anzeigen */
    renderCodingProjects(projects) {
        this.codingList.innerHTML = projects.map((project) => this.cardTemplate(project)).join("");
    }

    /** HTML für EINE Karte */
    cardTemplate(project) {
        // Die CSS-Klassen der Karte sammeln wir in einer Liste
        // und fügen sie unten mit join(" ") zu "project project--featured" zusammen.
        const classes = ["project"];
        if (project.featured) classes.push("project--featured");
        if (project.group === "coding") classes.push("project--code");

        return `
            <article class="${classes.join(" ")}">
                <a class="project__link" href="#projekt-${project.id}" data-project-id="${project.id}">
                    ${this.mediaTemplate(project)}
                    <div class="project__body">
                        <!-- Gibt es ein Abzeichen? Dann zeigen, sonst leerer Text "" -->
                        ${project.badge ? `<span class="project__badge">${icons.heart}${escapeHtml(project.badge)}</span>` : ""}
                        ${this.metaTemplate(project)}
                        <h3 class="project__title">${escapeHtml(project.title)}</h3>
                        <p class="project__text">${escapeHtml(project.teaser)}</p>
                        <ul class="tags">${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>
                        <span class="project__more">Projekt ansehen ${icons.arrow}</span>
                    </div>
                </a>
            </article>`;
    }

    /** Bild der Karte – oder eine Chat-Vorschau (IO-Bot) bzw. Konsole (Python) */
    mediaTemplate(project) {
        // Je nachdem, was in den Daten steht, zeigt die Karte etwas anderes:
        // chat → Chat-Vorschau, terminal → Konsole, sonst → ein normales Bild.
        if (project.chat) {
            const chat = project.chat;
            return `
                <div class="project__media project__media--chat" aria-hidden="true">
                    <div class="chat">
                        <div class="chat__bar"><span class="chat__dot"></span>${escapeHtml(chat.title)}</div>
                        <p class="chat__msg chat__msg--user">${escapeHtml(chat.question)}</p>
                        <p class="chat__msg chat__msg--bot">${escapeHtml(chat.answer)}</p>
                        <div class="chat__chips">${chat.chips.map((chip) => `<span>${escapeHtml(chip)}</span>`).join("")}</div>
                    </div>
                </div>`;
        }
        if (project.terminal) {
            const lines = project.terminal.lines.map((line) => {
                const typed = line.input ? `<span class="terminal__input">${escapeHtml(line.input)}</span>` : "";
                const cls = line.success ? " terminal__line--success" : "";
                return `<span class="terminal__line${cls}">${escapeHtml(line.text)}${typed}</span>`;
            }).join("");
            return `
                <div class="project__media project__media--terminal" aria-hidden="true">
                    <div class="terminal">
                        <div class="terminal__bar"><span></span><span></span><span></span>${escapeHtml(project.terminal.title)}</div>
                        <pre class="terminal__body">${lines}</pre>
                    </div>
                </div>`;
        }
        const image = project.image;
        const position = image.position ? ` style="object-position: ${image.position}"` : "";
        // frame: true → Screenshot sitzt in einem dunkelgrünen Rahmen (z. B. echter Chat)
        const framed = image.frame ? " project__media--framed" : "";
        return `
            <div class="project__media${framed}">
                <img src="${image.src}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy"${position}>
            </div>`;
    }

    /** Kleine Zeile „2026 · Gruppenprojekt …“ */
    metaTemplate(project) {
        return `<p class="project__meta"><span class="project__year">${escapeHtml(project.year)}</span> ${escapeHtml(project.kind)}</p>`;
    }

    /* ---------- Detailansicht (Dialog) ---------- */

    /** Den Dialog mit dem Inhalt eines Projekts füllen und öffnen */
    openDetail(project) {
        const detail = project.detail;
        this.dialogContent.innerHTML = `
            <header class="case__head">
                ${this.metaTemplate(project)}
                <h2 class="case__title" id="case-title">${escapeHtml(project.title)}</h2>
                <p class="case__lead">${escapeHtml(detail.lead)}</p>
            </header>
            <dl class="case__facts">
                ${detail.facts.map((fact) => `<div><dt>${escapeHtml(fact.label)}</dt><dd>${escapeHtml(fact.value)}</dd></div>`).join("")}
            </dl>
            ${detail.blocks.map((block) => this.blockTemplate(block)).join("")}`;

        // showModal() öffnet das <dialog>-Element als Fenster über der Seite.
        // Der Browser übernimmt dabei: Esc schließt es, der Hintergrund wird abgedunkelt.
        this.dialog.showModal();
        this.dialog.querySelector(".case__inner").scrollTop = 0;
        this.dialog.querySelector(".case__inner").focus({ preventScroll: true });   // Fokus auf den Inhalt, damit kein Ring am X-Knopf erscheint
        document.documentElement.classList.add("dialog-open");   // Seite dahinter nicht scrollen
    }

    closeDetail() {
        this.dialog.close();
    }

    /** Nach dem Schließen: Scrollen der Seite wieder erlauben */
    afterClose() {
        document.documentElement.classList.remove("dialog-open");
    }

    /** HTML für einen Abschnitt der Detailansicht – je nach Typ */
    blockTemplate(block) {
        // switch prüft den Typ des Abschnitts und springt zum passenden „case“.
        // Jeder case gibt das HTML für genau diesen Typ zurück (Text, Bild, Code …).
        switch (block.type) {

            case "text": {
                const paragraphs = (block.paragraphs || []).map((text) => `<p>${escapeHtml(text)}</p>`).join("");
                const list = block.list ? `<ul class="case__list">${block.list.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : "";
                const todo = block.todo ? `<p class="case__todo">${escapeHtml(block.todo)}</p>` : "";
                return `<section class="case__block"><h3>${escapeHtml(block.title)}</h3>${paragraphs}${list}${todo}</section>`;
            }

            case "figure": {
                const image = block.image;
                const maxWidth = image.maxWidth ? ` style="max-width: ${image.maxWidth}px"` : "";
                return `
                    <figure class="case__fig">
                        ${image.link ? `<a href="${image.src}" target="_blank" rel="noopener">` : ""}
                        <img src="${image.src}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy"${maxWidth}>
                        ${image.link ? "</a>" : ""}
                        ${block.caption ? `<figcaption>${escapeHtml(block.caption)}</figcaption>` : ""}
                    </figure>`;
            }

            case "screens": {
                const variant = block.variant === "world" ? " store--world" : block.variant === "desktop" ? " store--desktop" : "";
                const images = block.images.map((image) =>
                    `<li><img src="${image.src}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy"></li>`).join("");
                return `
                    <figure class="case__fig">
                        <ul class="store${variant}" tabindex="0" aria-label="${escapeHtml(block.label)}">${images}</ul>
                        ${block.caption ? `<figcaption>${escapeHtml(block.caption)}</figcaption>` : ""}
                    </figure>`;
            }

            case "code":
                return `
                    <figure class="case__fig">
                        <h3 class="case__code-title">${escapeHtml(block.title)}</h3>
                        <pre class="case__code"><code>${escapeHtml(block.code)}</code></pre>
                        ${block.caption ? `<figcaption>${escapeHtml(block.caption)}</figcaption>` : ""}
                    </figure>`;

            case "stats":
                return `
                    <div class="case__stats">
                        ${block.items.map((item) => `
                            <div class="stat">
                                <span class="stat__value">${escapeHtml(item.value)}</span>
                                <span class="stat__label">${escapeHtml(item.label)}</span>
                                ${item.bar ? `<span class="stat__bar" aria-hidden="true"><span style="width: ${item.bar}%"></span></span>` : ""}
                                ${item.note ? `<span class="stat__note">${escapeHtml(item.note)}</span>` : ""}
                            </div>`).join("")}
                    </div>`;

            case "columns":
                return `
                    <div class="case__columns">
                        ${block.columns.map((column) => `
                            <section class="case__block case__column">
                                <h3>${escapeHtml(column.title)}</h3>
                                <ul class="case__list">${column.list.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
                            </section>`).join("")}
                    </div>`;

            case "persona": {
                // Persona-Karte: Bild links, Steckbrief rechts
                const facts = block.facts.map((f) => `<div><dt>${escapeHtml(f.label)}</dt><dd>${escapeHtml(f.value)}</dd></div>`).join("");
                return `
                    <section class="persona">
                        <img class="persona__bild" src="${block.image.src}" alt="${escapeHtml(block.image.alt)}" width="${block.image.width}" height="${block.image.height}" loading="lazy">
                        <div class="persona__text">
                            <p class="persona__label">${escapeHtml(block.label)}</p>
                            <h3 class="persona__name">${escapeHtml(block.name)}</h3>
                            <p class="persona__zitat">„${escapeHtml(block.quote)}“</p>
                            <dl class="persona__facts">${facts}</dl>
                        </div>
                    </section>`;
            }

            case "canvas": {
                // Business Model Canvas als echtes Raster: Felder sind Text, nicht Bild
                const feld = (f) => `
                    <section class="bmc__feld bmc__feld--${f.area} bmc__feld--${f.side}">
                        <h4>${escapeHtml(f.title)}</h4>
                        <ul>${f.items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
                    </section>`;
                return `
                    <figure class="case__fig">
                        <h3 class="bmc__titel">${escapeHtml(block.title)}</h3>
                        <div class="bmc">${block.fields.map(feld).join("")}</div>
                        ${block.caption ? `<figcaption>${escapeHtml(block.caption)}</figcaption>` : ""}
                    </figure>`;
            }

            case "note":
                return `<p class="case__note">${escapeHtml(block.text)}</p>`;

            default:
                return "";
        }
    }
}
