# JR Gartengestaltung Website

Cleanes, responsives One-Page-Webdesign fuer **JR Gartengestaltung und Rundum-Service** in Ottweiler.

## Struktur

```text
.
├── index.html
├── assets
│   ├── css
│   │   └── styles.css
│   ├── js
│   │   └── main.js
│   └── images
│       ├── gallery-baum.svg
│       ├── gallery-erdarbeiten.svg
│       ├── gallery-garten.svg
│       └── gallery-pflege.svg
└── README.md
```

## Inhalte

- Premium-Look in Schwarz und Neon-Gruen
- Responsive Navigation mit Mobile-Menue
- Hero-Bereich mit Schnellkontakt
- Servicebereich fuer alle genannten Leistungen
- Interaktive Galerie-Tabs mit Platzhalterbildern
- Kontaktfeld mit `tel:`- und `mailto:`-Buttons
- Platzhalter fuer Impressum und Datenschutzerklaerung

## Lokal starten

Die Seite ist statisch und kann direkt im Browser geoeffnet werden:

```text
index.html
```

Alternativ kann ein lokaler Server genutzt werden:

```bash
python -m http.server 8000
```

Danach ist die Website unter `http://localhost:8000` erreichbar.

## Anpassung

Die Platzhalterbilder liegen unter `assets/images`. Sobald echte Projektbilder vorhanden sind, koennen die Bilddateien ersetzt und die `src`-Pfade in `index.html` angepasst werden.
