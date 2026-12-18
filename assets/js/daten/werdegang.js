/*
 * DATEN: Werdegang (Lebenslauf)
 * ---------------------------------------------------------------
 * Zwei Spalten: Ausbildung und Berufserfahrung.
 * Jeder Eintrag hat:
 *   when     Zeitraum, z. B. "seit 2025" oder "2021 – 2022"
 *   title    Ausbildung oder Stelle
 *   place    Ort oder Arbeitgeber
 *   current  true = läuft gerade (Punkt wird farbig hervorgehoben)
 */

export const cvColumns = [
  {
    title: "Ausbildung",
    entries: [
      {
        when: "seit 2025",
        title: "Design of Digital Products",
        place: "FH Oberösterreich, Campus Hagenberg · Schwerpunkt Programmierung und Design",
        current: true
      },
      {
        when: "2014 – 2017",
        title: "Psychiatrische Krankenpflege",
        place: "Neuromed Campus Linz · mit Diplom abgeschlossen",
        current: false
      },
      {
        when: "2012 – 2014",
        title: "Lehre mit Matura",
        place: "WIFI und HAK Rohrbach · Einzelhandelskauffrau",
        current: false
      }
    ]
  },
  {
    title: "Berufserfahrung",
    entries: [
      {
        when: "seit 2025",
        title: "Persönliche Assistenz, selbstständig",
        place: "neben dem Studium",
        current: true
      },
      {
        // Die einzelnen Stellen sind zusammengefasst, damit der Fokus auf dem Design liegt.
        // Details stehen im Lebenslauf.
        when: "2017 – 2025",
        title: "Pflege, Sozialbetreuung und Case Management",
        place: "8 Jahre Arbeit mit Menschen, u. a. Diakoniewerk und Institut Hartheim",
        current: false
      }
    ]
  }
];
