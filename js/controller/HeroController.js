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

        // ----- Maus -----
        // Sobald sich die Maus irgendwo auf der Seite bewegt, blüht die Lotusblüte auf –
        // die Farbe steigt vom Blütenboden nach oben (siehe css/03-hero.css).
        // Sie bleibt offen, solange die Maus im Fenster ist, und schließt sich,
        // wenn die Maus das Browserfenster verlässt.
        // „pointer“-Events gelten für Maus, Finger UND Stift gleichzeitig.
        // event.pointerType verrät, was es war: "mouse", "touch" oder "pen".
        document.addEventListener("pointermove", (event) => {
            // Nur auf die Maus reagieren; Touch regeln die Funktionen weiter unten.
            // „return“ beendet die Funktion sofort.
            if (event.pointerType !== "mouse" || this.view.isBloom()) return;
            this.view.setOrigin(event.clientX, event.clientY);
            this.view.bloom();
        });
        document.documentElement.addEventListener("mouseleave", (event) => {
            this.view.setOrigin(event.clientX, event.clientY);   // zieht sich zur Austrittsstelle zurück
            this.view.unbloom();
        });

        // ----- Touch / Stift -----
        stage.addEventListener("pointerdown", (event) => this.onTouchStart(event));
        stage.addEventListener("pointermove", (event) => this.onTouchMove(event));
        stage.addEventListener("pointerup", (event) => this.onTouchEnd(event));
        stage.addEventListener("pointercancel", () => { this.touchStart = null; });

        // Tippen außerhalb der Bühne setzt ebenfalls zurück
        document.addEventListener("pointerdown", (event) => {
            // Touch: Blüte bleibt offen (kein Zurücksetzen mehr)
        });

        // ----- Handy & Tablet (kein Mauszeiger) -----
        // Auf Geräten ohne Maus (z. B. iPhone, iPad) gibt es keine Mausbewegung,
        // die die Blüte öffnen könnte. Deshalb blüht sie dort kurz nach dem Laden
        // von selbst auf – sonst sieht man weder Farbe noch Foto.
        if (window.matchMedia("(hover: none)").matches) {
            setTimeout(() => {
                this.view.setOriginToCenter();
                this.view.bloom();
            }, 600);
        }

        // ----- Tastatur -----
        stage.addEventListener("focus", () => {
            // :focus-visible ist nur aktiv, wenn man per Tastatur (Tab) hierher kommt,
            // nicht beim Klicken mit der Maus.
            if (stage.matches(":focus-visible")) {
                this.view.setOriginToCenter();
                this.view.bloom();
            }
        });
        stage.addEventListener("blur", () => {
            this.view.setOriginToCenter();
            this.view.unbloom();
        });
    }

    /* ---------- Touch: Antippen und Wischen unterscheiden ----------
     * 1. onTouchStart: Finger setzt auf → Position merken, Blüte färben
     * 2. onTouchMove:  Finger bewegt sich mehr als 24 px → es ist ein Wischen
     * 3. onTouchEnd:   Finger hebt ab → war die Blüte schon offen und es war
     *                  nur ein Tippen (kein Wischen), schließt sie sich wieder
     */
    onTouchStart(event) {
        if (event.pointerType === "mouse") return;
        this.touchStart = { x: event.clientX, wasBloom: this.view.isBloom(), swiped: false };
        if (!this.view.isBloom()) {
            this.view.setOrigin(event.clientX, event.clientY);
            this.view.bloom();
        }
    }

    onTouchMove(event) {
        if (!this.touchStart || event.pointerType === "mouse") return;
        // Math.abs macht aus einer negativen Zahl eine positive: Wischen nach links zählt genauso.
        if (Math.abs(event.clientX - this.touchStart.x) > this.SWIPE_DISTANCE) this.touchStart.swiped = true;
    }

    onTouchEnd(event) {
        if (!this.touchStart || event.pointerType === "mouse") return;
        // Tippen auf eine schon blühende Blüte (ohne Wischen) setzt zurück
        // (Auf Touch-Geräten bleibt die Blüte offen, damit das Foto sichtbar bleibt.)
        this.touchStart = null;
    }
}
