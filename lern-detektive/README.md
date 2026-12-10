# Lern-Detektive

Wahlmodule für die Klassen-AG der 5.3 zu Lernstrategien, Lernorten und Lernhindernissen.
Die Kinder wählen am Angebotsmarkt, welche Forschungsfrage sie bearbeiten wollen.
Planung und Literatur: Claude-Doc „Lern-Detektive – Wahlmodule zu Lernstrategien und Lernräumen (Klasse 5)“.

## Seiten

| Datei | Für wen | Inhalt |
| --- | --- | --- |
| `index.html` | alle | Startseite mit drei Wegen |
| `tafel.html` | Lehrkraft am Smartboard | Auftakt (Meinungslinie, Lupen, Angebotsmarkt), 9 Module als Folgen, Abschluss |
| `laptop.html` | Kinder zu zweit | 7 Stationen + Lernplatz-Pass |
| `karten.html` | Druck | Gesprächskarten (A5), Lupen-Karte, Lese-Leiter, optional Angebotskarten |
| `inhalt.js` | – | **alle Texte** – hier ändern, alle Seiten übernehmen es |
| `stil.css` | – | Design der 5.3 (Klassenblau, Minzgrün, Orange) |

## Module

| Nr. | Modul | Laptop-Station |
| --- | --- | --- |
| 1 | Lärm-Labor | Buchstabenjagd (Tafel spielt Rauschen, Sprache oder Gemurmel) |
| 2 | Wand-Detektive | Blick-Zähler |
| 3 | Licht-Forscher | – (Lese-Leiter-Karte) |
| 4 | Luft-Wächter | – (Gähn-Zähler an der Tafel) |
| 5 | Lernort-Expedition | – (Lernort-Karte an der Tafel, Lupen-Karte) |
| 6 | Handy und andere Ablenker | Gedanken-Knopf (Tasten A und L) |
| 7 | Mein Körper, mein Kopf | Akku-Check, Merk-Probe |
| 8 | Lerntrick-Test | Lerntrick-Test mit Nachtest |
| 9 | Zusammen oder allein? | Kopfrechen-Sprint |

## Ergebnisse für die Orchester-Kinder

Nur ein Teil der Klasse ist in der AG, die übrigen Kinder haben parallel Orchesterprobe. Deshalb endet jedes Modul an der Tafel mit zwei Folien:

1. **Forscher-Bericht** – die gesammelten Daten des Moduls erscheinen automatisch; die Kinder formulieren „Das haben wir herausgefunden“ und „Unser Tipp für euch“.
2. **Vorstellung planen** – die Kinder wählen selbst die Form (Experiment vorführen, Plakat, Interview, Video/Hörbeitrag, Quiz, Szene, Tafel, eigene Idee) und klären: Wer macht was? Material? Dauer? Was dürfen die anderen ausprobieren?

Auf der Startseite führt **📣 Ergebnisse vorstellen** durch die Vorstellung: Galerie aller Berichte, je Modul eine Präsentationsfolie, Rückmeldung der Orchester-Kinder und eine Reflexion der Vorstellenden.
In `karten.html` lassen sich die Berichte als A5-Karten drucken (auf demselben Rechner wie die Tafel öffnen).

## Bedienung Tafel

- Pfeiltasten oder ◀ ▶ blättern, `F` Vollbild, `Esc` zur Übersicht
- ⓘ Info zeigt Hintergrund, Gesprächskarten und Pass-Frage des Moduls
- Stimmen, Sammelflächen, Zähler und Lernort-Karte bleiben im Browser gespeichert (localStorage)
- Deep-Link: `tafel.html#m3/2` = Modul 3, Folie 2
- Lärm-Labor: „Jemand redet“ nutzt die Sprachausgabe des Browsers; ohne deutsche Stimme läuft Gemurmel. Eigene Aufnahmen lassen sich laden.

## Laptop

- Kinder tragen beim Start ihre Vornamen ein (ein oder zwei Kinder)
- Ergebnisse und Pass liegen nur auf diesem Laptop (localStorage), nichts geht ins Netz
- Direkt zu einer Station: `laptop.html?station=jagd` (jagd, blick, gedanken, akku, merken, trick, rechnen, pass)
- Der Lernplatz-Pass lässt sich als A4-Seite fürs Logbuch drucken

## Wissenschaftlicher Hintergrund

Wirth/Stebner (Interactive Layers Model), Karlen (Strategiewissen, Lernumgebung), Dignath & Büttner (2008),
Dunlosky et al. (2013), Barrett et al. (2015, HEAD-Projekt), Fisher et al. (2014), Klatte (Lärm),
Barkmann et al. (2012, Licht), Wargocki et al. (2020, Luft), Ward et al. (2017, Smartphone).
Kurzfassungen stehen je Modul in `inhalt.js` unter `hintergrund`.
