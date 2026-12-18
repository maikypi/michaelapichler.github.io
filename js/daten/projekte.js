/*
 * DATEN: Projekte
 * ---------------------------------------------------------------
 * Hier stehen alle Texte und Bilder zu deinen Projekten.
 * Wenn du einen Text ändern oder ein Projekt hinzufügen willst,
 * musst du NUR diese Datei bearbeiten – die Website baut die Karten
 * und Detailansichten automatisch daraus.
 *
 * Aufbau eines Projekts:
 *   id        eindeutiger Name, wird in der Adresse verwendet (#projekt-id)
 *   group     "main" = großes Projekt, "coding" = Coding-Übung
 *   featured  true = breite Hauptkarte (nur ein Projekt sollte das haben)
 *   title     Projektname
 *   year      kleine Zahl/Text vor der Art, z. B. "2026" oder "FH"
 *   kind      Art des Projekts, z. B. "Einzelarbeit · Visual Design"
 *   badge     optionales Abzeichen auf der Karte (oder null)
 *   teaser    kurzer Text auf der Karte
 *   tags      Schlagworte unter dem Text
 *   image     Bild für die Karte (src, alt, width, height, optional position)
 *   chat      statt Bild: kleine Chat-Vorschau (nur beim IO-Bot)
 *   terminal  statt Bild: Konsolen-Ausgabe (z. B. für Python-Programme)
 *             lines: Zeilen; "input" = was getippt wurde, "success" = grün
 *   detail    Inhalt der Detailansicht:
 *               lead    Einleitung
 *               facts   vier Eckdaten (label + value)
 *               blocks  Abschnitte. Mögliche Typen:
 *                 "text"    Überschrift + paragraphs (Absätze) und/oder list (Punkte)
 *                           optional todo: Platzhalter, den du noch ausfüllen musst
 *                 "figure"  ein Bild mit Bildunterschrift (caption); maxWidth = kleiner zeigen, link: true = zum Vergrößern anklickbar
 *                 "screens" mehrere Screens, seitlich scrollbar
 *                 "code"    Code-Beispiel (code, optional caption)
 *                 "stats"   große Kennzahlen nebeneinander (value, label, note, optional bar 0–100)
 *                 "columns" zwei Listen nebeneinander (je title + list)
 *                 "note"    kleiner Hinweiskasten
 */

