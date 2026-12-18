/*
 * VIEW-HILFEN
 * ---------------------------------------------------------------
 * Kleine Werkzeuge, die mehrere Views brauchen.
 */

/**
 * Macht Text sicher für HTML.
 * Zeichen wie < oder & würden sonst als HTML-Code gelesen.
 * Gute Gewohnheit: Daten immer „escapen“, bevor man sie in HTML einsetzt.
 */
export function escapeHtml(text) {
    // replaceAll ersetzt jedes Vorkommen eines Zeichens durch seinen „HTML-Code“.
    // Beispiel: "<b>" wird zu "&lt;b&gt;" und erscheint als Text statt als fetter Text.
    return String(text)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

/** Icons als SVG-Text, damit wir sie überall einsetzen können */
export const icons = {
    arrow: `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>`,
    heart: `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.3 5 6.8 5c2 0 3.6 1.1 5.2 3 1.6-1.9 3.2-3 5.2-3 3.5 0 5.6 3.6 4.3 6.8C19.5 16.4 12 21 12 21z"/></svg>`,
};
