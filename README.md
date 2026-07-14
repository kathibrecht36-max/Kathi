# Social Media Content Planer

Eine lokale Web-App zur Vorplanung von Social-Media-Content in einem Kalender –
für Facebook, Instagram, Pinterest und TikTok. Die App dient ausschließlich der
**Planung, Organisation und Vorbereitung** von Inhalten. Es findet **kein**
automatisches Posten über offizielle Plattform-APIs statt.

Die App läuft komplett lokal im Browser. Es gibt kein Server-Deployment, keine
Cloud-Anbindung, kein Login. Alle Daten (Posts, Bilder, Videos) werden
ausschließlich lokal im Browser gespeichert.

## Setup

```bash
npm install
npm run dev
```

Danach die App unter der von Vite ausgegebenen Adresse (`http://localhost:5173`)
im Browser öffnen. Ein Build für die produktive lokale Nutzung:

```bash
npm run build
npm run preview
```

## Architekturentscheidungen

### React + Vite statt Next.js

Next.js bringt vor allem Mehrwert durch serverseitige Features (SSR, API-Routes,
serverseitiges Rendering, Deployment-Infrastruktur). Da diese App explizit
**kein** Server-Deployment und **keine** Cloud-Anbindung haben soll, sondern rein
clientseitig im Browser läuft, bringt diese zusätzliche Komplexität keinen
Nutzen. React + Vite ist die schlankere Wahl: schneller Dev-Server, einfaches
`npm run dev`, und die App bleibt eine reine Client-Anwendung – genau das
Deployment-Modell, das gefordert ist ("läuft komplett lokal, kein Server
nötig").

### IndexedDB (via Dexie.js) statt SQLite

SQLite-Lösungen wie `better-sqlite3` benötigen native Node-Bindings und damit
einen lokalen Node-Prozess/Backend (oder eine Electron-Umgebung). Das
widerspricht der Anforderung "läuft mit `npm install && npm run dev` lokal im
Browser" ohne Backend. IndexedDB ist dagegen nativ im Browser verfügbar,
persistiert zuverlässig über Sitzungen hinweg, und kann große Binärdaten
(Bilder/Videos als `Blob`) effizient speichern – wichtig für die
Medien-Bibliothek. [Dexie.js](https://dexie.org/) wird als dünner,
TypeScript-freundlicher Wrapper um die native IndexedDB-API verwendet (u. a.
für reaktive Live-Queries via `dexie-react-hooks`), ohne die Daten jemals das
Gerät zu verlassen.

**Hinweis:** Da IndexedDB an den jeweiligen Browser gebunden ist, gehören die
Daten zu diesem Browser/Profil. Für Backups bzw. den Umzug auf ein anderes
Gerät oder einen anderen Browser steht der JSON-Export/Import in der
Übersicht-Ansicht zur Verfügung.

### Weitere Tech-Entscheidungen

- **TypeScript** durchgängig für Typsicherheit, insbesondere für die
  plattformspezifischen Content-Felder (jede Plattform hat eigene Pflichtfelder).
- **Tailwind CSS v4** für das Styling (über das offizielle `@tailwindcss/vite`-Plugin).
- **react-router-dom** (`HashRouter`) für die Navigation zwischen den vier
  Bereichen. `HashRouter` funktioniert auch bei rein lokalem Aufruf ohne
  Server-Routing-Konfiguration.
- **@dnd-kit** für Drag & Drop (Posts im Kalender zwischen Tagen verschieben,
  Posts im Board zwischen Status-Spalten verschieben).
- **date-fns** (mit deutschem Locale) für Datumsberechnungen und -formatierung.

## Funktionsübersicht

- **Kalender** (`/calendar`): Monats-, Wochen- und Tagesansicht, umschaltbar.
  Posts erscheinen farbcodiert nach Plattform als Kacheln am geplanten Datum.
  Drag & Drop verschiebt Posts auf andere Tage (die Uhrzeit bleibt erhalten).
  Filter nach Plattform und Status.
- **Board** (`/board`): Kanban-Ansicht nach Status (Idee → Entwurf → Bereit →
  Geplant → Veröffentlicht), nützlich für die Content-Vorbereitung, bevor ein
  festes Datum feststeht. Drag & Drop verschiebt Posts zwischen Status-Spalten.
- **Bibliothek** (`/library`): Verwaltung aller hochgeladenen Bilder/Videos,
  unabhängig vom Kalender, mit Tags/Kategorien und Wiederverwendung in mehreren
  Posts.
- **Übersicht** (`/reporting`): Einfache lokale Statistik (Posts pro Status,
  Posts pro Plattform und Monat), Kalender-Export als `.ics`-Datei sowie
  JSON-Export/Import als vollständiges Backup (inkl. Medien).

### Post-Erstellung

Ein Post kann für mehrere Plattformen gleichzeitig angelegt werden
(Cross-Posting-Planung) und erhält dabei für jede ausgewählte Plattform eine
eigene Textvariante (Caption, Hashtags getrennt vom Haupttext, Zeichenzähler
passend zum jeweiligen Plattform-Limit) sowie plattformspezifische
Zusatzfelder:

- **Instagram**: Post-Typ (Feed/Story/Reel), Standort-Tag
- **Facebook**: Post-Typ (Feed/Story), verlinkte Seite
- **Pinterest**: Pin-Titel, ausführliche Beschreibung, Ziel-Board, Ziel-Link
- **TikTok**: Sound/Musik-Notiz, Cover-Bild-Auswahl aus den zugeordneten Medien

Alle Standort-, Seiten- und Board-Angaben sind reine Freitextfelder zur
Dokumentation – es gibt keine Anbindung an echte Plattform-APIs.

## Datenmodell (Kurzüberblick)

- `Post`: Titel, Zielplattformen, plattformspezifischer Content (Caption,
  Hashtags, Zusatzfelder), zugeordnete Asset-IDs, Status, interne Notizen,
  geplantes Datum/Uhrzeit.
- `Asset`: Bild/Video als `Blob`, Name, Typ, Tags – unabhängig von einzelnen
  Posts verwaltet und mehrfach wiederverwendbar.

Siehe `src/types/index.ts` für die vollständigen Typdefinitionen.

## Projektstruktur

```
src/
  components/    UI-Komponenten (Kalender, Board, Bibliothek, Post-Formular, ...)
  pages/         Die vier Hauptansichten
  hooks/         React-Hooks für Datenzugriff (usePosts, useAssets, ...)
  db/            Dexie-Datenbankdefinition und Repository-Funktionen
  types/         TypeScript-Typdefinitionen
  utils/         Datumshilfen, ICS-Export, JSON-Backup
  constants/     Plattform- und Status-Metadaten (Farben, Labels, Limits)
```
