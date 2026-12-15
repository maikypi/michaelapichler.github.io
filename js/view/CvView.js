/*
 * VIEW: CvView
 * ---------------------------------------------------------------
 * Baut die zwei Spalten des Werdegangs (Ausbildung, Berufserfahrung)
 * als Zeitleiste auf.
 */

import { escapeHtml } from "./helpers.js?v=20261215k";

export class CvView {

    constructor() {
        // querySelector sucht im HTML das erste Element mit dieser id (# = id, . = Klasse).
        this.container = document.querySelector("#cv-columns");
    }

    render(columns) {
        // So funktioniert das Bauen von HTML aus Daten (kommt in allen Views vor):
        //  - columns.map(...)  macht aus JEDER Spalte ein Stück HTML-Text
        //  - `...`             Template-String: Text, in den man mit ${ } Werte einsetzt
        //  - .join("")         klebt alle Stücke zu einem langen Text zusammen
        //  - innerHTML = ...   schreibt diesen Text als HTML in die Seite
        // entry.current ? "A" : "B" heißt: Wenn current wahr ist → "A", sonst → "B".
        this.container.innerHTML = columns.map((column) => `
            <div class="cv__col">
                <h3 class="cv__title">${escapeHtml(column.title)}</h3>
                <ol class="timeline">
                    ${column.entries.map((entry) => `
                        <li class="timeline__item${entry.current ? " timeline__item--now" : ""}">
                            <span class="timeline__year">${escapeHtml(entry.when)}</span>
                            <strong>${escapeHtml(entry.title)}</strong>
                            <span>${escapeHtml(entry.place)}</span>
                        </li>`).join("")}
                </ol>
            </div>`).join("");
    }
}
