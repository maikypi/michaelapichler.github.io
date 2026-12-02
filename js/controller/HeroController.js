/*
 * CONTROLLER: HeroController
 * ---------------------------------------------------------------
 * Der Controller reagiert auf das, was die Besucherin TUT
 * (Maus, Finger, Tastatur) und sagt der View, was sie anzeigen soll.
 *
 * So blüht die Lotusblüte auf:
 *  - Maus:     Sobald sich die Maus bewegt, färbt sich die Blüte von unten nach oben.
 *              Verlässt die Maus das Fenster, schließt sie sich wieder.
 *  - Touch:    Antippen oder Wischen färbt sie ab dem Finger.
 *              Nochmal tippen (oder daneben tippen) setzt zurück.
 *  - Tastatur: Mit Tab auf die Bühne → färbt von der Mitte aus.
 */

export class HeroController {

    constructor(view) {
        this.view = view;
        this.touchStart = null;          // merkt sich, wo der Finger aufgesetzt hat
        this.SWIPE_DISTANCE = 24;        // ab so vielen Pixeln zählt es als Wischen
    }

    /** Alle Ereignisse („Events“) anmelden */
    init() {
        const stage = this.view.stage;

        const hero = stage.closest(".hero");
        const showScreens = (on) => hero.classList.toggle("is-screens", on);

        // ----- Start -----
        // Die Lotusblüte färbt sich kurz nach dem Laden von selbst ein und bleibt farbig.
        setTimeout(() => {
            this.view.setOriginToCenter();
            this.view.bloom();
        }, 0);

        // ----- Maus -----
        // Fährt die Maus über die Blüte, wird sie blass und die drei Screens erscheinen.
        // „pointer“-Events gelten für Maus, Finger UND Stift; pointerType verrät, was es war.
        stage.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") showScreens(true); });
        stage.addEventListener("pointerleave", (event) => { if (event.pointerType === "mouse") showScreens(false); });

        // ----- Touch / Stift: Antippen schaltet zwischen Blüte und Screens um -----
        stage.addEventListener("pointerdown", (event) => this.onTouchStart(event));
        stage.addEventListener("pointermove", (event) => this.onTouchMove(event));
        stage.addEventListener("pointerup", (event) => {
            if (this.onTouchEnd(event)) showScreens(!hero.classList.contains("is-screens"));
        });
        stage.addEventListener("pointercancel", () => { this.touchStart = null; });

        // ----- Tastatur -----
        stage.addEventListener("focus", () => { if (stage.matches(":focus-visible")) showScreens(true); });
        stage.addEventListener("blur", () => showScreens(false));
    }

    /* ---------- Touch: Antippen und Wischen unterscheiden ----------
     * 1. onTouchStart: Finger setzt auf → Position merken, Blüte färben
     * 2. onTouchMove:  Finger bewegt sich mehr als 24 px → es ist ein Wischen
     * 3. onTouchEnd:   Finger hebt ab → war die Blüte schon offen und es war
     *                  nur ein Tippen (kein Wischen), schließt sie sich wieder
     */
    onTouchStart(event) {
        if (event.pointerType === "mouse") return;
        this.touchStart = { x: event.clientX, swiped: false };
    }

    onTouchMove(event) {
        if (!this.touchStart || event.pointerType === "mouse") return;
        // Math.abs macht aus einer negativen Zahl eine positive: Wischen nach links zählt genauso.
        if (Math.abs(event.clientX - this.touchStart.x) > this.SWIPE_DISTANCE) this.touchStart.swiped = true;
    }

    // Gibt true zurück, wenn es ein Antippen war (kein Wischen)
    onTouchEnd(event) {
        if (!this.touchStart || event.pointerType === "mouse") return false;
        const tapped = !this.touchStart.swiped;
        this.touchStart = null;
        return tapped;
    }
}
