/*
 * MODEL: CvModel
 * ---------------------------------------------------------------
 * Liefert die Einträge für den Werdegang.
 * Die Texte stehen in js/daten/werdegang.js.
 */

import { cvColumns } from "../daten/werdegang.js?v=20261221a";

export class CvModel {

    constructor() {
        // Kopie der Daten aus werdegang.js (siehe ProjectModel für die Erklärung von [...])
        this.columns = [...cvColumns];
    }

    /** Beide Spalten: Ausbildung und Berufserfahrung */
    getColumns() {
        return this.columns;
    }
}
