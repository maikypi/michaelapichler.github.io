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
        // ----- Start -----
        // Die Lotusblüte färbt sich kurz nach dem Laden von selbst ein und bleibt farbig.
        setTimeout(() => {
            this.view.setOriginToCenter();
            this.view.bloom();
        }, 0);

        // Nach dem Aufblühen färbt sich „Portfolio“ bunt und die Blüte wird dezent.
        this.autoFade = setTimeout(() => this.view.hero.classList.add("is-faded"), 3200);

        // ----- Hover -----
        // Fährt die Maus über die Blüte (oder über „Portfolio“), verblasst die Blüte
        // und der Schriftzug „Portfolio“ bekommt ihre Farben.
        const stage = this.view.stage;
        const hero = stage.closest(".hero");
        const title = hero.querySelector(".hero__portfolio");
        // Danach umgekehrt: Maus über der Blüte → Blüte wieder farbig, „Portfolio“ weiß.
        const fade = (on) => { clearTimeout(this.autoFade); hero.classList.toggle("is-faded", !on); };
        // Hover nur bei einer echten Maus – am Handy färbt sich alles von selbst und per Antippen
        const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        for (const el of [stage, title]) {
            if (!el || !hasMouse) continue;
            el.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") fade(true); });
            el.addEventListener("pointerleave", (event) => { if (event.pointerType === "mouse") fade(false); });
        }

        // ----- Touch: Antippen schaltet um -----
        stage.addEventListener("pointerdown", (event) => this.onTouchStart(event));
        stage.addEventListener("pointermove", (event) => this.onTouchMove(event));
        stage.addEventListener("pointerup", (event) => {
            if (this.onTouchEnd(event)) fade(!hero.classList.contains("is-faded"));
        });
        stage.addEventListener("pointercancel", () => { this.touchStart = null; });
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
