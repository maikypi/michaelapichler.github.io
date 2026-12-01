/*
 * MAIN.JS – der Startpunkt
 * ---------------------------------------------------------------
 * Diese Datei wird von index.html geladen. Sie macht nur eines:
 * Models, Views und Controller erzeugen und miteinander verbinden.
 *
 *   Model       = Daten        (Was gibt es?)
 *   View        = Darstellung  (Wie sieht es aus?)
 *   Controller  = Steuerung    (Was passiert bei einem Klick?)
 *
 * Der Controller bekommt Model und View übergeben und „redet“ mit
 * beiden. Model und View kennen sich gegenseitig NICHT.
 */

// „import“ holt eine Klasse aus einer anderen Datei.
// Die andere Datei muss sie dafür mit „export“ freigeben.
import { ProjectModel } from "./model/ProjectModel.js";
import { PhotoModel } from "./model/PhotoModel.js";
import { CvModel } from "./model/CvModel.js";

import { HeroView } from "./view/HeroView.js";
import { ProjectView } from "./view/ProjectView.js";
import { PhotoView } from "./view/PhotoView.js";
import { CvView } from "./view/CvView.js";

import { HeroController } from "./controller/HeroController.js";
import { ProjectController } from "./controller/ProjectController.js";
import { PhotoController } from "./controller/PhotoController.js";

// 1. Lotusblüte im Startbereich (braucht keine Daten, nur View + Controller)
// „new“ erzeugt ein Objekt aus einer Klasse (wie ein Bauplan → fertiges Haus).
// init() startet danach den Controller: Er zeichnet die Inhalte und meldet die Klicks an.
const heroController = new HeroController(new HeroView());
heroController.init();

// 2. Projekte
const projectController = new ProjectController(new ProjectModel(), new ProjectView());
projectController.init();

// 3. Fotografie
const photoController = new PhotoController(new PhotoModel(), new PhotoView());
photoController.init();

// 4. Werdegang – so einfach, dass kein eigener Controller nötig ist:
//    Daten aus dem Model holen und von der View anzeigen lassen.
new CvView().render(new CvModel().getColumns());
