# JR Gartengestaltung Website

Responsive Unternehmenswebsite für JR Gartengestaltung und Rundum-Service in Ottweiler.

## Seiten

- `index.html` - Startseite, Leistungen, Ablauf und Kontakt
- `galerie.html` - separate Foto- und Videogalerie
- `impressum.html` - Impressum mit gekennzeichneten Pflicht-Platzhaltern
- `datenschutz.html` - Datenschutzerklärung mit Hosting-Platzhaltern

## Medien

- Projektfotos: `assets/fotos`
- Projektvideos: `assets/videos`
- Logo und Galerie-Platzhalter: `assets/images`

Hinweise zu Dateiformaten und Benennung stehen in den jeweiligen Medienordnern.

## Lokal starten

```powershell
py -m http.server 8080 --bind 127.0.0.1
```

Danach ist die Website unter `http://127.0.0.1:8080` erreichbar.

## Vor dem Livegang

1. Alle gelb markierten Platzhalter in `impressum.html` und `datenschutz.html` ersetzen.
2. Hosting-Anbieter, Serverstandort und Logfile-Speicherdauer bestätigen.
3. HTTPS aktivieren.
4. Nur Medien veröffentlichen, für die Nutzungs- und Persönlichkeitsrechte vorliegen.
5. Datenschutzerklärung erneut prüfen, sobald Cookies, Karten, externe Videos, Analyse- oder Marketingdienste ergänzt werden.
