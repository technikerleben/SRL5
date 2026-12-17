/* Lern-Detektive · Inhalte für Tafel, Laptop und Druckkarten
   Alle Texte stehen hier. Tafel-App, Laptop-App und Karten lesen nur diese Datei. */
window.LD = {

  lupen: [
    { id: 'sehen',  icon: '👀', name: 'Sehen',             frage: 'Ist es hell genug? Blendet etwas? Lenkt etwas an der Wand ab?' },
    { id: 'hoeren', icon: '👂', name: 'Hören',             frage: 'Ist es laut? Reden andere? Hörst du Geräusche von draußen?' },
    { id: 'platz',  icon: '🪑', name: 'Sitzen & Platz',    frage: 'Sitzt du bequem? Hast du genug Platz? Kannst du dich bewegen?' },
    { id: 'luft',   icon: '🌡️', name: 'Luft & Temperatur', frage: 'Ist es zu warm, zu kalt oder stickig?' },
    { id: 'menschen', icon: '👥', name: 'Menschen',        frage: 'Wer ist neben dir? Hilft dir das oder lenkt es ab?' },
    { id: 'koerper', icon: '🍎', name: 'Körper',           frage: 'Hast du Hunger oder Durst? Bist du müde? Musst du dich bewegen?' },
    { id: 'kopf',   icon: '💭', name: 'Kopf & Gefühl',     frage: 'Hast du Sorgen oder Streit? Weißt du, was du tun sollst?' }
  ],

  /* Gemeinsamer Auftakt (erster Termin) */
  auftakt: [
    { typ: 'titel', titel: 'Lern-Detektive', text: 'Wo und wie lernen wir gut?', icon: '🔍' },
    { typ: 'impuls', titel: 'Meinungslinie', icon: '↔️',
      text: 'Stellt euch auf die Linie. Ganz links oder ganz rechts – oder irgendwo dazwischen.' },
    { typ: 'linie', titel: 'Ich lerne am liebsten …', links: 'allein', rechts: 'mit anderen' },
    { typ: 'linie', titel: 'Beim Lernen brauche ich …', links: 'ganz viel Ruhe', rechts: 'Geräusche sind mir egal' },
    { typ: 'linie', titel: 'Ich sitze beim Lernen am liebsten …', links: 'am Tisch', rechts: 'auf dem Boden oder Sofa' },
    { typ: 'linie', titel: 'Am besten denken kann ich …', links: 'morgens', rechts: 'nachmittags' },
    { typ: 'impuls', titel: 'Jeder lernt anders', icon: '🦦',
      text: 'Es gibt kein Richtig oder Falsch. Aber du kannst herausfinden, was dir hilft. Das ist eine echte Lernstrategie!' },
    { typ: 'lupen', titel: 'Unsere sieben Detektiv-Lupen' },
    { typ: 'markt', titel: 'Angebotsmarkt: Was wollt ihr erforschen?' }
  ],

  module: [
    /* ───────────── 1 ───────────── */
    {
      nr: 1, id: 'laerm', titel: 'Lärm-Labor', icon: '👂', lupen: ['hoeren'],
      frage: 'Wie laut darf es sein, damit ich noch denken kann?',
      rueck: 'Wir testen am Laptop, wie gut du bei Stille, Rauschen und Gerede Buchstaben findest.',
      dauer: 40, form: 'Experiment', laptop: ['jagd'],
      folien: [
        { typ: 'impuls', titel: 'Wo ist es in unserer Schule am lautesten?', icon: '📢',
          text: 'Und wo ist es am leisesten? Erzählt es euch kurz zu zweit.' },
        { typ: 'laptop', titel: 'Buchstabenjagd', station: 'jagd',
          text: 'Geht zu zweit an einen Laptop und öffnet die Buchstabenjagd. Ihr spielt drei Runden. Wartet bei jeder Runde auf das Startzeichen.' },
        { typ: 'laerm', titel: 'Drei Runden – drei Geräusche',
          text: 'Erst das Geräusch wählen, dann die Uhr starten:', nummeriert: true,
          liste: ['Runde: 🤫 Stille', 'Runde: 🌧️ Rauschen', 'Runde: 🗣️ Jemand redet'], sekunden: 60 },
        { typ: 'sammeln', id: 'laerm-ergebnis', titel: 'Wie viele Treffer hattet ihr?',
          spalten: ['🤫 Stille', '🌧️ Rauschen', '🗣️ Gerede'] },
        { typ: 'impuls', titel: 'Warum stört Reden am meisten?', icon: '🧠',
          text: 'Was meint ihr?',
          aufdecken: 'Dein Gehirn hört Wörter automatisch mit – auch wenn du gar nicht willst. Das kostet Denk-Kraft, die dir dann beim Lernen fehlt.' },
        { typ: 'sammeln', id: 'laerm-tricks', titel: 'Was hilft, wenn es laut ist?',
          spalten: ['Das kann ich tun', 'Das kann die Klasse tun'],
          vorschlaege: ['Gehörschutz aufsetzen', 'Platz wechseln', 'freundlich um Ruhe bitten', 'Flüsterstimme abmachen', 'Tür schließen', 'Geräusch-Ampel benutzen'] },
        { typ: 'ampel', titel: 'Unsere Geräusch-Ampel' }
      ],
      impulse: [
        'Warum stört Reden mehr als Regen?',
        'Wo in der Schule ist es am lautesten? Wo am leisesten?',
        'Merkst du, wenn du selbst laut bist?',
        'Wer hört im Raum ganz hinten am schlechtesten?',
        'Musik beim Lernen – hilft das oder stört das?',
        'Was machst du, wenn es zu Hause laut ist?'
      ],
      pass: { frage: 'Wenn es laut ist, hilft mir …',
        vorschlaege: ['Gehörschutz', 'ein ruhigerer Platz', 'freundlich um Ruhe bitten', 'die Tür schließen'] },
      hintergrund: 'Lärm ist der am besten belegte Störfaktor. Schon geringe bis mittlere Pegel verschlechtern die Leistung; Sprache stört besonders (Klatte).'
    },

    /* ───────────── 2 ───────────── */
    {
      nr: 2, id: 'wand', titel: 'Wand-Detektive', icon: '🖼️', lupen: ['sehen'],
      frage: 'Lenken mich bunte Wände ab?',
      rueck: 'Wir zählen, wie oft der Blick wandert – vor einer vollen und vor einer leeren Wand.',
      dauer: 35, form: 'Experiment + Raumcheck', laptop: ['blick'],
      folien: [
        { typ: 'impuls', titel: 'Was siehst du, wenn du nach vorne schaust?', icon: '👀',
          text: 'Zähle in Gedanken: Wie viele Dinge hängen an der Wand vor dir?' },
        { typ: 'laptop', titel: 'Blick-Zähler', station: 'blick',
          text: 'Zu zweit: Ein Kind hört der Geschichte zu. Das andere drückt am Laptop jedes Mal, wenn der Blick weggeht.', nummeriert: true,
          liste: ['Runde: Blick auf eine volle Wand', 'Runde: Blick auf eine leere Wand'] },
        { typ: 'lesen', titel: 'Geschichte 1 – Der Otter und der Schlüssel', klein: false,
          text: 'Ola der Otter fand eines Morgens einen glänzenden Schlüssel am Ufer. Er drehte ihn hin und her. Wozu passte er nur? Ola schwamm zur alten Mühle, aber die Tür war offen. Er tauchte zur versunkenen Kiste, aber die hatte kein Schloss. Er fragte den Reiher, doch der zuckte nur mit den Flügeln. Erst am Abend, als Ola müde in seinen Bau kroch, sah er es: Seine eigene kleine Truhe, die er seit Jahren nicht mehr geöffnet hatte. Darin lagen alle Muscheln, die er als Baby gesammelt hatte. Ola lachte. Manchmal liegt das Wichtigste ganz nah.' },
        { typ: 'lesen', titel: 'Geschichte 2 – Das Rennen am Fluss', klein: false,
          text: 'Die Biber hatten ein Wettschwimmen ausgerufen. Ola wollte unbedingt gewinnen. Er trainierte jeden Tag, morgens und abends. Am Tag des Rennens war er so aufgeregt, dass er den Start verpasste. Alle anderen waren schon weit vorne. Ola schwamm trotzdem los, ruhig und gleichmäßig, so wie er es geübt hatte. Kurz vor dem Ziel hatten die anderen keine Kraft mehr. Ola zog langsam an ihnen vorbei. Er gewann nicht, weil er der Schnellste war. Er gewann, weil er gut eingeteilt hatte.' },
        { typ: 'sammeln', id: 'wand-ergebnis', titel: 'Wie oft ging der Blick weg?',
          spalten: ['🖼️ volle Wand', '⬜ leere Wand'] },
        { typ: 'impuls', titel: 'Klebezettel-Rundgang', icon: '🟩',
          text: 'Geht durch den Klassenraum und klebt Zettel an die Wände:',
          liste: ['🟩 Grün: hilft mir beim Lernen', '🟨 Gelb: schön, aber gerade nicht nötig', '🟥 Rot: lenkt mich ab'] },
        { typ: 'sammeln', id: 'wand-plan', titel: 'Was machen wir mit unseren Wänden?',
          spalten: ['✅ bleibt vorne', '📌 kommt an die Erinnerungswand', '🗑️ kommt weg'] },
        { typ: 'impuls', titel: 'Ist ein ganz leerer Raum am besten?', icon: '🤔',
          text: 'Was meint ihr?',
          aufdecken: 'Nein. Forscher sagen: nicht zu voll und nicht zu leer. Was ihr gerade lernt, darf hängen. Alles andere lenkt eher ab.' }
      ],
      impulse: [
        'Welche Plakate hast du seit Wochen nicht mehr angeschaut?',
        'Was siehst du von deinem Platz aus, wenn du nach vorne schaust?',
        'Ist ein ganz leerer Raum besser?',
        'Was an der Wand hilft dir wirklich beim Lernen?',
        'Wo schaust du hin, wenn du nachdenkst?',
        'Wie sieht dein Lernplatz zu Hause aus?'
      ],
      pass: { frage: 'Ich lerne besser, wenn ich hinschaue auf …',
        vorschlaege: ['eine ruhige Wand', 'die Tafel', 'aus dem Fenster', 'mein Heft'] },
      hintergrund: 'Fisher, Godwin & Seltman (2014): Bei stark dekorierten Wänden waren junge Kinder öfter abgelenkt und lernten weniger. Barrett et al. (2015): ein mittleres Maß an Gestaltung ist am günstigsten.'
    },

    /* ───────────── 3 ───────────── */
    {
      nr: 3, id: 'licht', titel: 'Licht-Forscher', icon: '💡', lupen: ['sehen'],
      frage: 'Wo ist das beste Licht zum Lesen?',
      rueck: 'Wir testen mit der Lese-Leiter verschiedene Plätze und finden helle, dunkle und blendende Ecken.',
      dauer: 30, form: 'Erkundung', laptop: [],
      folien: [
        { typ: 'impuls', titel: 'Wo ist das beste Licht zum Lesen?', icon: '💡',
          text: 'Zeigt auf euren Lieblingsplatz im Raum. Warum gerade dort?' },
        { typ: 'lesen', titel: 'Licht-Test', klein: true,
          text: 'Kannst du diesen Text gut lesen? Jetzt machen wir das Licht aus und die Rollos halb zu. Kannst du ihn immer noch lesen? Wie fühlen sich deine Augen an? Strengt es dich mehr an? Gutes Licht ist wichtig, damit dein Kopf seine Kraft fürs Lernen hat und nicht fürs Entziffern.' },
        { typ: 'impuls', titel: 'Licht-Tour mit der Lese-Leiter', icon: '🪜',
          text: 'Nehmt eine Lese-Leiter-Karte mit und testet fünf Plätze: am Fenster, in der Mitte, hinten, an der Tür und im Flur. Fragt euch an jedem Platz:',
          liste: ['Bis zu welcher Zeile könnt ihr lesen?', 'Blendet etwas?', 'Fällt ein Schatten aufs Blatt?'] },
        { typ: 'timer', titel: 'Licht-Tour', sekunden: 600 },
        { typ: 'sammeln', id: 'licht-karte', titel: 'Unsere Lichtkarte',
          spalten: ['☀️ gutes Licht', '😎 blendet', '🌑 zu dunkel'] },
        { typ: 'impuls', titel: 'Fällt dein Schatten aufs Heft?', icon: '✍️',
          text: 'Probiert es aus: Schreibt mit der Hand in der Luft. Wo ist das Fenster?',
          aufdecken: 'Wer mit rechts schreibt, hat das Licht am besten von links. Wer mit links schreibt, von rechts. Sonst liegt der Schatten der Hand genau auf dem Heft.' },
        { typ: 'sammeln', id: 'licht-tricks', titel: 'Was hilft bei schlechtem Licht?',
          spalten: ['Tricks'],
          vorschlaege: ['Rollo runter', 'Platz tauschen', 'Licht anmachen', 'Blatt drehen', 'nicht gegen das Fenster schauen'] }
      ],
      impulse: [
        'Wo blendet die Tafel oder ein Bildschirm?',
        'Fällt dein eigener Schatten auf dein Heft?',
        'Ist Sonnenlicht oder Lampenlicht schöner zum Lernen?',
        'Wo ist es in unserem Raum am dunkelsten?',
        'Wie ist das Licht an deinem Platz zu Hause?',
        'Was kannst du tun, wenn dich die Sonne blendet?'
      ],
      pass: { frage: 'Gutes Licht finde ich …',
        vorschlaege: ['am Fenster', 'in der Mitte vom Raum', 'mit Licht von der Seite', 'ohne Sonne im Gesicht'] },
      hintergrund: 'Licht gilt als zentrales Raummerkmal. Hamburger Studien zu variablem Licht (Barkmann et al. 2012) zeigen Effekte auf Aufmerksamkeit, die Befundlage ist aber uneinheitlich. Botschaft: ausreichend und blendfrei.'
    },

    /* ───────────── 4 ───────────── */
    {
      nr: 4, id: 'luft', titel: 'Luft-Wächter', icon: '🌬️', lupen: ['luft'],
      frage: 'Macht schlechte Luft müde?',
      rueck: 'Wir zählen, wie oft gegähnt wird – vor und nach dem Lüften – und erfinden eine Lüftungsregel.',
      dauer: 30, form: 'Messen + Beobachten', laptop: [],
      folien: [
        { typ: 'impuls', titel: 'Wie fühlt sich der Raum nach der 6. Stunde an?', icon: '🥱',
          text: 'Daumen hoch, Mitte oder runter: Bist du müde? Ist dir warm? Hast du Kopfweh?' },
        { typ: 'zaehler', id: 'gaehnen', titel: 'Gähn-Zähler', sekunden: 300,
          phasen: ['Fenster zu', 'Nach dem Lüften'],
          text: 'Eine Gruppe zählt 5 Minuten lang, wie oft in der Klasse gegähnt wird. Jedes Gähnen: einmal tippen.' },
        { typ: 'timer', titel: 'Stoßlüften: Fenster weit auf!', sekunden: 300,
          text: 'Wenn ihr eine CO₂-Ampel habt: Schaut vorher und nachher drauf. Ohne Ampel: Geht kurz raus und riecht beim Reinkommen.' },
        { typ: 'impuls', titel: 'Warum ist die Luft am Ende der Stunde schlechter?', icon: '🫁',
          text: 'Was meint ihr?',
          aufdecken: 'Wir atmen Sauerstoff ein und Kohlendioxid aus. Mit vielen Menschen im Raum steigt das Kohlendioxid schnell an. Dann wird man müde und kann schlechter denken. Frische Luft hilft.' },
        { typ: 'sammeln', id: 'luft-regel', titel: 'Unsere Lüftungsregel',
          spalten: ['Wann lüften wir?', 'Wer passt auf?'],
          vorschlaege: ['jede Pause', 'alle 20 Minuten', 'wenn die Ampel gelb ist', 'Luft-Wächter-Dienst', 'wer am Fenster sitzt'] }
      ],
      impulse: [
        'Warum ist die Luft am Ende der Stunde schlechter als am Anfang?',
        'Ist es dir lieber zu warm oder zu kalt zum Lernen?',
        'Was machst du zu Hause, wenn du bei den Hausaufgaben müde wirst?',
        'Woran merkst du, dass die Luft schlecht ist?',
        'Lernst du draußen manchmal besser?',
        'Wer sollte in unserer Klasse ans Lüften denken?'
      ],
      pass: { frage: 'Damit ich wach bleibe, …',
        vorschlaege: ['lüfte ich', 'trinke ich Wasser', 'gehe ich kurz an die frische Luft', 'ziehe ich einen Pulli aus oder an'] },
      hintergrund: 'Wargocki et al. (2020), Überblick über 20 Studien: Bessere Lüftung hängt mit besserer Leistung zusammen. Barrett: Die Luft ist am Stundenende fast immer schlechter als am Anfang, wenn niemand eingreift.'
    },

    /* ───────────── 5 ───────────── */
    {
      nr: 5, id: 'expedition', titel: 'Lernort-Expedition', icon: '🗺️', lupen: ['sehen', 'hoeren', 'platz', 'luft', 'menschen', 'koerper', 'kopf'],
      frage: 'Wo in unserer Schule kann ich am besten lernen?',
      rueck: 'Wir erkunden in Gruppen Orte in der Schule und bauen eine Lernort-Karte.',
      dauer: 45, form: 'Schulrundgang', laptop: [],
      folien: [
        { typ: 'impuls', titel: 'Wo in unserer Schule kann ich am besten lernen?', icon: '🗺️',
          text: 'Wir werden Lernort-Detektive. Jede Gruppe untersucht zwei oder drei Orte mit allen Lupen.' },
        { typ: 'lupen', titel: 'Damit untersucht ihr jeden Ort' },
        { typ: 'impuls', titel: 'Expeditions-Regeln', icon: '🧭',
          nummeriert: true,
          liste: ['Die Gruppe bleibt zusammen.', 'In den Fluren sind wir leise.', 'Nehmt euren Forscherbogen und einen Stift mit.', 'Überlegt auch: Wie ist es hier in der großen Pause?', 'Pünktlich zurück, wenn die Zeit abgelaufen ist.'] },
        { typ: 'timer', titel: 'Expedition läuft', sekunden: 1500 },
        { typ: 'karte', titel: 'Unsere Lernort-Karte' },
        { typ: 'sammeln', id: 'orte-wuensche', titel: 'Rote Orte: Was müsste sich ändern?',
          spalten: ['Ort', 'Unser Wunsch'] },
        { typ: 'impuls', titel: 'Jetzt wird es kreativ!', icon: '🎨',
          text: 'Ihr habt echte Orte in unserer Schule untersucht. Jetzt erfindet jedes Kind seinen perfekten Lernort. Dabei hilft euch Lupo.' },
        { typ: 'impuls', titel: 'Das ist Lupo', icon: '🤖',
          text: 'Lupo ist eine KI. Lupo hilft dir, deinen perfekten Lernort zu beschreiben.',
          nummeriert: true,
          liste: ['Lupo stellt dir Fragen.', 'Du antwortest so genau wie möglich.', 'Lupo malt ein Bild von deinem Lernort.'] },
        { typ: 'impuls', titel: 'Du weißt nicht weiter?', icon: '🆘',
          text: 'Schreib einfach: Hilfe',
          liste: ['Lupo stellt dir dann eine kleinere Frage.', 'Du kannst zwischen A, B und C wählen.', 'Hilfe holen ist eine Lernstrategie!'] },
        { typ: 'impuls', titel: 'Wichtig: Das bleibt geheim', icon: '🔒',
          liste: ['Schreib keinen Namen.', 'Schreib keine Adresse.', 'Lade keine Fotos hoch.'] },
        { typ: 'impuls', titel: 'So kommst du zu Lupo', icon: '💻',
          nummeriert: true,
          liste: ['Melde dich bei IServ an.', 'Öffne das Modul „Aufgaben“.', 'Klicke auf die Aufgabe „Klassen-AG | Lernraum-Expedition“.', 'Klicke in der Aufgabe auf den Link zu Lupo.'] },
        { typ: 'impuls', titel: 'Am Ende: Text abgeben', icon: '📋',
          text: 'Lupo gibt dir zum Schluss einen Text in einem grauen Kasten.',
          nummeriert: true,
          liste: ['Kopiere den Text aus dem grauen Kasten.', 'Geh zurück zur IServ-Aufgabe.', 'Füge den Text in das Textfeld ein.', 'Klicke auf „Abgeben“.'],
          aufdecken: 'Aus eurem Text mache ich später ein richtiges KI-Bild. So entsteht eine Galerie mit euren perfekten Lernorten.' },
        { typ: 'timer', titel: 'Lernzeit mit Lupo', sekunden: 1200,
          text: 'Beschreibe deinen perfekten Lernort. Fertig? Dann schau dir deinen Lernplatz-Pass an.' }
      ],
      impulse: [
        'Welcher Ort ist gut für Stillarbeit, welcher für Gruppenarbeit?',
        'Gibt es einen Ort, an dem du dich besonders wohl fühlst? Warum?',
        'Was müsste sich ändern, damit ein roter Ort grün wird?',
        'Wie ist dieser Ort in der großen Pause?',
        'Wo würdest du nie lernen wollen?',
        'Welcher Ort fehlt in unserer Schule?'
      ],
      pass: { frage: 'In der Schule lerne ich am besten hier:',
        vorschlaege: ['in unserem Klassenraum', 'in der Bibliothek', 'in einer ruhigen Ecke', 'am Gruppentisch'] },
      hintergrund: 'HEAD-Projekt (Barrett et al. 2015): Sieben Raummerkmale erklärten 16 % der Unterschiede im Lernfortschritt; rund ein Viertel davon ging auf Individualisierung zurück – Wahlmöglichkeiten und das Gefühl, dass der Raum einem gehört.'
    },

    /* ───────────── 6 ───────────── */
    {
      nr: 6, id: 'ablenker', titel: 'Handy und andere Ablenker', icon: '📱', lupen: ['kopf', 'sehen'],
      frage: 'Was lenkt mich ab – und was kann ich dagegen tun?',
      rueck: 'Wir drücken einen Knopf, wenn die Gedanken wandern, und sammeln Tricks gegen Ablenker.',
      dauer: 35, form: 'Selbstversuch + Gespräch', laptop: ['gedanken'],
      folien: [
        { typ: 'impuls', titel: 'Was lenkt dich beim Lernen ab?', icon: '🌀',
          text: 'Erst einmal nur nachdenken – gleich probieren wir es aus.' },
        { typ: 'laptop', titel: 'Gedanken-Knopf', station: 'gedanken',
          text: 'Zu zweit an einen Laptop. Jedes Kind hat einen eigenen Knopf. Lest gleich still den Text an der Tafel. Wenn du merkst, dass du an etwas anderes denkst: Drück deinen Knopf und lies weiter.' },
        { typ: 'lesen', titel: 'Der Biber und sein Damm', klein: false, sekunden: 300,
          text: 'Biber sind die Baumeister am Fluss. Mit ihren scharfen Zähnen fällen sie Bäume, manchmal so dick wie ein Mensch. Aus Ästen, Schlamm und Steinen bauen sie Dämme. Dadurch staut sich das Wasser, und es entsteht ein See. In diesem See bauen die Biber ihre Burg. Der Eingang liegt unter Wasser. So kommen Feinde wie der Fuchs nicht hinein. Innen ist es trocken und warm, auch im Winter. Ein Biberdamm kann viele Jahre halten. Die Biber reparieren ihn jede Nacht. Hören sie Wasser plätschern, wissen sie: Hier ist ein Loch! Dann schwimmen sie sofort los. Biberdämme helfen auch anderen Tieren. Im neuen See leben Fische, Frösche, Libellen und Vögel. Früher waren Biber in Deutschland fast verschwunden. Heute gibt es wieder viele, auch in Nordrhein-Westfalen.' },
        { typ: 'sammeln', id: 'ablenker-gedanken', titel: 'Woran habt ihr gedacht?',
          spalten: ['Gedanken'] },
        { typ: 'sammeln', id: 'ablenker-sortieren', titel: 'Ablenker sortieren',
          spalten: ['🌍 von außen', '💭 von innen'],
          vorschlaege: ['Handy auf dem Tisch', 'eine Nachricht kommt an', 'Nachbar redet', 'volle Federmappe', 'Hunger', 'Streit in der Pause', 'Vorfreude aufs Wochenende', 'Langeweile', 'Sorgen', 'Geräusche vom Flur'] },
        { typ: 'impuls', titel: 'Der Gedanken-Parkplatz', icon: '🅿️',
          text: 'Dir fällt beim Lernen etwas ein, das nicht dazugehört? Schreib es kurz auf einen Zettel – deinen Gedanken-Parkplatz. Dort wartet der Gedanke, bis du fertig bist. Dann ist der Kopf wieder frei.' },
        { typ: 'sammeln', id: 'ablenker-tricks', titel: 'Tricks gegen Ablenker',
          spalten: ['Ablenker', 'Unser Trick'],
          vorschlaege: ['Handy in die Tasche', 'Tisch freiräumen', 'Gedanken-Parkplatz', 'kurz aufstehen und strecken', 'Platz wechseln', 'vorher etwas essen'] },
        { typ: 'impuls', titel: 'Muss das Handy klingeln, um dich abzulenken?', icon: '📱',
          text: 'Was meint ihr?',
          aufdecken: 'Manche Forscher sagen: Schon wenn das Handy auf dem Tisch liegt, denkt ein Teil von dir daran. Andere haben das nicht so gefunden. Sicher ist: Handy weg schadet nicht!' }
      ],
      impulse: [
        'Musst du das Handy anfassen, damit es dich ablenkt?',
        'Welcher Ablenker ist bei dir der stärkste?',
        'Was ist leichter: einen Ablenker wegräumen oder ihn aushalten?',
        'Woran denkst du, wenn deine Gedanken wandern?',
        'Was lenkt dich zu Hause bei den Hausaufgaben ab?',
        'Hilft dir ein Gedanken-Parkplatz?'
      ],
      pass: { frage: 'Mein größter Ablenker ist … – dagegen mache ich:',
        vorschlaege: ['Handy weglegen', 'Tisch freiräumen', 'Gedanken-Parkplatz', 'kurz bewegen'] },
      hintergrund: 'Ward et al. (2017): Schon die Anwesenheit des eigenen Smartphones kann Denkkapazität binden. Replikationen fanden den Effekt nicht durchgängig – „Handy weg vom Tisch“ ist eine vernünftige Faustregel, kein gesicherter Befund.'
    },

    /* ───────────── 7 ───────────── */
    {
      nr: 7, id: 'akku', titel: 'Mein Körper, mein Kopf', icon: '🔋', lupen: ['koerper', 'kopf'],
      frage: 'Warum geht Lernen manchmal einfach nicht?',
      rueck: 'Wir prüfen unseren Lern-Akku, testen eine Bewegungspause und sammeln Akku-Lader.',
      dauer: 35, form: 'Gespräch + Bewegung', laptop: ['akku', 'merken'],
      folien: [
        { typ: 'laptop', titel: 'Akku-Check', station: 'akku',
          text: 'Wie voll ist dein Lern-Akku gerade? Stellt ihn am Laptop ein – jedes Kind für sich.' },
        { typ: 'merken', titel: 'Merk-Probe 1', sekunden: 60, liste: 'A',
          text: 'Merkt euch so viele Wörter wie möglich. Danach tippt ihr sie am Laptop ein.' },
        { typ: 'laptop', titel: 'Merk-Probe eintippen', station: 'merken',
          text: 'Öffnet die Merk-Probe und tippt die Wörter von Liste A ein, an die ihr euch erinnert.' },
        { typ: 'bewegung', titel: 'Bewegungspause', sekunden: 120,
          uebungen: ['10 Hampelmänner', 'Arme kreisen – vorwärts', 'Arme kreisen – rückwärts', 'Auf einem Bein stehen', 'Strecken bis zur Decke', 'Schultern hochziehen und fallen lassen', 'Auf der Stelle laufen', 'Tief ein- und ausatmen'] },
        { typ: 'merken', titel: 'Merk-Probe 2', sekunden: 60, liste: 'B',
          text: 'Neue Wörter! Danach wieder am Laptop eintippen – Liste B.' },
        { typ: 'sammeln', id: 'akku-ergebnis', titel: 'Wie viele Wörter?',
          spalten: ['Liste A (vorher)', 'Liste B (nach Bewegung)'] },
        { typ: 'sammeln', id: 'akku-lader', titel: 'Akku-Lader und Akku-Fresser',
          spalten: ['🔋 lädt meinen Akku', '🪫 frisst meinen Akku'],
          vorschlaege: ['trinken', 'Pause', 'frische Luft', 'Bewegung', 'ausgeschlafen sein', 'Lob', 'wissen, was zu tun ist', 'Hunger', 'Streit', 'Angst vor Fehlern', '„Das kann ich eh nicht“', 'unklare Aufgabe'] },
        { typ: 'impuls', titel: 'Der Satzwechsel', icon: '🔁',
          text: '„Das kann ich nicht.“',
          aufdecken: '„Das kann ich NOCH nicht. Mein nächster Schritt ist …“' }
      ],
      impulse: [
        'Merkst du, wann dein Akku leer wird?',
        'Was hilft dir, wenn du dich ärgerst und dann lernen sollst?',
        'Wen kannst du fragen, wenn du nicht weiterweißt?',
        'Lernst du besser nach dem Essen oder vorher?',
        'Was machst du, wenn eine Aufgabe dir Angst macht?',
        'Wann hattest du zuletzt so richtig Lust zu lernen?'
      ],
      pass: { frage: 'Mein Lieblings-Akku-Lader:',
        vorschlaege: ['Wasser trinken', 'kurz bewegen', 'frische Luft', 'eine kleine Pause', 'um Hilfe bitten'] },
      hintergrund: 'Stebner et al. (2020): Zu SRL gehört auch der Umgang mit inneren Ressourcen wie Motivation und Lernzeit. Karlen, Hirt & Stebner (2021): Fähigkeitsüberzeugungen hängen mit Strategiewissen zusammen. Persönliche Belastungen nur so weit besprechen, wie die Kinder es möchten.'
    },

    /* ───────────── 8 ───────────── */
    {
      nr: 8, id: 'trick', titel: 'Lerntrick-Test', icon: '🃏', lupen: ['kopf'],
      frage: 'Welcher Lerntrick funktioniert wirklich?',
      rueck: 'Team Lesen gegen Team Abfragen: Wer merkt sich mehr Fantasie-Tiere?',
      dauer: 40, form: 'Wettbewerb', laptop: ['trick'],
      folien: [
        { typ: 'sammeln', id: 'trick-umfrage', titel: 'Wie lernst du für einen Vokabeltest?',
          spalten: ['So lerne ich'],
          vorschlaege: ['nochmal lesen', 'markieren', 'abschreiben', 'abfragen lassen', 'Karteikarten', 'laut vorsagen'] },
        { typ: 'impuls', titel: 'Der große Lerntrick-Test', icon: '🃏',
          text: 'Ihr lernt 12 Fantasie-Tiere. Team Lesen liest die Liste dreimal. Team Abfragen liest einmal und fragt sich dann selbst ab. Danach gibt es für alle denselben Test.' },
        { typ: 'laptop', titel: 'Lerntrick-Test', station: 'trick',
          text: 'Der Laptop sagt euch, in welchem Team ihr seid. Folgt genau den Schritten. Nicht schummeln – sonst wissen wir am Ende nicht, welcher Trick besser ist!' },
        { typ: 'sammeln', id: 'trick-ergebnis', titel: 'Wie viele Tiere wusstet ihr?',
          spalten: ['📖 Team Lesen', '🃏 Team Abfragen'] },
        { typ: 'impuls', titel: 'Warum hilft Abfragen?', icon: '🧠',
          text: 'Was meint ihr?',
          aufdecken: 'Beim Lesen fühlt es sich an, als wüsstest du es schon. Beim Abfragen muss dein Gehirn suchen. Genau dabei bleibt das Wissen hängen.' },
        { typ: 'impuls', titel: 'Verteilen statt Pauken', icon: '📅',
          text: 'Was ist besser für den Vokabeltest am Freitag?',
          aufdecken: 'Lieber 3-mal 10 Minuten an drei Tagen als 1-mal 30 Minuten am Abend vorher. Und testet beim nächsten Mal: Was wisst ihr nach einer Woche noch?' }
      ],
      impulse: [
        'Warum fühlt sich Durchlesen so an, als wüsste man es schon?',
        'Wer kann dich zu Hause abfragen?',
        'Wann ist Markieren trotzdem sinnvoll?',
        'Wie lernst du für einen Vokabeltest?',
        'Was ist besser: einmal lang oder öfter kurz?',
        'Welchen Lerntrick möchtest du als Nächstes ausprobieren?'
      ],
      pass: { frage: 'Mein bester Lerntrick:',
        vorschlaege: ['mich selbst abfragen', 'mich abfragen lassen', 'öfter kurz lernen', 'Karteikarten'] },
      hintergrund: 'Dunlosky et al. (2013): Selbsttests und verteiltes Lernen sind die wirksamsten von zehn gängigen Techniken; erneutes Lesen und Markieren schneiden schwach ab.'
    },

    /* ───────────── 9 ───────────── */
    {
      nr: 9, id: 'zusammen', titel: 'Zusammen oder allein?', icon: '🤝', lupen: ['menschen'],
      frage: 'Lerne ich besser mit anderen oder allein?',
      rueck: 'Wir knobeln und rechnen – einmal allein, einmal zu zweit – und vergleichen.',
      dauer: 35, form: 'Experiment + Gespräch', laptop: ['rechnen'],
      folien: [
        { typ: 'impuls', titel: 'Knobelei 1 – allein', icon: '🧩', sekunden: 120,
          text: 'Ich denke mir eine Zahl. Ich zähle 5 dazu und verdopple das Ergebnis. Dann kommt 30 heraus. Welche Zahl habe ich mir gedacht? Nur im Kopf, ganz allein!',
          aufdecken: '10. Denn 10 + 5 = 15, und 15 · 2 = 30.' },
        { typ: 'impuls', titel: 'Knobelei 2 – zu zweit', icon: '🧩', sekunden: 180,
          text: 'Ein Kind will mit einem Hund, einer Katze und einer Wurst über den Fluss. Ins Boot passt nur das Kind und eine Sache. Allein darf der Hund nicht bei der Katze bleiben. Und die Katze nicht bei der Wurst. Wie kommen alle hinüber? Besprecht es zu zweit!',
          aufdeckenNummeriert: true,
          aufdecken: ['Die Katze rüberbringen, allein zurückfahren.', 'Den Hund rüberbringen, die Katze wieder mitnehmen.', 'Die Wurst rüberbringen, allein zurückfahren.', 'Die Katze rüberbringen. Geschafft!'] },
        { typ: 'laptop', titel: 'Kopfrechen-Sprint', station: 'rechnen',
          text: 'Am Laptop: Eine Minute allein rechnen, dann eine Minute zu zweit. Wann schafft ihr mehr?' },
        { typ: 'sammeln', id: 'zusammen-vergleich', titel: 'Wann hat Zusammenarbeit geholfen?',
          spalten: ['👍 zusammen war besser', '👎 allein war besser'] },
        { typ: 'sammeln', id: 'zusammen-partner', titel: 'Ein guter Lernpartner für mich …',
          spalten: ['… ist so', 'Unsere Regeln für Partnerarbeit'],
          vorschlaege: ['erklärt geduldig', 'lässt mich nachdenken', 'ist leise', 'macht keinen Quatsch', 'hört zu', 'wir wechseln uns ab', 'erst allein denken, dann reden'] },
        { typ: 'impuls', titel: 'Wie sage ich freundlich, dass ich Ruhe brauche?', icon: '🙋',
          text: 'Probiert es zu zweit aus.',
          aufdecken: ['„Ich muss mich gerade konzentrieren. Können wir gleich weiterreden?“', '„Ich arbeite kurz allein und melde mich dann bei dir.“'] }
      ],
      impulse: [
        'Neben wem kannst du dich gut konzentrieren – und warum?',
        'Hilft es dir, einem anderen etwas zu erklären?',
        'Wie sagst du freundlich „Ich brauche gerade Ruhe“?',
        'Bei welchen Aufgaben arbeitest du lieber allein?',
        'Was macht einen guten Lernpartner aus?',
        'Was nervt dich bei Gruppenarbeit?'
      ],
      pass: { frage: 'Allein lerne ich gut bei … – zusammen bei …',
        vorschlaege: ['allein: Rechnen', 'allein: Vokabeln', 'zusammen: Knobeln', 'zusammen: Abfragen'] },
      hintergrund: 'Karlen (2016): Stärkere soziale Einbindung und mehr wahrgenommene Autonomie gehen mit mehr metakognitivem Strategiewissen einher. Lernraum ist auch ein sozialer Raum.'
    }
  ],

  /* Abschluss */
  abschluss: [
    { typ: 'impuls', titel: 'Mein Lernplatz-Pass', icon: '🪪',
      text: 'Geht an die Laptops und schaut euren Lernplatz-Pass an. Ergänzt, was noch fehlt. Was hat dich am meisten überrascht?' },
    { typ: 'sammeln', id: 'abschluss-wuensche', titel: 'Unsere Wünsche an die Schule',
      spalten: ['Wunsch', 'An wen?'],
      vorschlaege: ['Klassenrat', 'Schulleitung', 'Hausmeister', 'Klassenleitung'] },
    { typ: 'impuls', titel: 'Danke, Lern-Detektive!', icon: '🦦',
      text: 'Ihr wisst jetzt mehr darüber, wie ihr gut lernt. Das ist eine echte Lernstrategie – probiert sie aus!' }
  ],

  /* Ergebnisse für die Kinder, die nicht in der AG sind (Orchester).
     Am Ende jedes Moduls: Forscher-Bericht + Vorstellung planen. */
  publikum: 'die Orchester-Kinder',
  formen: [
    { id: 'vorfuehren', icon: '🧪', name: 'Experiment vorführen', text: 'Die anderen machen unser Experiment selbst mit – zum Beispiel die Buchstabenjagd.' },
    { id: 'plakat', icon: '🖼️', name: 'Plakat oder Galerie', text: 'Wir gestalten ein Plakat und erklären es an einer Station.' },
    { id: 'interview', icon: '🎤', name: 'Forscher-Interview', text: 'Ein Kind ist Reporter und fragt, die Forscher antworten.' },
    { id: 'aufnahme', icon: '🎬', name: 'Video oder Hörbeitrag', text: 'Wir nehmen einen kurzen Bericht auf und spielen ihn vor.' },
    { id: 'quiz', icon: '❓', name: 'Quiz für die anderen', text: 'Erst raten lassen, dann auflösen: Was meint ihr, was stört mehr?' },
    { id: 'theater', icon: '🎭', name: 'Szene spielen', text: 'Wir spielen vor, wie es mit und ohne Trick aussieht.' },
    { id: 'tafel', icon: '🖥️', name: 'An der Tafel erklären', text: 'Wir zeigen unsere Ergebnisse an der Tafel und erklären sie.' },
    { id: 'eigene', icon: '💡', name: 'Eigene Idee', text: 'Ihr habt eine ganz andere Idee? Super!' }
  ],
  planfragen: [
    { id: 'wer', frage: 'Wer macht was?' },
    { id: 'material', frage: 'Was brauchen wir?' },
    { id: 'dauer', frage: 'Wie lange dauert es? (höchstens 5 Minuten)' },
    { id: 'mitmachen', frage: 'Was dürfen die anderen selbst ausprobieren?' }
  ],

  /* Wörterlisten für die Merk-Probe (Modul 7) */
  merklisten: {
    A: ['Apfel', 'Brücke', 'Gitarre', 'Wolke', 'Schere', 'Pferd', 'Kerze', 'Rucksack', 'Tomate', 'Leiter'],
    B: ['Banane', 'Turm', 'Trommel', 'Regen', 'Löffel', 'Hase', 'Lampe', 'Koffer', 'Gurke', 'Schaukel']
  },

  /* Fantasie-Tiere für den Lerntrick-Test (Modul 8) */
  tiere: [
    { name: 'Glimpf',    fakt: 'frisst Steine',            falsch: ['frisst Blätter', 'frisst Wolken'] },
    { name: 'Murzel',    fakt: 'schläft auf dem Rücken',   falsch: ['schläft im Stehen', 'schläft nie'] },
    { name: 'Plonk',     fakt: 'hat drei Ohren',           falsch: ['hat vier Augen', 'hat zwei Nasen'] },
    { name: 'Zisch',     fakt: 'lebt in Wasserfällen',     falsch: ['lebt in Höhlen', 'lebt auf Bäumen'] },
    { name: 'Brummbart', fakt: 'singt bei Vollmond',       falsch: ['tanzt bei Regen', 'pfeift bei Sonne'] },
    { name: 'Klecks',    fakt: 'ist lila gestreift',       falsch: ['ist grün gepunktet', 'ist gelb kariert'] },
    { name: 'Wuschel',   fakt: 'kann rückwärts fliegen',   falsch: ['kann seitwärts springen', 'kann rückwärts schwimmen'] },
    { name: 'Tappsel',   fakt: 'riecht nach Zimt',         falsch: ['riecht nach Zitrone', 'riecht nach Käse'] },
    { name: 'Fluffo',    fakt: 'wiegt so viel wie ein Ei', falsch: ['wiegt so viel wie ein Hund', 'wiegt so viel wie ein Auto'] },
    { name: 'Krakel',    fakt: 'sammelt Knöpfe',           falsch: ['sammelt Steine', 'sammelt Federn'] },
    { name: 'Pimpf',     fakt: 'wird 200 Jahre alt',       falsch: ['wird 2 Jahre alt', 'wird 20 Jahre alt'] },
    { name: 'Schnorks',  fakt: 'niest Seifenblasen',       falsch: ['niest Funken', 'niest Schneeflocken'] }
  ],

  /* Text, den die Tafel in Runde 3 des Lärm-Labors vorliest (Sprachausgabe) */
  laermText: 'Heute Morgen bin ich mit dem Fahrrad zur Schule gefahren. Unterwegs habe ich einen Hund gesehen, der einem Ball hinterhergerannt ist. Der Ball ist in eine Pfütze gerollt und der Hund ist einfach hinterhergesprungen. Danach war er ganz nass und hat sich direkt neben einer Frau geschüttelt. Die Frau hat geschimpft, aber dann musste sie lachen. In der Pause hat mir mein Freund erzählt, dass er am Wochenende im Zoo war. Die Affen haben sich um eine Banane gestritten und ein kleiner Affe hat sie am Ende bekommen. Morgen schreiben wir übrigens einen Test in Mathe, hast du schon geübt? Ich glaube, es kommen Brüche dran. Nach der Schule gehe ich noch zum Fußball. Unser Trainer sagt, wir müssen mehr passen. '
};