export const projects = [
  {
    id: "fridgy",
    group: "main",
    featured: true,
    title: "Fridgy",
    year: "2026",
    kind: "Teamprojekt zu viert · App-Konzept",
    badge: null,
    teaser: "Was koche ich heute? Fridgy scannt den Kühlschrank, zeigt, was bald abläuft, und schlägt Rezepte mit dem vor, was schon da ist. Von der Idee über Personas und Storyboard bis zum High-Fidelity-Prototyp und Pitch.",
    tags: [
      "Storyboard",
      "Personas",
      "Figma-Prototyp",
      "Pitch"
    ],
    image: {
      src: "assets/img/projekte/fridgy-titel.jpg?v=2",
      alt: "Aus dem Pitch: die drei Personas Sofia, Markus und Sarah neben Handyscreens von Fridgy – links der Vorrat, rechts ein Rezept mit Pasta und Tomaten.",
      width: 1400,
      height: 827,
      position: "50% 50%"
    },
    detail: {
      lead: "Eine Koch-App, die zum Assistenten in der Küche wird: Fridgy erkennt Lebensmittel auf einem Foto vom Kühlschrank oder vom Kassabon, zeigt das ungefähre Ablaufdatum und schlägt Rezepte vor, die zum Vorrat passen. So landet weniger im Müll.",
      facts: [
        {
          label: "Meine Rolle",
          value: "Storyboard, Business Model Canvas, Usability-Tests, High-Fidelity-Prototyp (zu zweit)"
        },
        {
          label: "Kurs",
          value: "Management Digitaler Produkte, FH OÖ Hagenberg"
        },
        {
          label: "Methoden",
          value: "Personas, Storyboard, Low- und High-Fidelity-Prototyp, Usability-Tests, Pitch"
        },
        {
          label: "Tool",
          value: "Figma"
        }
      ],
      blocks: [
        {
          type: "persona",
          label: "Für wen wir Fridgy gestaltet haben",
          name: "Sofia, 23",
          quote: "Ich steh abends vor dem Kühlschrank und weiß nicht, was ich daraus kochen soll.",
          image: { src: "assets/img/projekte/fridgy-sofia.png", alt: "Illustration von Sofia: Sie lacht, reckt eine Hand in die Luft und hält ein Handy mit Fridgy, das drei Rezepte aus ihren Resten zeigt.", width: 640, height: 618 },
          facts: [
            { label: "Lebt", value: "Studiert und wohnt in einer WG" },
            { label: "Möchte", value: "Abends schnell etwas kochen, aus dem, was schon da ist" },
            { label: "Ärgert sich", value: "Lebensmittel verderben, am Ende wird doch bestellt" }
          ]
        },
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/fridgy-storyboard.jpg?v=2",
            alt: "Storyboard „Ein Abend mit Fridgy“ in sechs Bildern: 1. Sofia steht abends nach der Uni ratlos vor dem Kühlschrank. 2. Sie fotografiert den Kühlschrank mit Fridgy. 3. Die App zeigt den Vorrat mit ungefährem Ablaufdatum. 4. Fridgy schlägt Pasta mit Tomaten in 20 Minuten vor, Basilikum kommt auf die Einkaufsliste. 5. Sofia kocht nach der Zubereitung in der App. 6. Sie isst mit ihrer Mitbewohnerin, nichts wurde weggeworfen.",
            width: 1800,
            height: 1064,
            link: false
          },
          caption: "Storyboard „Ein Abend mit Fridgy“: Sofia, 23, Studentin in einer WG."
        },
        {
          type: "text",
          title: "Die Idee",
          paragraphs: [
            "Viele kennen das: Man steht vor dem offenen Kühlschrank und hat keine Idee, was man daraus kochen soll. Am Ende wird etwas bestellt, und die Tomaten verderben. Fridgy soll genau da helfen – nicht als weiteres Rezeptbuch, sondern als Assistent, der weiß, was schon zuhause ist."
          ]
        },
        {
          type: "screens",
          variant: "world",
          label: "Screens aus dem Low-Fidelity-Prototyp von Fridgy, seitlich scrollbar",
          caption: "Zuerst der Low-Fidelity-Prototyp in Graustufen: So haben wir Aufbau und Abläufe geklärt, bevor es um Farben und Details ging – seitlich scrollbar.",
          images: [
            { src: "assets/img/projekte/fridgy-lofi-home.jpg", alt: "Low-Fidelity: Startseite mit Rezeptvorschlägen, Kühlschrank scannen und Zutaten manuell hinzufügen", width: 390, height: 844 },
            { src: "assets/img/projekte/fridgy-lofi-scanner.jpg", alt: "Low-Fidelity: Scanner mit Umschalter Kühlschrank oder Kassabon und Kamera-Sucher", width: 390, height: 844 },
            { src: "assets/img/projekte/fridgy-lofi-vorrat.jpg", alt: "Low-Fidelity: Mein Vorrat mit Lebensmitteln und wie lange sie noch halten", width: 390, height: 844 },
            { src: "assets/img/projekte/fridgy-lofi-rezept.jpg", alt: "Low-Fidelity: Rezept Pasta mit Tomaten, fehlendes Basilikum kann auf die Einkaufsliste", width: 390, height: 844 },
            { src: "assets/img/projekte/fridgy-lofi-planer.jpg", alt: "Low-Fidelity: Wochenplaner mit einem Gericht pro Tag", width: 390, height: 844 }
          ]
        },
        {
          type: "screens",
          variant: "world",
          label: "Screens aus dem High-Fidelity-Prototyp von Fridgy, seitlich scrollbar",
          caption: "Screens aus dem High-Fidelity-Prototyp, den ich gemeinsam mit einer Kollegin gestaltet habe – danach von mir überarbeitet: einheitliche Statusanzeige, gleiche Buttons, 44-pt-Tippflächen. Seitlich scrollbar.",
          images: [
            { src: "assets/img/projekte/fridgy-neu-home.jpg", alt: "Startseite: „Hallo, Sofia! Was kochen wir heute?“ mit 12 passenden Rezepten, Kühlschrank scannen und bald ablaufenden Lebensmitteln", width: 393, height: 852 },
            { src: "assets/img/projekte/fridgy-neu-scanner.jpg", alt: "Scanner: Die Kamera erkennt Salat, Tomaten und Käse im Kühlschrank", width: 393, height: 852 },
            { src: "assets/img/projekte/fridgy-neu-vorrat.jpg", alt: "Mein Vorrat: Lebensmittel mit Balken, wie lange sie noch halten – Tomaten heute verbrauchen", width: 393, height: 852 },
            { src: "assets/img/projekte/fridgy-neu-rezept.jpg", alt: "Rezept Pasta mit Tomaten: Zutaten mit Häkchen, fehlendes Basilikum kann auf die Einkaufsliste", width: 393, height: 852 },
            { src: "assets/img/projekte/fridgy-neu-planer.jpg", alt: "Wochenplaner mit einem Gericht pro Tag und dem Button „Einkaufsliste erstellen“", width: 393, height: 852 }
          ]
        },
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/fridgy-pitch.jpg",
            alt: "Pitch-Folie „Drei Lösungen mit Fridgy“: 1. Scannen und Vorrat, 2. Rezeptvorschläge aus dem Vorrat, 3. Einkaufsliste und Haushalt teilen – jeweils mit dem Problem, das gelöst wird, und den passenden Personas Sofia, Markus und Sarah.",
            width: 1920,
            height: 1080,
            link: true
          },
          caption: "Aus dem Pitch: drei Lösungen für drei Personas – Sofia (Studentin in einer WG), Markus (alleinerziehend) und Sarah (Familie)."
        },
        {
          type: "canvas",
          title: "Business Model Canvas",
          caption: "Von mir erstellt: Rechts steht, was Nutzer:innen erleben (blau), links, was im Hintergrund läuft (lila). Die Preise sind ein Vorschlag.",
          fields: [
            { area: "partner", side: "hinten", title: "Partner", items: ["Supermärkte (BILLA, SPAR, HOFER, Lidl)", "Lieferdienste", "KI-Anbieter", "Cloud & Hosting", "Initiativen gegen Verschwendung", "Expert:innen für Ernährung & Nachhaltigkeit"] },
            { area: "aufgaben", side: "hinten", title: "Hauptaufgaben", items: ["App entwickeln & warten", "KI-Erkennung trainieren", "KI-Rezepte zusammenstellen und verbessern", "Usability-Tests auswerten", "Marketing & Social Media", "Datenschutz & Sicherheit"] },
            { area: "ressourcen", side: "hinten", title: "Ressourcen", items: ["App & technische Plattform", "KI für Bilderkennung und Rezepte", "Lebensmittel-Datenbank mit Haltbarkeiten", "Team & Marke Fridgy"] },
            { area: "nutzen", side: "vorne", title: "Nutzen", items: ["Ein Foto genügt: Kühlschrank oder Kassabon scannen", "Sehen, was bald weg muss", "Kochen mit dem, was da ist", "Filter nach Zeit, Schwierigkeit und Ernährung", "Auch ohne Kocherfahrung, Schritt für Schritt", "Wochenplaner & Einkaufsliste gratis zum Ausprobieren", "Zeit und Geld sparen, weniger wegwerfen"] },
            { area: "beziehung", side: "vorne", title: "Kundenbeziehung", items: ["Kurzes Kennenlernen beim ersten Öffnen", "Bewertungen machen Vorschläge besser", "„Diesen Monat 12 Lebensmittel gerettet“", "Premium 1 Monat gratis testen", "Hilfe & FAQ direkt in der App"] },
            { area: "kanaele", side: "vorne", title: "Kanäle", items: ["App Store & Google Play", "Instagram & TikTok", "Food-Influencer:innen", "Uni, Mensa, Studierenden\u00adheime", "Elternforen"] },
            { area: "kunden", side: "vorne", title: "Zielgruppen", items: ["Studierende in WGs (Sofia)", "Familien mit Kindern (Sarah)", "Alleinerziehende (Markus)", "Berufstätige mit wenig Zeit", "Kochanfänger:\u00adinnen"] },
            { area: "kosten", side: "hinten", title: "Kosten", items: ["Team: Entwicklung, Design, Marketing", "KI-Kosten pro Scan und Rezept", "Server & Cloud", "App-Store-Gebühren (15–30 %)", "Datenschutz & Recht"] },
            { area: "einnahmen", side: "vorne", title: "Einnahmen · Freemium", items: ["Gratis: 5 Scans pro Woche, mit Werbung", "Premium: 3,99 € im Monat oder 34,99 € im Jahr", "Provision, wenn fehlende Zutaten bestellt werden", "Passende Supermarkt-Angebote", "Küchen-Helfer von Partner-Shops"] }
          ]
        },
        {
          type: "text",
          title: "Mein Teil",
          paragraphs: [
            "Wir haben die Aufgaben im Team aufgeteilt, damit jede und jeder einen Teil übernimmt. Meiner war:"
          ],
          list: [
            "Das Storyboard „Ein Abend mit Fridgy“ erstellt: Es erzählt in sechs Bildern, wie Sofia abends vor dem Kühlschrank steht und mit Fridgy doch noch etwas Gutes kocht",
            "Gemeinsam mit einer Kollegin den High-Fidelity-Prototyp in Figma gestaltet",
            "Die Usability-Tests durchgeführt",
            "Das Business Model Canvas erstellt: wer Fridgy nutzt, was es bringt und wie es sich finanziert"
          ]
        }
      ]
    }
  },
  {
    id: "mystic-care",
    group: "main",
    featured: true,
    title: "Mystic Care",
    year: "2026",
    kind: "Gruppenprojekt · App-Konzept",
    badge: null,
    teaser: "Eine gamifizierte Selfcare-App: Die magische Begleiterin Veluna reagiert auf deine Routinen, vom Wassertrinken bis zum Schlaf. Von Research und Personas über Branding bis zum Figma-Prototyp und den App-Store-Screens.",
    tags: [
      "Gamification",
      "Branding",
      "Figma-Prototyp"
    ],
    image: {
      src: "assets/img/projekte/mc-cover.jpg?v=2",
      alt: "Die vier App-Store-Screens von Mystic Care nebeneinander: Deine magische Begleitung, Dein Tag. Deine Magie., Arbeite mit Veluna an deinen Aufgaben und Erschaffe deine magische Welt.",
      width: 1536,
      height: 1024
    },
    detail: {
      lead: "„Selfcare made magical.“ Eine gamifizierte Selfcare-App, in der die magische Begleiterin Veluna auf deine Routinen reagiert und dich motiviert, ohne Druck zu machen.",
      facts: [
        {
          label: "Team",
          value: "Gruppenprojekt zu dritt, gemeinsam erarbeitet"
        },
        {
          label: "Tools",
          value: "Figma"
        },
        {
          label: "Umfang",
          value: "Research bis App-Store-Auftritt"
        }
      ],
      blocks: [
        {
          type: "text",
          title: "Problem",
          paragraphs: [
            "Viele Menschen haben Schwierigkeiten, gesunde Routinen langfristig beizubehalten. Klassische Erinnerungen fühlen sich schnell nach Pflicht an."
          ]
        },
        {
          type: "text",
          title: "Lösung",
          paragraphs: [
            "Statt einer Benachrichtigung begleitet dich Veluna. Trinkst du Wasser, schläfst genug oder nimmst deine Medikamente, entwickelt sie sich weiter und freut sich mit dir. Ihre Welt leuchtet bei regelmäßiger Nutzung und verblasst, wenn du länger nicht da bist."
          ]
        },
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/mc-logo.jpg",
            alt: "Logo-Entwicklung von Mystic Care: links der erste Entwurf mit Mondsichel und blasser Schrift, in der Mitte das finale Logo mit Katzenkopf, drei Sternen und kräftigem Lila-Pink-Verlauf, rechts vier App-Icons für App Store und Google Play.",
            width: 2400,
            height: 1000
          },
          caption: "Logo-Entwicklung: vom ersten Entwurf zum finalen Logo – kräftigere Farben, besser lesbare Schrift, klarere Konturen der Katze. Rechts die App-Icons."
        },
        {
          type: "screens",
          variant: "store",
          label: "App-Store-Screens von Mystic Care, seitlich scrollbar",
          images: [
            {
              src: "assets/img/projekte/mc-store-01.jpg",
              alt: "App-Store-Screen 1: Deine magische Begleitung: Inspiration, Motivation, Achtsamkeit",
              width: 392,
              height: 700
            },
            {
              src: "assets/img/projekte/mc-store-08.jpg",
              alt: "App-Store-Screen 2: Jeder kleine Schritt zählt. Dein Tag. Deine Magie.",
              width: 392,
              height: 700
            },
            {
              src: "assets/img/projekte/mc-store-09.jpg",
              alt: "App-Store-Screen 3: Arbeite mit Veluna an deinen Aufgaben",
              width: 392,
              height: 700
            },
            {
              src: "assets/img/projekte/mc-store-03.jpg",
              alt: "App-Store-Screen 4: Besuche den Magic Shop",
              width: 392,
              height: 700
            },
            {
              src: "assets/img/projekte/mc-store-02.jpg",
              alt: "App-Store-Screen 5: Erschaffe deine magische Welt",
              width: 392,
              height: 700
            },
            {
              src: "assets/img/projekte/mc-store-04.jpg",
              alt: "App-Store-Screen 6: Deine Fürsorge macht den Unterschied",
              width: 392,
              height: 700
            },
            {
              src: "assets/img/projekte/mc-store-06.jpg",
              alt: "App-Store-Screen 7: Dekoriere die magische Welt",
              width: 392,
              height: 700
            },
            {
              src: "assets/img/projekte/mc-store-05.jpg",
              alt: "App-Store-Screen 8: Veluna braucht dich",
              width: 392,
              height: 700
            },
            {
              src: "assets/img/projekte/mc-store-07.jpg",
              alt: "App-Store-Screen 9: Erstelle neue Routineaufgaben",
              width: 392,
              height: 700
            },
            {
              src: "assets/img/projekte/mc-store-10.jpg",
              alt: "App-Store-Screen 10: Jede gesunde Routine bringt euch weiter",
              width: 392,
              height: 700
            }
          ],
          caption: "Von mir gestaltet: die zehn App-Store-Screens auf Deutsch, aufgebaut nach Hook, How-To und Vertrauen. Seitlich wischen oder scrollen."
        },
        {
          type: "text",
          title: "Velunas magische Welt",
          paragraphs: [
            "Veluna lebt in einem leuchtenden Zauberwald voller Lichtstrahlen, Kristalle und bunter Pflanzen. Hier begrüßt sie dich, freut sich über deine Fortschritte und sagt dir auch, wenn sie Durst hat oder sich überfordert fühlt. Mit den Magic Crystals, die du für deine Routinen bekommst, kaufst du im Magic Shop Dekorationen für den Wald und Accessoires für Veluna.",
            "Geplant ist, dass sich die Welt an deinen Fortschritt anpasst: Sie leuchtet bei regelmäßiger Nutzung und verblasst, wenn du länger nicht da bist."
          ]
        },
        {
          type: "screens",
          variant: "world",
          label: "Screens aus Velunas Welt und dem Magic Shop, seitlich scrollbar",
          images: [
            {
              src: "assets/img/projekte/mc-world-01.jpg",
              alt: "Veluna im leuchtenden Zauberwald: „Welcome back, bestie. Every new step counts!“",
              width: 786,
              height: 1704
            },
            {
              src: "assets/img/projekte/mc-world-02.jpg",
              alt: "Veluna steht im Wald, ohne Sprechblase",
              width: 786,
              height: 1704
            },
            {
              src: "assets/img/projekte/mc-world-03.jpg",
              alt: "Veluna freut sich: „I’m so happy. You’re doing amazing!“",
              width: 786,
              height: 1704
            },
            {
              src: "assets/img/projekte/mc-world-05.jpg",
              alt: "Veluna wirkt erschöpft: „I’m feeling a bit overwhelmed right now. I am thirsty, bestie“",
              width: 786,
              height: 1704
            },
            {
              src: "assets/img/projekte/mc-world-06.jpg",
              alt: "Magic Shop mit Dekorationen: Blume, Kristallpflanze, Schmetterling, Zauberpilz",
              width: 786,
              height: 1704
            },
            {
              src: "assets/img/projekte/mc-world-07.jpg",
              alt: "Magic Shop mit Kleidung: Haarschleife, Krone, Mystic Stone, Halskette",
              width: 786,
              height: 1704
            }
          ],
          caption: "Aus dem High-Fidelity-Prototyp (Teamarbeit): Velunas Zauberwald in verschiedenen Stimmungen und der Magic Shop. Seitlich wischen oder scrollen."
        },
        {
          type: "text",
          title: "Überarbeitet nach Apple HIG",
          paragraphs: [
            "Nach dem Projekt habe ich die wichtigsten Screens allein überarbeitet – nach den Human Interface Guidelines von Apple. Aufbau, Farben und Schriften sind wie im Original geblieben. Angepasst habe ich nur die nativen Bausteine: eine beschriftete Tab-Leiste, der Plus-Button wandert nach oben, „Neue Aufgabe“ und der Magic Shop öffnen sich als Sheet, dazu gruppierte Listen, ein echter Schalter, Segmented Controls, beschriftete Buttons in Velunas Welt, Tippflächen ab 44 pt und durchgehend deutsche Texte."
          ]
        },
        {
          type: "screens",
          variant: "world",
          label: "Überarbeitete Screens nach Apple HIG, seitlich scrollbar",
          images: [
            { src: "assets/img/projekte/mc-hig-main.jpg?v=3", alt: "Heute im Original-Look: Veluna im Kreis, Herzen-Serie über sieben Tage, lila Werte-Karten und die rosa Tab-Leiste, jetzt mit Beschriftung", width: 780, height: 1688 },
            { src: "assets/img/projekte/mc-hig-aufgabe.jpg?v=3", alt: "Neue Aufgabe als iOS-Sheet mit Abbrechen und Sichern, gruppierten Listen, Schalter und Segmented Control", width: 780, height: 1688 },
            { src: "assets/img/projekte/mc-hig-welt.jpg?v=3", alt: "Velunas Welt im Zauberwald mit Level-Karte, Kristallen und den beschrifteten Buttons Dekorieren und Füttern", width: 780, height: 1688 },
            { src: "assets/img/projekte/mc-hig-shop.jpg?v=1", alt: "Magic Shop als iOS-Sheet mit Schließen-Button, Segmented Control Dekorationen und Kleidung und den Artikeln mit Kristall-Preisen", width: 780, height: 1688 }
          ],
          caption: "Von mir überarbeitet: Heute · Neue Aufgabe · Velunas Welt · Magic Shop. Seitlich scrollbar."
        },
        {
          type: "text",
          title: "Ergebnis",
          list: [
            "High-Fidelity-Prototyp in Figma mit Login, Homescreen in sechs Stimmungen, Magic Shop und Erinnerungen",
            "Logo, App-Icons, Farb- und Schriftsystem (Playfair Display und Poppins)",
            "App-Store- und Google-Play-Screens auf Deutsch und Englisch, Poster und Social-Media-Kampagne"
          ]
        },
        {
          type: "text",
          title: "Was ich mitnehme",
          list: [
            "Gamification motiviert nur, wenn sie ohne Druck auskommt. Veluna soll sich mit dir freuen und dich nicht bestrafen.",
            "Eine Figur und ihre Welt brauchen ein durchgehendes Branding, vom Logo bis zu den Store-Screens.",
            "In einem Dreierteam muss man früh klären, wer was übernimmt, und die Zwischenstände oft zusammenführen."
          ]
        }
      ]
    }
  },
  {
    id: "keksfunkeln",
    group: "main",
    featured: false,
    title: "Keksfunkeln",
    year: "2026",
    kind: "Teamprojekt zu zweit · App-Konzept",
    badge: "In Arbeit",
    teaser: "Eine App zum Weihnachtskekse-Backen: Rezepte aus dem Dorf und von Food-Blogs, ein Back-Modus Schritt für Schritt und ein Familien-Modus für das Backen mit Kindern. Dunkelrot, Gold und ein bisschen Glitzer.",
    tags: [
      "Personas",
      "iOS & Android",
      "UI-Design"
    ],
    image: {
      src: "assets/img/projekte/keks-cover.jpg",
      alt: "Drei Screens der App Keksfunkeln auf dunkelrotem Hintergrund mit Goldstaub: Rezept Linzer Augen, Entdecken mit Rezept des Tages und Startscreen mit Mama und Kind beim Backen.",
      width: 1200,
      height: 655,
      position: "50% 30%"
    },
    detail: {
      lead: "Keksfunkeln ist eine App für alle, die zu Weihnachten Kekse backen wollen – auch ohne viel Erfahrung. Die Rezepte kommen von Food-Blogs und Backstuben aus der Region, die mit der App zusammenarbeiten. Das Projekt gestalte ich gemeinsam mit einer Kollegin, es ist noch nicht fertig.",
      facts: [
        {
          label: "Team",
          value: "Zu zweit mit einer Kollegin"
        },
        {
          label: "Stand",
          value: "In Arbeit – erste Screens"
        },
        {
          label: "Methoden",
          value: "Personas, UI-Design mit nativen iOS-Komponenten"
        },
        {
          label: "Plattform",
          value: "iOS-App"
        }
      ],
      blocks: [
        {
          type: "text",
          title: "Für wen?",
          paragraphs: [
            "Wir haben uns zwei Personas überlegt: eine junge Studentin, die zum ersten Mal Kekse backt, und eine Mama, die gemeinsam mit ihren Kindern backen möchte. Dazu kommen die Blogs: Sie teilen ihre Rezepte und bekommen dafür Links zu Instagram, TikTok und ihrer Website."
          ]
        },
        {
          type: "screens",
          variant: "world",
          label: "iOS-Screens von Keksfunkeln, seitlich scrollbar",
          caption: "iOS – nach Apple Human Interface Guidelines: Tab-Leiste, Segment-Umschalter, gruppierte Listen und Schalter. Seitlich scrollbar.",
          images: [
            { src: "assets/img/projekte/keks-ios-start.jpg", alt: "iOS: Startscreen mit Logo, Illustration von Mama und Kind beim Backen und Button Los geht's", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-ios-entdecken.jpg", alt: "iOS: Entdecken: Suche, Kategorien, Rezept des Tages und leichte Rezepte", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-ios-rezept.jpg", alt: "iOS: Rezept Linzer Augen mit Zutatenliste und Stückzahl", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-ios-gruenderinnen.jpg", alt: "iOS: Über uns: Illustration der beiden Gründerinnen mit kurzem Text", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-ios-backmodus.jpg", alt: "iOS: Back-Modus Schritt 4 von 5 mit Timer und Familien-Modus", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-ios-blogger.jpg", alt: "iOS: Profil der Backstube mit Links und Rezepten", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-ios-anmeldung.jpg", alt: "iOS: Anmeldung für Blogs mit Formular und Schaltern", width: 780, height: 1688 }
          ]
        },
        {
          type: "screens",
          variant: "world",
          label: "Android-Screens von Keksfunkeln, seitlich scrollbar",
          caption: "Android – dieselben Screens nach Material Design: Navigationsleiste mit aktivem Feld, Material-Schalter, Statusleiste und Gesten-Leiste. Seitlich scrollbar.",
          images: [
            { src: "assets/img/projekte/keks-android-start.jpg", alt: "Android: Startscreen mit Logo, Illustration von Mama und Kind beim Backen und Button Los geht's", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-android-entdecken.jpg", alt: "Android: Entdecken: Suche, Kategorien, Rezept des Tages und leichte Rezepte", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-android-rezept.jpg", alt: "Android: Rezept Linzer Augen mit Zutatenliste und Stückzahl", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-android-gruenderinnen.jpg", alt: "Android: Über uns: Illustration der beiden Gründerinnen mit kurzem Text", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-android-backmodus.jpg", alt: "Android: Back-Modus Schritt 4 von 5 mit Timer und Familien-Modus", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-android-blogger.jpg", alt: "Android: Profil der Backstube mit Links und Rezepten", width: 780, height: 1688 },
            { src: "assets/img/projekte/keks-android-anmeldung.jpg", alt: "Android: Anmeldung für Blogs mit Formular und Schaltern", width: 780, height: 1688 }
          ]
        },
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/keks-poster.jpg",
            alt: "Werbeposter A3: Schriftzug Keksfunkeln, Überschrift Kekse wie aus dem Dorf, ein Handy mit der App vor einem verschneiten Dorf, links Omas Rezeptkarte für Vanillekipferl, rechts ein rosa Notizzettel mit Lebkuchen-Cookies, unten: Bald im App Store und bei Google Play, powered by Michaela & Carina",
            width: 1191,
            height: 1684,
            maxWidth: 520,
            link: true
          },
          caption: "Werbeposter (A3): Omas Rezeptkarte trifft den Notizzettel vom Food-Blog – genau das bringt die App zusammen."
        },
        {
          type: "text",
          title: "Gestaltung",
          list: [
            "Dunkelrot und Gold für Weihnachtsstimmung, helle Schrift auf dunklem Grund",
            "Zwei Plattformen: iOS nach Apple HIG und Android nach Material Design",
            "Familien-Modus: Schritte für Kinder sind markiert, den Ofen übernehmen die Erwachsenen"
          ]
        },
        {
          type: "note",
          text: "Das Projekt ist noch in Arbeit. Die Screens werden weiter überarbeitet."
        }
      ]
    }
  },
  {
    id: "pink-hagenberg",
    group: "main",
    featured: false,
    title: "Pink Hagenberg",
    year: "2026",
    kind: "Gruppenprojekt zu sechst · Branding & Businessplan",
    badge: "In Arbeit",
    teaser: "Ein Campus-Merch-Label von Frauen in der Technik: Sticker, Tote Bags und Hoodies, finanziert durch Webdesign. Ich habe Logo, Marke, die Merch-Designs und den Businessplan gestaltet.",
    tags: [
      "Branding",
      "Merch-Design",
      "Businessplan"
    ],
    image: {
      src: "assets/img/projekte/pink-cover.jpg?v=3",
      alt: "Entwurf des schwarzen Pink-Hagenberg-Hoodies vorne und hinten mit dem Code .hagenberg { color: pink; } auf rosa Hintergrund.",
      width: 1200,
      height: 720,
      position: "50% 50%"
    },
    detail: {
      lead: "Pink Hagenberg ist ein Businessplan aus dem Kurs Agiles Leadership. Wir sind sechs Studentinnen und wollen Frauen in der Technik am Campus sichtbar machen: mit Merch, Events und einer Community. Das Geld dafür soll aus Webdesign-Aufträgen für Vereine und kleine Firmen kommen. Im Team war ich für das Design zuständig: für die Marke, das Merch und die Gestaltung des Businessplans.",
      facts: [
        { label: "Team", value: "Sechs Studentinnen, agil mit Scrum" },
        { label: "Mein Teil", value: "Logo, Marke, Merch-Designs und Gestaltung des Businessplans" },
        { label: "Kurs", value: "Agiles Leadership, FH OÖ Hagenberg" },
        { label: "Stand", value: "Businessplan im Wintersemester 2026/27" }
      ],
      blocks: [
        {
          type: "figure",
          image: { src: "assets/img/projekte/pink-hoodie.jpg", alt: "Entwurf des schwarzen Hoodies: vorne klein <pink/>, hinten .hagenberg { color: pink; } und Campus Hagenberg", width: 1060, height: 674, maxWidth: 760 },
          caption: "Entwurf für den Hoodie, vorne und hinten. Die Idee: Code als Botschaft, Pink als Haltung."
        },
        {
          type: "figure",
          image: { src: "assets/img/projekte/pink-merch.jpg", alt: "Das Merch im Überblick: Sticker, Tote Bag, Hoodie und T-Shirt mit Preisen", width: 1060, height: 454, maxWidth: 760 },
          caption: "Das Merch im Überblick: Sticker, Tote Bag aus Bio-Baumwolle, Hoodie und ab Jahr 2 ein T-Shirt."
        },
        {
          type: "text",
          title: "Was mir wichtig war",
          list: [
            "Eine Marke, die man sofort erkennt: <pink/> als kleines Zeichen auf jedem Teil",
            "Code-Sprache als Gestaltungsmittel, damit sich Leute aus der Technik angesprochen fühlen",
            "Sticker als günstiger Einstieg, damit wirklich alle mitmachen können",
            "Ein eigener Sticker <ally/> für alle, die uns unterstützen wollen"
          ]
        },
        {
          type: "note",
          text: "Gruppenprojekt: Inhalte, Zahlen und Marketing des Businessplans hat das ganze Team erarbeitet, die Gestaltung war mein Teil. Die Sticker mit den Tier-Motiven hat eine Kollegin gezeichnet, deshalb zeige ich sie hier nicht."
        }
      ]
    }
  },
  {
    id: "ahoi",
    group: "main",
    featured: false,
    title: "Ahoi Familienzeit",
    year: "2026",
    kind: "Übungsprojekt · allein gestaltet",
    badge: null,
    teaser: "Eine App, mit der Familien Events in Oberösterreich finden und buchen – und ein CMS, in dem Veranstalter ihre Events verwalten. Überarbeitet nach Apples Human Interface Guidelines.",
    tags: [
      "iOS-Komponenten",
      "App & CMS",
      "Figma"
    ],
    image: {
      src: "assets/img/projekte/ahoi-cover.jpg",
      alt: "Drei Screens der App Ahoi Familienzeit auf dunkelblauem Hintergrund: Entdecken, Startscreen mit Weihnachtsmütze und Ticket mit QR-Code.",
      width: 1200,
      height: 655,
      position: "50% 30%"
    },
    detail: {
      lead: "Ahoi Familienzeit ist eine App für Familien in Oberösterreich: Events finden, Tickets buchen und gemeinsam etwas erleben – oder auch mal Zeit für sich. Dazu gehört ein CMS, in dem Veranstalter ihre Events verwalten. Ich habe das Projekt allein gestaltet und danach nach Apples Human Interface Guidelines überarbeitet.",
      facts: [
        { label: "Team", value: "Einzelarbeit" },
        { label: "Umfang", value: "iOS-App und CMS für Veranstalter" },
        { label: "Methoden", value: "UI-Design mit nativen iOS-Komponenten" },
        { label: "Tool", value: "Figma" }
      ],
      blocks: [
        {
          type: "screens",
          variant: "world",
          label: "Screens von Ahoi Familienzeit, seitlich scrollbar",
          caption: "Start · Entdecken · Event · Ticket – seitlich scrollbar.",
          images: [
            { src: "assets/img/projekte/ahoi-hig-start.jpg", alt: "Startscreen „Gemeinsam was erleben – oder auch mal alleine.“", width: 402, height: 870 },
            { src: "assets/img/projekte/ahoi-hig-home.jpg", alt: "Entdecken mit Segmented Control „Mit Kind / Für mich“, Filtern und Tab-Leiste", width: 402, height: 870 },
            { src: "assets/img/projekte/ahoi-hig-detail.jpg", alt: "Event-Details als iOS-Liste mit Datum, Ort, Infos und Wetter", width: 402, height: 870 },
            { src: "assets/img/projekte/ahoi-hig-ticket.jpg", alt: "Ticket mit QR-Code und „Zu Apple Wallet hinzufügen“", width: 402, height: 870 }
          ]
        },
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/ahoi-hig-cms.jpg",
            alt: "CMS für Veranstalter mit Events, Buchungen und Status",
            width: 1400,
            height: 875,
            maxWidth: 760
          },
          caption: "Das CMS für Veranstalter: Events anlegen, Buchungen sehen, Status verwalten."
        },
        {
          type: "text",
          title: "Nativ nach Apple HIG",
          list: [
            "Tab-Leiste mit vier Bereichen",
            "Segmented Control „Mit Kind / Für mich“",
            "Gruppierte Listen für Datum, Ort und Infos",
            "„Zu Apple Wallet hinzufügen“ beim Ticket",
            "Tippflächen mindestens 44 pt, Schrift nach HIG: 17 pt Text, 34 pt Titel"
          ]
        }
      ]
    }
  },
  {
    id: "taskzilla",
    group: "main",
    featured: false,
    title: "TaskZilla",
    year: "2026",
    kind: "Gruppen- & Einzelarbeit · Visual Design",
    badge: null,
    teaser: "Eine Projektmanagement-App, die Aufgaben, Kalender und Team-Chat an einem Ort bündelt. Vom Wireframe bis zum High-Fidelity-Prototyp mit eigenem Design System – inklusive Redesign auf Basis eines Usability-Tests.",
    tags: [
      "Visual Design",
      "Design System",
      "Figma"
    ],
    image: {
      src: "assets/img/projekte/taskzilla.jpg",
      alt: "Login-Screen von TaskZilla: links der Slogan „Less chaos. More progress.“ mit Logo, rechts das Anmeldeformular mit blauem Log-in-Button.",
      width: 823,
      height: 602
    },
    detail: {
      lead: "„Planen. Zusammenarbeiten. Erledigen.“ Eine Projektmanagement-App, die Aufgaben, Kalender und Team-Chat an einem Ort bündelt, damit Teams nicht zwischen fünf Tools wechseln müssen.",
      facts: [
        {
          label: "Rolle",
          value: "Research, Personas & Wireframes im Team · High-Fidelity-Design allein"
        },
        {
          label: "Tools",
          value: "Figma, Figma Make"
        }
      ],
      blocks: [
        {
          type: "text",
          title: "Problem",
          paragraphs: [
            "Teams nutzen mehrere Tools gleichzeitig. Kommunikation ist verteilt, Verantwortlichkeiten sind unklar und der Überblick über Projekte und Deadlines fehlt."
          ]
        },
        {
          type: "text",
          title: "Vom Wireframe zum Design",
          paragraphs: [
            "Interviews mit 10 Personen, eine Konkurrenzanalyse, Personas und Low-Fidelity-Wireframes entstanden im Team unter dem Namen „Projectorganizer“. Ab dem Visual Design habe ich allein weitergearbeitet und der App den Namen TaskZilla gegeben: High-Fidelity-Prototyp mit eigenem Design System aus Farben, Typografie, Icons und dem Maskottchen Zilla."
          ]
        },
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/tz-casestudy.jpg",
            alt: "Titelbild der TaskZilla-Case-Study: links Logo mit Dinosaurier-Maskottchen und der Titel „Project Management & Team Collaboration Platform“, rechts ein Laptop mit dem Dashboard aus Chat, Fortschritt, Kalender und Aufgaben.",
            width: 672,
            height: 435
          },
          caption: "Titelbild meiner Case Study: TaskZilla als Projektmanagement- und Team-Plattform, rechts das finale Dashboard."
        },
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/tz-vorher-nachher.jpg",
            alt: "Vergleich des Logins: links das graue Wireframe, rechts das fertige Design mit Branding, Eingabefeldern mit Icons, blauem Log-in-Button und dem Satz „Less chaos. More progress.“",
            width: 1536,
            height: 1024
          },
          caption: "Login vorher und nachher: mehr Vertrauen durch Branding, klare Hierarchie und eine starke Call-to-Action."
        },
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/tz-logo.jpg",
            alt: "Links die Bildmarke von TaskZilla: ein grüner Dinosaurierkopf vor vier überlappenden Kärtchen in Blau und Grün. Rechts das Maskottchen Zilla im schwarzen TaskZilla-Hoodie mit Checkliste und Daumen hoch.",
            width: 2000,
            height: 1000
          },
          caption: "Bildmarke und Maskottchen Zilla: der Dino begleitet durch die App und macht Aufgaben weniger trocken."
        },
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/tz-funktionen.jpg",
            alt: "Zwei Screens aus dem High-Fidelity-Prototyp: links das Formular „Neues Projekt“ mit Name, Beschreibung, Deadline, Teammitgliedern und Teamleitung, rechts das Aufgaben-Board mit den Spalten To-do und Work in Progress.",
            width: 1822,
            height: 672
          },
          caption: "Projekt anlegen und Aufgaben im Board: Deadline, Team und Teamleitung werden gleich beim Anlegen festgelegt."
        },
        {
          type: "text",
          title: "Vom Test zur Lösung",
          paragraphs: [
            "Aus dem Usability-Test im Team habe ich vier Probleme abgeleitet und im High-Fidelity-Design gelöst."
          ]
        },
        {
          type: "columns",
          columns: [
            {
              title: "Problem im Test",
              list: [
                "Unklare Icons (8 von 9 Personen)",
                "Fehlende Home-Navigation (7 von 9)",
                "Chat nicht eindeutig auffindbar (6 von 9)",
                "Unklare Projektvisualisierung (6 von 9)"
              ]
            },
            {
              title: "Meine Lösung",
              list: [
                "Icons überarbeitet",
                "Home-Button eingebaut",
                "Chat klar benannt und sichtbarer platziert",
                "Fortschritt farblich vereinheitlicht und eine eigene Übersicht ergänzt"
              ]
            }
          ]
        },
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/tz-screens.jpg",
            alt: "Zwei Screens aus dem High-Fidelity-Prototyp: links das Dashboard mit Seitennavigation, Chat, Fortschritts-Diagramm, Kalender und Aufgaben, rechts der Team-Chat mit mehreren Nachrichten.",
            width: 1267,
            height: 480
          },
          caption: "Dashboard und Team-Chat im fertigen Design: Home-Navigation, klar benannter Chat und einheitliche Fortschrittsanzeige."
        },
        {
          type: "text",
          title: "Später überarbeitet",
          paragraphs: [
            "Nach dem Kurs habe ich drei Screens neu aufgebaut – mit klarer Schrift-Hierarchie, einem festen Abstandsraster, gleichen Karten und echten Beispielinhalten statt „Project 1“. Farben, Logo und der Dino sind geblieben."
          ]
        },
        {
          type: "screens",
          variant: "desktop",
          label: "Überarbeitete TaskZilla-Screens (Web-App), seitlich scrollbar",
          images: [
            { src: "assets/img/projekte/tz-neu-dashboard.jpg", alt: "Überarbeitetes Dashboard mit Kennzahlen, Aufgaben, Fortschritt und Team-Chat", width: 1440, height: 1024 },
            { src: "assets/img/projekte/tz-neu-tasks.jpg", alt: "Überarbeitetes Kanban-Board mit To do, In progress und Done", width: 1440, height: 1024 },
            { src: "assets/img/projekte/tz-neu-overview.jpg", alt: "Überarbeitete Projekt-Übersicht mit Team, Meilensteinen und Terminen", width: 1440, height: 1024 }
          ],
          caption: "Überarbeitet: Dashboard · Tasks · Projekt-Übersicht. Seitlich scrollbar."
        },
        {
          type: "text",
          title: "Was ich mitnehme",
          list: [
            "Testergebnisse direkt ins Redesign übernehmen: erst verstehen, was nicht funktioniert, dann gezielt verbessern",
            "Klarheit schafft Usability: verständliche Icons und eine klare Hierarchie machen den Unterschied",
            "Die größte Herausforderung war, viele Funktionen unter einen Hut zu bringen und trotzdem einfach zu bleiben"
          ]
        }
      ]
    }
  },
  {
    id: "io-bot",
    group: "main",
    featured: false,
    title: "IO-Bot",
    year: "2026",
    kind: "Elective · Gruppenprojekt",
    badge: null,
    teaser: "Ein KI-Assistent für das International Office der FH OÖ. Ich habe den Use Case „Finanzierung und Stipendien“ konzipiert und in Copilot Studio umgesetzt.",
    tags: [
      "Conversational UX",
      "Copilot Studio",
      "Dialog-Design"
    ],
    image: {
      src: "assets/img/projekte/io-bot-karte.jpg?v=2",
      alt: "Screenshot aus dem IO-Bot: Nach der Frage nach Funding and Scholarships fragt der Bot, ob das Ziel schon feststeht, und bietet drei Antworten an: Partneruni der FH OÖ, Nicht-Partneruni (Freemover) oder noch nicht entschieden.",
      width: 1200,
      height: 750,
      position: "50% 50%",
      frame: false
    },
    detail: {
      lead: "Ein KI-Agent in Microsoft Copilot Studio, der Studierenden vor dem Auslandssemester rund um die Uhr Fragen beantwortet – auch wenn das International Office nicht besetzt ist.",
      facts: [
        {
          label: "Meine Rolle",
          value: "Co-Teamleitung · Use Case „Finanzierung und Stipendien“"
        },
        {
          label: "Team",
          value: "Gruppenprojekt im Elective (freiwillig gewähltes Wahlfach)"
        },
        {
          label: "Methoden",
          value: "Use-Case-Analyse, Dialog-Design"
        },
        {
          label: "Tool",
          value: "Microsoft Copilot Studio"
        }
      ],
      blocks: [
        {
          type: "text",
          title: "Mein Teil",
          list: [
            "Gemeinsam mit einer Kollegin die Teamleitung übernommen: Aufgaben und Use Cases verteilt, auf die Einhaltung der Termine geachtet und den Abschlussbericht vorbereitet",
            "Use Case „Finanzierung und Stipendien“ übernommen (von vier Use Cases im Team): Welche Förderung passt zu meinem Auslandssemester?",
            "Typische Fragen gesammelt und die Unterlagen des International Office geprüft",
            "Den Dialog geplant und in Copilot Studio umgesetzt: Rückfragen, Verzweigungen nach Zielland und eine Stipendiensuche in grants.at"
          ]
        },
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/io-topic-copilot.png",
            alt: "Aufbau des Topics in Copilot Studio: Nach der Frage nach dem Ziel verzweigt der Dialog in Partneruni, Freemover und noch offen, prüft Erasmus+, nennt weitere Förderungen und bietet eine Stipendiensuche an.",
            width: 1400,
            height: 1910,
            maxWidth: 260,
            link: true
          },
          caption: "Aufbau des Dialogs in Copilot Studio – zum Vergrößern anklicken."
        },
        {
          type: "text",
          title: "Wichtigste Entscheidung",
          paragraphs: [
            "Der Bot nennt keine konkreten Förderbeträge – sie hängen von Budget, Zielland und Dauer ab. Eine falsche Zahl würde mehr schaden als helfen, deshalb verweist er für Details an das International Office."
          ]
        }
      ]
    }
  },
  {
    id: "poster",
    group: "main",
    featured: false,
    title: "Emotional Effects",
    year: "FH",
    kind: "Einzelarbeit · Postergestaltung",
    badge: null,
    teaser: "Ein wissenschaftliches Poster, das eine Studie verständlich aufbereitet: Wie reagieren Menschen aus individualistischen und kollektivistischen Kulturen emotional auf unterschiedliche Produktformen?",
    tags: [
      "Informationsdesign",
      "Layout",
      "Canva"
    ],
    image: {
      src: "assets/img/projekte/poster-emotional-effects.jpg",
      alt: "Poster „Emotional Effects of Product Form in Individualist and Collectivist Cultures“ mit Illustrationen, Kaffeemaschinen und farbigen Infokästen in Dunkelrot und Gelb.",
      width: 1241,
      height: 1755,
      position: "50% 8%"
    },
    detail: {
      lead: "„Emotional Effects of Product Form in Individualist and Collectivist Cultures“: Ein A4-Poster, das eine Studie zu Produktdesign und Kultur auf einen Blick zusammenfasst – von der Fragestellung über die Methode bis zu den Ergebnissen.",
      facts: [
        {
          label: "Fach",
          value: "International Web Project"
        },
        {
          label: "Thema",
          value: "Produktform und Kultur"
        },
        {
          label: "Quelle",
          value: "Amirkhizi et al. (2023)"
        },
        {
          label: "Format",
          value: "A4-Poster, gestaltet in Canva"
        }
      ],
      blocks: [
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/poster-emotional-effects.jpg",
            alt: "Das ganze Poster: oben Titel und Einleitung, in der Mitte Methode und Ergebnisse im Vergleich USA/Deutschland und Iran, unten kulturelle Perspektive, Grenzen der Studie und die Kernaussage „Design is not universal.“",
            width: 1241,
            height: 1755,
            maxWidth: 560
          },
          caption: "Das fertige Poster."
        },
        {
          type: "text",
          title: "Aufbau",
          list: [
            "Titel und Einleitung: Worum geht es in der Studie und was ist ihr Ziel?",
            "Methode: Teilnehmende aus den USA, Deutschland und dem Iran, fünf Kaffeemaschinen als Produktformen, acht Emotionen auf einer Skala von 1 bis 7",
            "Ergebnisse im direkten Vergleich: individualistische und kollektivistische Kulturen nebeneinander",
            "Abschluss: kulturelle Perspektive, Grenzen der Studie und die Kernaussage, dazu ein QR-Code zur ganzen Studie"
          ]
        },
        {
          type: "text",
          title: "Gestaltung",
          list: [
            "Das „VS“ ganz oben macht den Vergleich der beiden Kulturen sofort sichtbar",
            "Klare Kästen mit Icons gliedern die Inhalte, so kann man das Poster schnell überfliegen",
            "Die wichtigste Aussage ist hervorgehoben: „Design is not universal.“"
          ]
        },
        {
          type: "text",
          title: "Was ich gelernt habe",
          paragraphs: [
            "Eine ganze Studie auf ein A4-Poster zu bringen heißt vor allem: weglassen. Ich musste entscheiden, was wirklich wichtig ist, und es so ordnen, dass man das Poster in wenigen Sekunden versteht."
          ]
        }
      ]
    }
  },
  {
    id: "vier-gewinnt",
    group: "coding",
    featured: false,
    title: "Vier gewinnt",
    year: "FH",
    kind: "Einzelarbeit · JavaScript",
    badge: null,
    teaser: "Das Spiel im Browser, als „Game of Thrones Edition“: Daenerys gegen Arya. Spielfeld, Spielzüge und Gewinnprüfung habe ich mit HTML, CSS und JavaScript selbst programmiert.",
    tags: [
      "JavaScript",
      "HTML & CSS",
      "Spiellogik"
    ],
    image: {
      src: "assets/img/projekte/vier-gewinnt.jpg",
      alt: "Screenshot des Spiels: Titel „Game of Thrones Edition: Daenerys Targaryen vs Arya Stark“, Eingabefeld für die Spalte, Button „Drop Stone“ und das leere Spielfeld vor dem Eisernen Thron.",
      width: 870,
      height: 870,
      position: "50% 0"
    },
    detail: {
      lead: "Der Spieleklassiker im Browser, umgesetzt als „Game of Thrones Edition“: Daenerys Targaryen tritt gegen Arya Stark an, wer zuerst vier Steine in einer Reihe hat, gewinnt den Eisernen Thron.",
      facts: [
        {
          label: "Art",
          value: "Programmier-Übung an der FH"
        },
        {
          label: "Technik",
          value: "HTML, CSS, JavaScript-Module"
        },
        {
          label: "Layout",
          value: "CSS Grid und Flexbox"
        },
        {
          label: "Schrift",
          value: "Yusei Magic"
        }
      ],
      blocks: [
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/vier-gewinnt.jpg",
            alt: "Screenshot des Spiels mit Titel, Spalteneingabe, Drop-Stone-Button und dem Spielfeld aus sieben mal sechs Feldern vor dem Eisernen Thron.",
            width: 870,
            height: 870,
            maxWidth: 520
          },
          caption: "Das Spielfeld im Browser: Spalte eingeben, Stein fallen lassen."
        },
        {
          type: "text",
          title: "So funktioniert es",
          list: [
            "Die Spielerin gibt eine Spalte von 1 bis 7 ein und lässt mit „Drop Stone“ ihren Stein fallen.",
            "Das Spielfeld ist ein CSS-Grid aus sieben Spalten, die Steine werden per JavaScript gesetzt.",
            "Unter den Avataren zeigt ein Button auf Klick ein GIF mit Infos zur Figur.",
            "Wer gerade am Zug ist, wird angezeigt. Bei einem Sieg leuchten die vier Gewinnfelder golden auf, und die Siegerin erscheint auf dem Thron."
          ]
        },
        {
          type: "text",
          title: "Was ich gelernt habe",
          paragraphs: [
            "Am kniffligsten war die Gewinnprüfung: Nach jedem Stein muss das Programm in vier Richtungen schauen, waagrecht, senkrecht und in beide Diagonalen. Dabei habe ich gelernt, ein Problem in kleine Schritte zu zerlegen."
          ]
        }
      ]
    }
  },
  {
    id: "uhr",
    group: "coding",
    featured: false,
    title: "Back to the Future",
    year: "FH",
    kind: "Einzelarbeit · JavaScript",
    badge: null,
    teaser: "Eine analoge und eine digitale Uhr, die live mitlaufen, dazu ein Button, der die aktuelle Zeit speichert. Verpackt in runde Kacheln auf einem Weltraum-Hintergrund.",
    tags: [
      "JavaScript",
      "DOM",
      "Date-Objekt"
    ],
    image: {
      src: "assets/img/projekte/uhr-screenshot.jpg",
      alt: "Ausschnitt der Uhr-Seite: runde Kacheln mit analoger Uhr über einem Geier-Foto und digitaler Uhr auf einem flauschigen Monster, vor einem dunkelblauen Weltraum-Hintergrund.",
      width: 1590,
      height: 780,
      position: "36% 50%"
    },
    detail: {
      lead: "Eine Uhr im Browser, inspiriert vom Filmklassiker: eine analoge Uhr mit Stunden-, Minuten- und Sekundenzeiger und eine digitale Anzeige daneben, beide laufen live mit.",
      facts: [
        {
          label: "Art",
          value: "Programmier-Übung an der FH"
        },
        {
          label: "Technik",
          value: "HTML, CSS, JavaScript-Module"
        },
        {
          label: "Funktion",
          value: "Analoge und digitale Uhr"
        },
        {
          label: "Extra",
          value: "Zeit speichern per Button"
        }
      ],
      blocks: [
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/uhr-screenshot.jpg",
            alt: "Screenshot der Uhr-Seite: fünf runde Kacheln auf einem dunkelblauen Weltraum-Hintergrund. Von links: ein Knopf mit „Help is on the way“, die analoge Uhr über dem Foto eines Geiers, die digitale Uhr mit 14:55:22 auf einem flauschigen Monster, der Button „Save Time here“ und ein Skelett, das auf einer Veranda wartet.",
            width: 1590,
            height: 780
          },
          caption: "Die fertige Seite: analoge und digitale Uhr, der „Save Time here“-Button und ein Augenzwinkern zum Thema Warten."
        },
        {
          type: "text",
          title: "So funktioniert es",
          list: [
            "Die Zeiger der analogen Uhr werden jede Sekunde per JavaScript gedreht, passend zur aktuellen Uhrzeit.",
            "Die digitale Uhr zeigt dieselbe Zeit als Text an.",
            "Mit „Save Time here“ wird der aktuelle Zeitpunkt gespeichert."
          ]
        },
        {
          type: "text",
          title: "Was ich gelernt habe",
          paragraphs: [
            "Ich habe gelernt, die Uhrzeit in Winkel umzurechnen: Eine Minute entspricht 6 Grad, eine Stunde 30 Grad. Damit die Uhr live läuft, aktualisiert JavaScript die Zeiger jede Sekunde."
          ]
        }
      ]
    }
  },
  {
    id: "grader",
    group: "coding",
    featured: false,
    title: "Grader3000",
    year: "FH",
    kind: "Einzelarbeit · JavaScript",
    badge: null,
    teaser: "Ein Notenrechner für die Lehrveranstaltung ISC: Punkte aus acht Übungen, Klausur und Anwesenheit eintragen, und die Seite rechnet das Ergebnis aus.",
    tags: [
      "JavaScript",
      "Formulare",
      "Berechnung"
    ],
    image: {
      src: "assets/img/projekte/grader3000.jpg",
      alt: "Screenshot des Notenrechners: Überschrift „ISC Notenrechner für unseren Lieblingsprofessor“, Eingabefelder für acht Übungen, Klausur und Anwesenheit, dahinter ein unscharfes Code-Foto in Lila.",
      width: 1880,
      height: 846,
      position: "0 0"
    },
    detail: {
      lead: "„ISC Notenrechner für unseren Lieblingsprofessor“: Eine kleine Web-App, in die man die Punkte aus acht Übungen, der Klausur und der Anwesenheit einträgt, und die daraus das Ergebnis berechnet.",
      facts: [
        {
          label: "Art",
          value: "Programmier-Übung an der FH"
        },
        {
          label: "Technik",
          value: "HTML, CSS, JavaScript"
        },
        {
          label: "Eingaben",
          value: "8 Übungen, Klausur, Anwesenheit"
        },
        {
          label: "Ausgabe",
          value: "Ergebnis"
        }
      ],
      blocks: [
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/grader3000.jpg",
            alt: "Screenshot des Notenrechners mit Eingabefeldern für acht Übungen, Klausur und Anwesenheit vor einem unscharfen Code-Foto in Lila, oben rechts drei Bilder.",
            width: 1880,
            height: 846
          },
          caption: "Die Eingabemaske: Übungen, Klausur und Anwesenheit, darunter das Ergebnis."
        },
        {
          type: "text",
          title: "So funktioniert es",
          list: [
            "Für jede der acht Übungen, die Klausur und die Anwesenheit gibt es ein eigenes Eingabefeld.",
            "JavaScript liest die Werte aus und berechnet daraus das Ergebnis.",
            "Das Ergebnis erscheint direkt auf der Seite."
          ]
        },
        {
          type: "text",
          title: "Was ich gelernt habe",
          paragraphs: [
            "Ich habe gelernt, Eingaben aus Formularfeldern auszulesen und als Zahlen weiterzuverwenden. Dabei musste ich auch an leere oder falsche Eingaben denken."
          ]
        }
      ]
    }
  },
  {
    id: "haushalts-bot",
    group: "coding",
    featured: false,
    title: "Haushalts-Bot",
    year: "FH",
    kind: "Elective · Einzelarbeit · UiPath",
    badge: null,
    teaser: "Ein Software-Roboter für den Alltag: Er liest Putzplan, Wäsche und Musik aus Excel, zeigt, was heute fällig ist und wie lange es dauert, und startet die passende Musik dazu.",
    tags: [
      "RPA",
      "UiPath",
      "Excel-Automatisierung"
    ],
    image: {
      src: "assets/img/projekte/rpa-karte.jpg?v=4",
      alt: "Dialogfenster „Dein Haushalts-Bot“: Heute fällig (45 Min): Staubsaugen (20 Min) und Bad putzen (25 Min). Darunter die Frage „Welche Musik willst du dazu?“ mit den Optionen Chillig, Energie und Fokus.",
      width: 640,
      height: 900,
      position: "50% 88%"
    },
    detail: {
      lead: "Im Elective „Robotic Process Automation“ habe ich einen eigenen Use Case umgesetzt: einen Bot, der statt Bürodaten den Haushalt organisiert – mit denselben Bausteinen, die Firmen für echte Abläufe nutzen.",
      facts: [
        {
          label: "Art",
          value: "Elective „Robotic Process Automation“ (freiwillig gewähltes Wahlfach)"
        },
        {
          label: "Tool",
          value: "UiPath Studio"
        },
        {
          label: "Daten",
          value: "Excel mit den Blättern Putzplan, Wäsche und Musik"
        },
        {
          label: "Extra",
          value: "Musikauswahl über YouTube"
        }
      ],
      blocks: [
        {
          type: "figure",
          image: {
            src: "assets/img/projekte/rpa-workflow.jpg",
            alt: "Links der Workflow in UiPath Studio: Excel Process Scope, Use Excel File mit der Datei Haushalt.xlsx und mehrere Read-Range-Aktivitäten für die Tabellenblätter Putzplan, Wäsche und Musik. Rechts der Dialog des Bots mit den heute fälligen Aufgaben und der Musikauswahl.",
            width: 1178,
            height: 840
          },
          caption: "Links der Workflow in UiPath Studio, rechts das Ergebnis: Der Bot zeigt die Aufgaben des Tages und fragt nach der Musik."
        },
        {
          type: "text",
          title: "So funktioniert es",
          list: [
            "Der Bot öffnet die Excel-Datei und liest die Tabellenblätter „Putzplan“, „Wäsche“ und „Musik“.",
            "Er sucht die Aufgaben heraus, die heute fällig sind, und rechnet die Gesamtzeit zusammen.",
            "In einem Dialog zeigt er das Ergebnis und fragt nach der Stimmung: Chillig, Energie oder Fokus.",
            "Danach öffnet er die passende Playlist auf YouTube, hinterlegt im Tabellenblatt „Musik“."
          ]
        }
      ]
    }
  },
  {
    id: "moebel-app",
    group: "coding",
    featured: false,
    title: "Möbel-Liste App",
    year: "FH",
    kind: "Einzelarbeit · Python",
    badge: null,
    teaser: "Eine Konsolen-App für den Einzug: Möbel auf eine Einkaufsliste setzen, als gekauft abhaken, das Budget im Blick behalten und Möbelhäuser in Linz finden.",
    tags: [
      "Python",
      "Unittests",
      "Dictionaries"
    ],
    terminal: {
      title: "moebel_app.py",
      lines: [
        {
          text: "🛋️ Möbel-App-Menü 🛋️"
        },
        {
          text: "1. Möbelhäuser anzeigen"
        },
        {
          text: "2. Neues Möbelstück hinzufügen"
        },
        {
          text: "3. Offene Möbel anzeigen"
        },
        {
          text: "4. Möbel kaufen"
        },
        {
          text: "…"
        },
        {
          text: "Auswahl (1–9): ",
          input: "4"
        },
        {
          text: "Offene Möbel: ['bett', 'kommode', 'sofa']"
        },
        {
          text: "Welches Möbel kaufen? ",
          input: "bett"
        },
        {
          text: "Möbel gekauft!",
          success: true
        }
      ]
    },
    detail: {
      lead: "Eine kleine Python-App für die Konsole, die beim Ein- oder Umzug hilft: Sie fragt zuerst nach der Wohnung und führt dann über ein Menü durch die Einkaufsliste für Möbel.",
      facts: [
        {
          label: "Art",
          value: "Programmier-Übung an der FH"
        },
        {
          label: "Sprache",
          value: "Python"
        },
        {
          label: "Bedienung",
          value: "Menü in der Konsole (1–9)"
        },
        {
          label: "Getestet",
          value: "mit Unittests"
        }
      ],
      blocks: [
        {
          type: "text",
          title: "Was die App kann",
          list: [
            "Persönliche Daten und Wohnung erfassen: Name, Größe, Zimmer, Personen",
            "Möbel auf die Einkaufsliste setzen, umbenennen und als gekauft abhaken",
            "Offene und gekaufte Möbel getrennt anzeigen",
            "Ein Budget festlegen und jederzeit ändern",
            "Möbelhäuser in Linz anzeigen, mit Link zu weiteren Infos"
          ]
        },
        {
          type: "text",
          title: "Aufbau des Codes",
          list: [
            "Alle Daten liegen in einem Dictionary: Name, Wohnung, offene und gekaufte Möbel, Budget",
            "Logik-Funktionen sind der „Motor“: Sie verändern nur die Daten und lassen sich deshalb mit Unittests prüfen",
            "Benutzer-Funktionen sind die „Bedienung“: Sie fragen mit input() nach und geben Rückmeldungen aus",
            "try/except fängt falsche Eingaben ab, z. B. Buchstaben beim Budget, damit das Programm nicht abstürzt"
          ]
        },
        {
          type: "code",
          title: "Ein Beispiel: Möbel kaufen",
          language: "python",
          code: "def moebel_kaufen(daten, name):\n    name = name.lower()  # Groß- und Kleinschreibung egal\n    if name in daten[\"offene_moebel\"]:\n        daten[\"offene_moebel\"].remove(name)\n        daten[\"gekaufte_moebel\"].append(name)\n        return True   # hat geklappt\n    return False      # Möbel steht nicht auf der Liste",
          caption: "Die Funktion gibt True oder False zurück – so kann ein Unittest einfach prüfen, ob der Kauf funktioniert hat."
        },
        {
          type: "text",
          title: "Was ich gelernt habe",
          paragraphs: [
            "Logik und Bedienung zu trennen: Weil die Logik-Funktionen nichts mit input() zu tun haben, kann ich sie mit Unittests prüfen, obwohl das Programm sonst fast nur aus Eingaben besteht.",
            "Schwierig war, an alle falschen Eingaben zu denken, zum Beispiel Buchstaben beim Budget. Mit try/except stürzt das Programm jetzt nicht mehr ab."
          ]
        }
      ]
    }
  }
];
