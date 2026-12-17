# Der Wichtel-Schlüssel – Escape B201

Point-and-Click-Escape-Room für die Klasse 5.3 am Smartboard. Die Weihnachtsferien stehen an, die Tür ist zu, der Wichtel hat den Schlüssel versteckt.
Engine nach `technikerleben/der-leere-baum`. Statisch, ohne Build: `index.html`, `js/game.js` (Szenen, Rätsel), `js/texte.js` (alle Texte).

- Bilder: `assets/img/bg|figuren|objekte/<name>.webp|png|jpg` – fehlt eins, erscheint ein Platzhalter.
- Stimmen: `assets/audio/stimmen/<id>.mp3` (ids siehe `texte.js`) – fehlt eine, liest die Browserstimme.
- Videos: `assets/video/intro.mp4`, `finale.mp4`, danach in `VIDEOS` in `game.js` eintragen.
- `?debug` zeigt Klickflächen. Test: `python3 tools/playtest.py`.
- Globus-Textur aus Natural Earth (gemeinfrei) über das npm-Paket world-atlas.
