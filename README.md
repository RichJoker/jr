# JR Gartengestaltung Website

Responsive statische Unternehmenswebsite für JR Gartengestaltung und Rundum-Service in Ottweiler.

## Seiten

- `index.html` - Startseite, Leistungen, Projektteaser, Markenentwicklung und Kontakt
- `galerie.html` - optimierte Projektgalerie mit Filterung und Lightbox
- `impressum.html` - Impressum mit Steuerangaben und markierten Pflicht-Platzhaltern
- `datenschutz.html` - Datenschutzerklärung mit Hosting-Platzhaltern

## Medien

- Galerie: `assets/images/gallery/`
- Markenmaterial: `assets/images/brand/`
- Logo, Favicons und Social Preview: `assets/images/`
- Herofoto: `assets/fotos/hero-garten.jpg`

Die Galerie nutzt jeweils ein Thumbnail (`*-thumb.webp`) und eine größere WebP-Datei für die Lightbox.

## Lokal starten

```powershell
py -m http.server 8080 --bind 127.0.0.1
```

Danach ist die Website unter `http://127.0.0.1:8080` erreichbar.

## Vor dem Livegang

1. Vollständigen Namen des Inhabers und Rechtsform in `impressum.html` und `datenschutz.html` ergänzen.
2. Hosting-Anbieter, Serverstandort und Logfile-Speicherdauer in `datenschutz.html` bestätigen.
3. HTTPS aktivieren.
4. Nur Medien veröffentlichen, für die Nutzungs- und Persönlichkeitsrechte vorliegen.
5. Datenschutzerklärung erneut prüfen, sobald Cookies, Karten, externe Videos, Analyse- oder Marketingdienste ergänzt werden.
