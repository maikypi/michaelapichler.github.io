/*
 * MODEL: ProjectModel
 * ---------------------------------------------------------------
 * Das Model verwaltet die Daten. Es weiß nichts über HTML oder
 * Klicks – es beantwortet nur Fragen wie
 * „Welche Projekte gibt es?“ oder „Gib mir das Projekt mit der id X“.
 *
 * Die eigentlichen Texte stehen in js/daten/projekte.js.
 */

import { projects } from "../daten/projekte.js?v=20261219e";

// „class“ ist ein Bauplan. „export“ erlaubt anderen Dateien, ihn zu importieren.
export class ProjectModel {

    // Der constructor läuft genau einmal, wenn main.js „new ProjectModel()“ aufruft.
    // „this“ bedeutet: dieses Objekt. this.projects ist also eine Eigenschaft des Models.
    constructor() {
        // Eine Kopie der Daten, damit wir das Original nicht verändern
        // [...projects] = Spread-Syntax: kopiert alle Einträge in eine neue Liste.
        this.projects = [...projects];
    }

    /** Alle großen Projekte (Mystic Care, TaskZilla, IO-Bot …) */
    getMainProjects() {
        // filter() geht jedes Projekt durch und behält nur die, bei denen die Bedingung stimmt.
        // (project) => … ist eine Pfeilfunktion: eine kurze Funktion ohne Namen.
        return this.projects.filter((project) => project.group === "main");
    }

    /** Alle Coding-Übungen (Vier gewinnt, Uhr, Grader3000 …) */
    getCodingProjects() {
        return this.projects.filter((project) => project.group === "coding");
    }

    /** Ein einzelnes Projekt über seine id finden, z. B. "taskzilla" */
    getProjectById(id) {
        // find() liefert das ERSTE passende Projekt (oder undefined, wenn keines passt).
        return this.projects.find((project) => project.id === id);
    }
}
