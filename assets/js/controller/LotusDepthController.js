/*
 * CONTROLLER: LotusDepthController
 * ---------------------------------------------------------------
 * Macht die Lotus räumlich: Fährt man mit der Maus über die Titelseite,
 * verschieben sich die fünf Blätter-Reihen unterschiedlich stark –
 * vorne mehr, hinten weniger. So entsteht Tiefe (Parallax-Effekt).
 * Die Stärke pro Reihe steht im CSS (--d), hier wird nur die
 * Mausposition als --px / --py (-1 bis 1) weitergegeben.
 * Am Handy und bei „Bewegung reduzieren“ bleibt die Blüte ruhig.
 */
export class LotusDepthController {

    constructor() {
        this.hero = document.getElementById("hero");
        this.lotus = this.hero ? this.hero.querySelector(".lotus--color") : null;
    }

    init() {
        if (!this.hero || !this.lotus) return;
        const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!hasMouse || calm) return;

        let frame = null;
        this.hero.addEventListener("pointermove", (event) => {
            if (frame) return;                       // höchstens einmal pro Bild neu rechnen
            frame = requestAnimationFrame(() => {
                const box = this.hero.getBoundingClientRect();
                const px = ((event.clientX - box.left) / box.width) * 2 - 1;
                const py = ((event.clientY - box.top) / box.height) * 2 - 1;
                this.lotus.style.setProperty("--px", px.toFixed(3));
                this.lotus.style.setProperty("--py", py.toFixed(3));
                frame = null;
            });
        });
        this.hero.addEventListener("pointerleave", () => {
            this.lotus.style.setProperty("--px", "0");
            this.lotus.style.setProperty("--py", "0");
        });
    }
}
