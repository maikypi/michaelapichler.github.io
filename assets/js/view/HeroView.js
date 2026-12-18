/*
 * VIEW: HeroView
 * ---------------------------------------------------------------
 * Steuert das Aussehen der Lotusblüte im Startbereich.
 * Die Animation selbst steht im CSS (css/03-hero.css).
 * Die View setzt nur die Klasse "is-bloom" und den Punkt,
 * von dem aus sich die Farbe ausbreitet.
 */

export class HeroView {

    constructor() {
        this.hero = document.querySelector("#hero");
        this.stage = document.querySelector("#hero-stage");
        this.colorLayer = this.stage.querySelector(".lotus--color");
    }

    /** Blüte färben */
    bloom() {
        this.hero.classList.add("is-bloom");
    }

    /** Blüte wieder zurücksetzen */
    unbloom() {
        this.hero.classList.remove("is-bloom");
    }

    isBloom() {
        return this.hero.classList.contains("is-bloom");
    }

    /** Startpunkt der Farbe = Position von Maus oder Finger */
    setOrigin(clientX, clientY) {
        // getBoundingClientRect() liefert Position und Größe der Blüte im Fenster.
        // Wir ziehen sie von der Mausposition ab → Position INNERHALB der Blüte.
        // Das CSS liest --x und --y und lässt die Farbe genau dort beginnen.
        const box = this.colorLayer.getBoundingClientRect();
        this.stage.style.setProperty("--x", `${clientX - box.left}px`);
        this.stage.style.setProperty("--y", `${clientY - box.top}px`);
    }

    /** Startpunkt in der Mitte (für die Bedienung per Tastatur) */
    setOriginToCenter() {
        this.stage.style.setProperty("--x", "50%");
        this.stage.style.setProperty("--y", "63%");
    }

    /** Ist ein Element Teil der Bühne? */
    contains(element) {
        return this.stage.contains(element);
    }
}
