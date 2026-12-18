/*
 * CONTROLLER: DragonflyController
 * ---------------------------------------------------------------
 * Wenn man beim Kontakt ankommt, fliegt die Libelle aus der Blumenwiese
 * in einem ruhigen Bogen hinauf, holt nach links aus und kommt von links
 * an das „S“ von „Schreib mir gerne“ – ohne anzuhalten fliegt sie weiter über die Buchstaben – und jeder Buchstabe,
 * über den sie fliegt, färbt sich in den Farben der Lotus. Am Ende löst sie sich auf.
 * Passiert nur einmal.
 */
export class DragonflyController {

    constructor() {
        this.libelle = document.querySelector(".libelle");
        this.titel = document.querySelector("#kontakt .contact__big");
    }

    init() {
        if (!this.libelle || !this.titel) return;

        // Wer Bewegung reduziert hat: kein Flug, die Farbe ist gleich da
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
            this.titel.classList.add("is-bunt");
            return;
        }

        const observer = new IntersectionObserver((eintraege) => {
            if (eintraege.some((e) => e.isIntersecting)) {
                observer.disconnect();
                setTimeout(() => this.fliegen(), 400);
            }
        }, { threshold: 0.9 });
        observer.observe(this.titel);

    }

    // Abstand vom Mittelpunkt der Libelle zum Landeplatz: links am „S“ von „Schreib mir gerne“
    ziel() {
        this.libelle.getAnimations().forEach((a) => a.cancel());
        this.libelle.style.transform = "";
        const start = this.libelle.getBoundingClientRect();
        // genaue Lage des ersten Buchstabens (S) über eine Text-Range
        let s = this.titel.getBoundingClientRect();
        const text = [...this.titel.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
        if (text) {
            const r = document.createRange();
            const i = text.textContent.search(/\S/);
            r.setStart(text, i); r.setEnd(text, i + 1);
            s = r.getBoundingClientRect();
        }
        const x = (s.left - start.width * 0.32) - (start.left + start.width / 2);
        const y = (s.top + s.height * 0.5) - (start.top + start.height / 2);
        return { x, y };
    }

    // Punkt auf einer weichen Kurve (kubische Bézier) von 0,0 nach x,y.
    // Die Kurve holt zuerst nach links aus und kommt dann waagrecht von links
    // auf das „S“ zu – so muss die Libelle am Ende nicht mehr wenden.
    punkt(t, x, y) {
        const p1 = { x: -this.ausholen, y: y * 0.55 };
        // Anlauf aufs S: waagrecht von links, wenn Platz ist – sonst schräg von links unten
        const h = Math.max(0, Math.min(this.anlauf, x + this.platzLinks));
        const p2 = { x: x - h, y: y + Math.sqrt(Math.max(0, this.anlauf * this.anlauf - h * h)) };
        const u = 1 - t;
        return {
            x: 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * x,
            y: 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * y
        };
    }

    fliegen() {
        const { x, y } = this.ziel();
        const r = this.libelle.getBoundingClientRect();
        // so weit nach links ausholen, wie Platz ist
        this.platzLinks = Math.max(0, r.left + r.width / 2 - 34);
        this.ausholen = Math.min(150, this.platzLinks);
        this.anlauf = Math.min(220, Math.max(110, x * 0.45));
        this.libelle.classList.add("is-fliegend");

        // Zeitverlauf: losgleiten, kurz in der Luft stehen, dann im Bogen weiter –
        // ohne abzubremsen, damit der Flug über die Buchstaben nahtlos weitergeht
        const verlauf = (u) => {
            const weich = (v) => v * v * (3 - 2 * v);
            if (u < 0.38) return 0.45 * weich(u / 0.38);
            if (u < 0.52) return 0.45 + 0.03 * ((u - 0.38) / 0.14);          // schwebt fast auf der Stelle
            const v = (u - 0.52) / 0.48;
            return 0.48 + 0.52 * (v * v * (1.5 - 0.5 * v));        // wird wieder schneller, endet in Fahrt
        };

        const dauer = 5000;
        const frames = [];
        const schritte = 80;
        let winkel = 24;
        for (let i = 0; i <= schritte; i++) {
            const u = i / schritte, t = verlauf(u);
            const p = this.punkt(t, x, y);
            const q = this.punkt(Math.min(1, t + 0.01), x, y);
            const o = this.punkt(Math.max(0, t - 0.01), x, y);
            // Blickrichtung folgt der Flugbahn (Kopf nach oben = 0 Grad, nach rechts = 90 Grad)
            const ziel = Math.atan2(q.x - o.x, -(q.y - o.y)) * 180 / Math.PI;
            if (i > 0) winkel += (ziel - winkel) * (u > 0.85 ? 0.5 : 0.22);
            // feines Auf und Ab, wird zum S hin ruhig
            const wippen = Math.sin(u * Math.PI * 8) * 4 * Math.max(0, 1 - u / 0.85);
            const sichtbar = Math.min(1, u / 0.1);
            frames.push({ transform: `translate(${p.x}px, ${p.y + wippen}px) rotate(${winkel}deg)`, opacity: sichtbar, offset: u });
        }

        // Geschwindigkeit am Ende (Pixel pro Millisekunde), damit es danach gleich schnell weitergeht
        const a = this.punkt(0.99, x, y), e = this.punkt(1, x, y);
        const faktor = (0.52 * 1.5) / (0.48 * dauer) / 0.01;
        const tempo = { x: (e.x - a.x) * faktor, y: (e.y - a.y) * faktor };

        const flug = this.libelle.animate(frames, { duration: dauer, easing: "linear", fill: "forwards" });
        flug.onfinish = () => this.ueberDieBuchstaben(x, y, winkel, tempo);
    }

    // Flug über die Schrift: wo die Libelle schon war, ist der Text bunt
    ueberDieBuchstaben(x, y, winkelStart, tempo) {
        const start = this.libelle.getBoundingClientRect();
        const mitte = { x: start.left + start.width / 2, y: start.top + start.height / 2 };
        const titel = this.titel.getBoundingClientRect();
        // Ende hinter dem Smiley – aber immer ganz im Bild, auch am Handy
        const rechts = Math.min(titel.right + start.width * 0.4, document.documentElement.clientWidth - start.width * 1.1);
        const ende = x + (rechts - mitte.x);
        const hoehe = y + (titel.top + titel.height * 0.18 - mitte.y);
        const strecke = ende - x;
        const dauer = 3400;
        // Weiterflug ohne Knick: Richtung und Tempo vom Anflug werden übernommen,
        // dann gleitet sie über die Buchstaben und am Ende sanft aus (Hermite-Kurven)
        const h10 = (w) => w * w * w - 2 * w * w + w, h01 = (w) => -2 * w * w * w + 3 * w * w;
        const mx = Math.min(Math.max(0, tempo.x) * dauer, 2.5 * strecke);
        const k = 0.3;
        const my = Math.max(-120, Math.min(120, tempo.y * dauer * k));

        this.libelle.parentElement.classList.add("is-vorne");
        const punkte = [];
        for (let i = 0; i <= 60; i++) {
            const u = i / 60, w = Math.min(1, u / k);
            punkte.push({ u, x: x + h10(u) * mx + h01(u) * strecke, y: y + h10(w) * my + h01(w) * (hoehe - y) });
        }
        const frames = [];
        let winkel = winkelStart;
        punkte.forEach((p, i) => {
            const q = punkte[Math.min(i + 1, punkte.length - 1)], o = punkte[Math.max(i - 1, 0)];
            if (q.x !== o.x || q.y !== o.y) {
                const ziel = Math.atan2(q.x - o.x, -(q.y - o.y)) * 180 / Math.PI;
                if (i > 0) winkel += (ziel - winkel) * 0.35;
            }
            const ruhig = Math.min(1, p.u / 0.35);
            const wippen = Math.sin(p.u * Math.PI * 4) * 5 * ruhig;
            frames.push({ transform: `translate(${p.x}px, ${p.y + wippen}px) rotate(${winkel + Math.sin(p.u * Math.PI * 4) * 6 * ruhig}deg)`, opacity: 1, offset: p.u });
        });
        const flug = this.libelle.animate(frames, { duration: dauer, easing: "linear", fill: "forwards" });

        // Farbe folgt der Libelle: Bild für Bild nachziehen
        const links = titel.left;
        const nachziehen = () => {
            const r = this.libelle.getBoundingClientRect();
            this.titel.style.setProperty("--r", `${r.left + r.width / 2 - links}px`);
            if (flug.playState === "running") requestAnimationFrame(nachziehen);
        };
        requestAnimationFrame(nachziehen);

        flug.onfinish = () => {
            this.libelle.classList.remove("is-fliegend");
            this.titel.classList.add("is-bunt");
            this.aufloesen(ende, hoehe);
        };
    }

    aufloesen(x, y) {
        const weg = this.libelle.animate([
            { transform: `translate(${x}px, ${y}px) rotate(90deg) scale(1)`, opacity: 1, filter: "blur(0px)" },
            { transform: `translate(${x + 4}px, ${y - 16}px) rotate(84deg) scale(1.3)`, opacity: 0, filter: "blur(6px)" }
        ], { duration: 1100, easing: "ease-out", fill: "forwards" });
        weg.onfinish = () => this.libelle.classList.add("is-aufgeloest");
    }
}
