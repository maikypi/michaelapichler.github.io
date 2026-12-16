/*
 * VIEW: PhotoView
 * ---------------------------------------------------------------
 * Zeigt den Bereich „Fotografie“ an:
 *  - die Dunkelkammer (Vorher/Nachher) mit Auswahl-Knöpfen
 *  - die Aufnahmedaten
 *  - die Galerie und die vergrößerte Ansicht (Lightbox)
 */

import { escapeHtml } from "./helpers.js?v=20261218e";

export class PhotoView {

    constructor() {
        // Dunkelkammer
        this.darkroom = document.querySelector("#darkroom");
        this.beforeImage = this.darkroom.querySelector(".darkroom__before");
        this.afterImage = this.darkroom.querySelector(".darkroom__after");
        this.picker = document.querySelector("#photo-picker");
        this.hint = document.querySelector("#photo-hint");
        this.exif = {
            aperture: document.querySelector("#exif-aperture"),
            shutter: document.querySelector("#exif-shutter"),
            iso: document.querySelector("#exif-iso"),
            focal: document.querySelector("#exif-focal"),
        };
        // Galerie
        this.gallery = document.querySelector("#gallery");
        this.lightbox = document.querySelector("#lightbox");
    }

    /* ---------- Dunkelkammer ---------- */

    /** Die Auswahl-Knöpfe unter dem Foto erzeugen */
    renderPicker(pairs, activeIndex) {
        this.picker.innerHTML = pairs.map((pair, index) => `
            <button class="pick${index === activeIndex ? " is-active" : ""}" type="button"
                    data-pair-index="${index}" aria-pressed="${index === activeIndex}">
                <img src="${pair.after}" alt="" width="44" height="32" loading="lazy">
                <span>${escapeHtml(pair.name)}</span>
            </button>`).join("");
    }

    /** Ein Fotopaar anzeigen (mit kurzem Ausblenden beim Wechsel) */
    showPair(pair, activeIndex) {
        this.darkroom.classList.add("is-swapping");
        // kurz warten, bis das alte Bild ausgeblendet ist
        // setTimeout(Funktion, 350) führt die Funktion erst nach 350 Millisekunden aus.
        // So kann das CSS das alte Bild zuerst ausblenden, dann tauschen wir es.
        setTimeout(() => {
            this.beforeImage.src = pair.before;
            this.afterImage.src = pair.after;
            this.darkroom.setAttribute("aria-label", pair.description);
            this.exif.aperture.textContent = pair.aperture;
            this.exif.shutter.textContent = pair.shutter;
            this.exif.iso.textContent = pair.iso;
            this.exif.focal.textContent = pair.focal;
            this.darkroom.classList.remove("is-swapping");
        }, 350);

        // aktiven Knopf markieren
        this.picker.querySelectorAll(".pick").forEach((button, index) => {
            button.classList.toggle("is-active", index === activeIndex);
            button.setAttribute("aria-pressed", String(index === activeIndex));
        });
    }

    /** Vorher (false) oder Nachher (true) zeigen */
    setDeveloped(isDeveloped) {
        // classList.toggle("klasse", true/false) setzt oder entfernt eine CSS-Klasse.
        // Das eigentliche Überblenden macht das CSS, sobald die Klasse da ist.
        this.darkroom.classList.toggle("is-developed", isDeveloped);
        this.darkroom.setAttribute("aria-pressed", String(isDeveloped));
        this.hint.textContent = isDeveloped
            ? "Entwickelt. Noch einmal tippen zeigt das Original."
            : "Fahr über das Bild oder tipp darauf, um es zu entwickeln.";
    }

    /* ---------- Galerie ---------- */

    /** Alle Galerie-Gruppen (Porträts, Natur …) erzeugen */
    renderGallery(groups) {
        this.gallery.innerHTML = groups.map((group, groupIndex) => {
            // Bei 6 Fotos braucht das Raster drei Reihen statt zwei
            const gridClass = group.photos.length > 4 ? "gallery__grid gallery__grid--tall" : "gallery__grid";
            const photos = group.photos.map((photo, photoIndex) => this.photoTemplate(photo, groupIndex, photoIndex)).join("");
            return `
                <div class="gallery__group">
                    <header class="gallery__head">
                        <h3 class="gallery__title">${escapeHtml(group.title)}</h3>
                        <ul class="gallery__learn">${group.learned.map((text) => `<li>${escapeHtml(text)}</li>`).join("")}</ul>
                    </header>
                    <ul class="${gridClass}">${photos}</ul>
                </div>`;
        }).join("");
    }

    /** HTML für EIN Foto in der Galerie */
    photoTemplate(photo, groupIndex, photoIndex) {
        const position = photo.position ? ` style="object-position: ${photo.position}"` : "";
        return `
            <li class="gallery__item gallery__item--${photo.slot}">
                <button class="shot" type="button" data-group="${groupIndex}" data-photo="${photoIndex}"
                        aria-label="${escapeHtml(photo.title)} vergrößern">
                    <img src="${photo.src}" alt="${escapeHtml(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy"${position}>
                    <span class="shot__cap">${escapeHtml(photo.title)}</span>
                </button>
            </li>`;
    }

    /* ---------- Lightbox ---------- */

    openLightbox(photo) {
        const image = this.lightbox.querySelector(".lightbox__img");
        image.src = photo.src;
        image.alt = photo.alt;
        this.lightbox.querySelector(".lightbox__title").textContent = photo.title;
        this.lightbox.querySelector(".lightbox__exif").textContent = photo.exif;
        this.lightbox.showModal();
        document.documentElement.classList.add("dialog-open");
    }

    closeLightbox() {
        this.lightbox.close();
    }

    afterLightboxClose() {
        document.documentElement.classList.remove("dialog-open");
    }
}
