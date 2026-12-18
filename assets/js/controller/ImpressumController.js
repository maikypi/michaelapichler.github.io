/*
 * CONTROLLER: ImpressumController
 * ---------------------------------------------------------------
 * Öffnet und schließt das Impressum-Fenster (<dialog>).
 * Schließen geht mit dem Button, mit Esc oder mit Klick daneben.
 */
export class ImpressumController {

    constructor() {
        this.dialog = document.getElementById("impressum");
    }

    init() {
        if (!this.dialog) return;
        document.querySelectorAll("[data-open-impressum]").forEach((button) =>
            button.addEventListener("click", () => this.dialog.showModal()));
        this.dialog.querySelectorAll("[data-close-impressum]").forEach((button) =>
            button.addEventListener("click", () => this.dialog.close()));
        // Klick auf den abgedunkelten Hintergrund schließt ebenfalls
        this.dialog.addEventListener("click", (event) => {
            if (event.target === this.dialog) this.dialog.close();
        });
    }
}
