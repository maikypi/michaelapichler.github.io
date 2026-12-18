/*
 * CONTROLLER: NavController
 * ---------------------------------------------------------------
 * Die schmale Leiste oben:
 *  - erscheint, sobald die Titelseite aus dem Bild gescrollt ist
 *  - markiert den Bereich, in dem man gerade liest (gold unterstrichen)
 * Beides passiert mit einem IntersectionObserver: Der Browser meldet,
 * wenn ein Abschnitt ins Bild kommt oder es verlässt.
 */

export class NavController {

    constructor() {
        this.nav = document.getElementById("sticky-nav");
        this.hero = document.getElementById("hero");
        this.links = this.nav ? [...this.nav.querySelectorAll("[data-for]")] : [];
    }

    init() {
        if (!this.nav || !this.hero) return;

        // 1. Leiste ein- und ausblenden
        new IntersectionObserver(([entry]) => {
            this.nav.classList.toggle("is-visible", !entry.isIntersecting);
        }, { threshold: 0.08 }).observe(this.hero);

        // 1b. Am Ende ausblenden: sobald die Blumenwiese ins Bild kommt, gleitet die Leiste weg,
        //     damit die Blumen wirklich der Abschluss der Seite sind
        const garden = document.querySelector(".garten");
        if (garden) {
            new IntersectionObserver(([entry]) => {
                this.nav.classList.toggle("is-at-end", entry.isIntersecting);
            }, { threshold: 0.35 }).observe(garden);
        }

        // 2. Aktiven Bereich markieren: der Abschnitt, der gerade die Bildschirmmitte berührt
        const sections = [...document.querySelectorAll("section[id]")];
        const watch = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) this.markActive(entry.target.id);
            }
        }, { rootMargin: "-45% 0px -50% 0px" });
        sections.forEach((section) => watch.observe(section));
    }

    /** Den passenden Link gold markieren */
    markActive(id) {
        for (const link of this.links) {
            const active = link.dataset.for.split(" ").includes(id);
            link.classList.toggle("is-active", active);
            if (active) {
                link.setAttribute("aria-current", "true");
                // Am Handy: die Leiste so verschieben, dass der aktive Bereich sichtbar ist
                const row = link.parentElement;
                if (row.scrollWidth > row.clientWidth) {
                    row.scrollTo({ left: link.offsetLeft - row.clientWidth / 2 + link.offsetWidth / 2, behavior: "smooth" });
                }
            } else {
                link.removeAttribute("aria-current");
            }
        }
    }
}
