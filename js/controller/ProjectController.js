/*
 * CONTROLLER: ProjectController
 * ---------------------------------------------------------------
 * Verbindet Model und View für die Projekte:
 *  1. holt die Projekte aus dem Model
 *  2. lässt die View die Karten zeichnen
 *  3. öffnet beim Klick auf eine Karte die Detailansicht
 */

export class ProjectController {

    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.lastClickedCard = null;   // damit der Fokus nach dem Schließen zurückspringt
    }

    init() {
        // 1. + 2. Karten anzeigen
        this.view.renderMainProjects(this.model.getMainProjects());
        this.view.renderCodingProjects(this.model.getCodingProjects());

        // 3. Klicks auf Karten abfangen.
        //    Statt jede Karte einzeln anzumelden, hören wir auf den ganzen
        //    Bereich und schauen, welche Karte geklickt wurde
        //    („Event Delegation“).
        //    Das gilt für alle drei Abschnitte: Einblick, Projekte und Coding.
        document.querySelectorAll("#einblick, #projekte, #coding").forEach((section) => {
            section.addEventListener("click", (event) => {
                // event.target = das Element, das genau angeklickt wurde (z. B. ein Bild in der Karte).
                // closest(...) sucht von dort nach oben das nächste Element mit data-project-id,
                // also die Karte selbst. Wurde neben eine Karte geklickt, kommt null zurück.
                const card = event.target.closest("[data-project-id]");
                if (!card) return;
                // preventDefault() verhindert, dass der Link die Adresse ändert und die Seite springt.
                event.preventDefault();
                this.lastClickedCard = card;
                // dataset.projectId liest das HTML-Attribut data-project-id="…" der Karte.
                this.openProject(card.dataset.projectId);
            });
        });

        // Schließen: × , Klick auf den dunklen Hintergrund, oder Esc (macht der Browser)
        const dialog = this.view.dialog;
        dialog.querySelector(".case__close").addEventListener("click", () => this.view.closeDetail());
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) this.view.closeDetail();   // Klick neben das Fenster
        });
        dialog.addEventListener("close", () => {
            this.view.afterClose();
            // ?. heißt: nur ausführen, wenn lastClickedCard nicht leer ist (sonst gäbe es einen Fehler).
            // Der Fokus springt zurück zur Karte – wichtig für Menschen, die mit der Tastatur navigieren.
            this.lastClickedCard?.focus();
        });
    }

    /** Typischer MVC-Ablauf: Controller fragt das Model → gibt das Ergebnis an die View */
    openProject(id) {
        const project = this.model.getProjectById(id);
        if (project) this.view.openDetail(project);
    }
}
