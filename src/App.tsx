// App.tsx – wiederhergestellter Einstieg (REA-Recovery +
// spätere Anpassungen). Enthält Layer-Importe, Panel-Steuerung,
// zentrale Navigation, Live-Sonnen-/Mondpunkte und Backend-URL.
// Stand: Rekonstruiert aus APK-Bundle + REA-JS-Dekompilierung.

import './App.css';
import MapCanvas from './components/MapCanvas';
import './styles.css';
import './solar/model.css';
import './solar/NativeModelControls';
import './solar/ModelObserverControls';
import './solar/ModelPanel';
import './solar/CelestialLayer';
import './solar/trail.ts';
import './solar/trail.worker.ts';
import './satellites/useSatelliteTrail';
import './satellites/SatelliteTrailLayer';
import './satellites/SatelliteTrailControls';
import './weather/WeatherCanvas';
import './weather/WeatherRenderer';
import './weather/WeatherPanel';
import './human/HumanRenderer';
import './human/HumanLayer';
import './airtraffic/AirTrafficLayer';
import './airtraffic/AirTrafficControls';
import './ocean/OceanCanvas';
import './ocean/OceanControls';
import './human/HumanControls';
import './solar/ModelPanel';
import './solar/NativeModelControls';
import './solar/ModelObserverControls';
import './solar/ModelPanel';
import { originalModelHtml } from './server/original-model';
import './solar/modelMath';
import './solar/modelMath.test';
import { getUserSkill } from './skills';
import { setupDatabase } from './database';
