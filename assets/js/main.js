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
import { ProjectModel } from "./model/ProjectModel.js?v=20261220x";
import { PhotoModel } from "./model/PhotoModel.js?v=20261220x";
import { CvModel } from "./model/CvModel.js?v=20261220x";

import { HeroView } from "./view/HeroView.js?v=20261220x";
import { ProjectView } from "./view/ProjectView.js?v=20261220x";
import { PhotoView } from "./view/PhotoView.js?v=20261220x";
import { CvView } from "./view/CvView.js?v=20261220x";

import { HeroController } from "./controller/HeroController.js?v=20261220x";
import { ProjectController } from "./controller/ProjectController.js?v=20261220x";
import { PhotoController } from "./controller/PhotoController.js?v=20261220x";
import { NavController } from "./controller/NavController.js?v=20261220x";
import { LotusDepthController } from "./controller/LotusDepthController.js?v=20261220x";
import { ImpressumController } from "./controller/ImpressumController.js?v=20261220x";
import { DragonflyController } from "./controller/DragonflyController.js?v=20261220x";

// 1. Lotusblüte im Startbereich (braucht keine Daten, nur View + Controller)
// „new“ erzeugt ein Objekt aus einer Klasse (wie ein Bauplan → fertiges Haus).
// init() startet danach den Controller: Er zeichnet die Inhalte und meldet die Klicks an.
const heroController = new HeroController(new HeroView());
heroController.init();

// 1b. Mitscrollende Leiste oben
new NavController().init();

// 1c. Räumliche Lotus (Parallax bei Mausbewegung)
new LotusDepthController().init();

// 1d. Impressum-Fenster
new ImpressumController().init();

// Die Libelle fliegt zu „Schreib mir gerne“ und bringt die Farben der Lotus mit
new DragonflyController().init();

// 2. Projekte
const projectController = new ProjectController(new ProjectModel(), new ProjectView());
projectController.init();

// 3. Fotografie
const photoController = new PhotoController(new PhotoModel(), new PhotoView());
photoController.init();

// 4. Werdegang – so einfach, dass kein eigener Controller nötig ist:
//    Daten aus dem Model holen und von der View anzeigen lassen.
new CvView().render(new CvModel().getColumns());
