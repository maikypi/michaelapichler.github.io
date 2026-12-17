/*
 * MODEL: PhotoModel
 * ---------------------------------------------------------------
 * Verwaltet die Fotos für den Bereich „Fotografie“:
 *  - die Vorher-Nachher-Paare der Dunkelkammer
 *  - die Galerie (Porträts, Natur)
 *
 * Außerdem merkt sich das Model, welches Paar gerade ausgewählt ist
 * und ob das Foto „entwickelt“ (Nachher) angezeigt wird.
 * Das nennt man den ZUSTAND (englisch: state).
 */

import { photoPairs, galleryGroups } from "../daten/fotografie.js?v=20261219e";

export class PhotoModel {

    constructor() {
        this.pairs = [...photoPairs];
        this.groups = [...galleryGroups];

        // Zustand
        this.activeIndex = 0;     // welches Paar ist ausgewählt? (0 = erstes)
        this.developed = false;   // wird gerade das Nachher-Bild gezeigt?
        this.pinned = false;      // wurde per Klick festgehalten?
    }

    getPairs() {
        return this.pairs;
    }

    getActivePair() {
        return this.pairs[this.activeIndex];
    }

    /** Ein anderes Paar auswählen. Danach wieder „Vorher“ anzeigen. */
    // Wechselt man das Foto, beginnt man wieder beim unbearbeiteten „Vorher“-Bild.
    selectPair(index) {
        this.activeIndex = index;
        this.developed = false;
        this.pinned = false;
    }

    setDeveloped(isDeveloped) {
        this.developed = isDeveloped;
    }

    getGroups() {
        return this.groups;
    }

    /** Ein Galerie-Foto über Gruppe und Position finden */
    getPhoto(groupIndex, photoIndex) {
        return this.groups[groupIndex].photos[photoIndex];
    }
}
