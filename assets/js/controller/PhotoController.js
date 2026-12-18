/*
 * CONTROLLER: PhotoController
 * ---------------------------------------------------------------
 * Steuert den Bereich „Fotografie“:
 *  - Dunkelkammer: Hovern (Maus) entwickelt das Foto, Klicken hält
 *    den Zustand fest. Auf dem Handy wechselt Antippen.
 *  - Auswahl-Knöpfe: wechseln das Fotopaar.
 *  - Galerie: Klick auf ein Foto öffnet die große Ansicht.
 */

export class PhotoController {

    constructor(model, view) {
        this.model = model;
        this.view = view;
    }

    init() {
        // Anfangszustand anzeigen
        this.view.renderPicker(this.model.getPairs(), this.model.activeIndex);
        this.view.renderGallery(this.model.getGroups());
        this.view.setDeveloped(false);

        this.initDarkroom();
        this.initPicker();
        this.initGallery();
    }

    /* ---------- Dunkelkammer ---------- */
    initDarkroom() {
        const darkroom = this.view.darkroom;

        darkroom.addEventListener("pointerenter", (event) => {
            if (event.pointerType === "mouse" && !this.model.pinned) this.develop(true);
        });
        darkroom.addEventListener("pointerleave", (event) => {
            if (event.pointerType === "mouse" && !this.model.pinned) this.develop(false);
        });
        // Klick / Tippen / Enter: umschalten und festhalten
        darkroom.addEventListener("click", () => {
            // ! heißt „nicht“, || heißt „oder“.
            // Einschalten, wenn das Foto noch nicht entwickelt ODER noch nicht festgehalten ist.
            // Sonst (entwickelt UND festgehalten) → wieder ausschalten.
            const turnOn = !this.model.developed || !this.model.pinned;
            this.model.pinned = turnOn;
            this.develop(turnOn);
        });
    }

    /** Zuerst den Zustand im Model ändern, dann die View aktualisieren – so bleiben beide gleich */
    develop(isDeveloped) {
        this.model.setDeveloped(isDeveloped);
        this.view.setDeveloped(isDeveloped);
    }

    /* ---------- Auswahl der Fotopaare ---------- */
    initPicker() {
        this.view.picker.addEventListener("click", (event) => {
            const button = event.target.closest("[data-pair-index]");
            if (!button) return;
            // Attribute aus dem HTML sind immer Text. Number() macht daraus eine Zahl.
            const index = Number(button.dataset.pairIndex);
            if (index === this.model.activeIndex) return;

            this.model.selectPair(index);
            this.view.setDeveloped(false);
            this.view.showPair(this.model.getActivePair(), index);
        });
    }

    /* ---------- Galerie + Lightbox ---------- */
    initGallery() {
        let lastShot = null;

        this.view.gallery.addEventListener("click", (event) => {
            const shot = event.target.closest(".shot");
            if (!shot) return;
            lastShot = shot;
            const photo = this.model.getPhoto(Number(shot.dataset.group), Number(shot.dataset.photo));
            this.view.openLightbox(photo);
        });

        const lightbox = this.view.lightbox;
        lightbox.querySelector(".lightbox__close").addEventListener("click", () => this.view.closeLightbox());
        lightbox.addEventListener("click", (event) => {
            if (event.target === lightbox) this.view.closeLightbox();
        });
        lightbox.addEventListener("close", () => {
            this.view.afterLightboxClose();
            lastShot?.focus();
        });
    }
}
