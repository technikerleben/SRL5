// Alle Texte des Spiels an einem Ort: Sprechertexte, gesprochene Zeilen, Gegenstände.
// Gesprochene Zeilen brauchen eine Datei assets/audio/stimmen/<id>.mp3.
// Fehlt die Datei, erscheint die Zeile nur als Sprechblase.

export const NAMES = { wichtel: 'Der Wichtel', otter: 'Kuschel-Otter', me: '' };

export const LINES = {
  // --- Wichtel: Story ---
  w_intro: ['wichtel', '[kichert] Na, ihr Lieben? Ferien wollt ihr? [flüstert] Die Tür ist zu. Und den Schlüssel hab ich gut versteckt. [lacht] Wer ihn findet, darf raus. Ich sitz hier oben und schau euch zu!'],
  w_hilfe: ['wichtel', 'Wenn ihr nicht weiterwisst, tippt auf die Lösungsleiter. Aber erst selbst nachdenken, ihr kennt die Regeln!'],
  w_zettel: ['wichtel', '[erschrocken] Hey! Den Zettel hatte ich so schön versteckt!'],
  w_schublade: ['wichtel', '[kichert] Schublade auf? Zu spät! [schnappt] Meins!'],
  w_gloeckchen_will: ['wichtel', 'Den Schlüssel kriegt ihr erst, wenn ich mein Glöckchen wiederhab. Ohne Glöckchen klingelt meine Mütze nicht. [beleidigt] Und das ist sehr traurig.'],
  w_gloeckchen_da: ['wichtel', '[jubelt] Mein Glöckchen! [klingelt] Na gut, na gut. Hier ist euer Schlüssel.'],
  w_finale: ['wichtel', '[seufzt glücklich] Ihr wart richtig gut. Fast so schlau wie ich. Schöne Ferien, Otterklasse! [kichert] Bis nächstes Jahr!'],
  w_code_falsch: ['wichtel', '[klopft] Klack. Falscher Code. Ich weiß ja, wie er geht. Ihr noch nicht.'],
  w_elektriker: ['wichtel', 'Ooooh, die Lichterkette! Ihr seid ja richtige Elektriker!'],
  w_leiter_falsch: ['wichtel', 'Gleich die Lehrkraft fragen? Typisch! [kichert] Von unten nach oben, ihr Lieben.'],
  w_winterschlaf: ['wichtel', 'Otter halten gar keinen Winterschlaf! [kichert] Aber lassen wir ihn.'],
  w_leerlauf: ['wichtel', '[gähnt] Wird das heute noch was? Die Lösungsleiter wartet.'],
  w_zurueck: ['wichtel', 'Ach, da seid ihr ja wieder. Die Tür ist immer noch zu! [kichert]'],

  // --- Wichtel: Lösungsleiter ---
  t_ficus_1: ['wichtel', 'Der arme Ficus sieht aber durstig aus.'],
  t_ficus_2: ['wichtel', 'Irgendwo im Raum gibt es Wasser. Und irgendwo liegt etwas, womit man es tragen kann.'],
  t_ficus_3: ['wichtel', 'Nehmt die Flasche vom Tisch, füllt sie am Waschbecken und gießt den Ficus.'],
  t_board_1: ['wichtel', 'Ein Smartboard ohne Strom ist nur ein großer schwarzer Spiegel.'],
  t_board_2: ['wichtel', 'Wo landet bei euch eigentlich alles, was keiner mehr braucht?'],
  t_board_3: ['wichtel', 'Das Kabel liegt im Papierkorb. Steckt es am Smartboard ein.'],
  t_plan_1: ['wichtel', 'Schaut mal auf den Stundenplan. Fehlt da nicht was am Freitag?'],
  t_plan_2: ['wichtel', 'Ich hab die Karte dahin gesteckt, wo ihr euch die Hände abtrocknet.'],
  t_plan_3: ['wichtel', 'Zieht am Papiertuchspender, nehmt die Ferien-Karte und hängt sie in die leere Stelle am Freitag.'],
  t_globus_1: ['wichtel', 'Ich krieg ja nicht oft Post. Aber in euren Boxen liegt welche.'],
  t_globus_2: ['wichtel', 'Auf der Postkarte steht, wo ich herkomme. Wo ist es im Winter immer dunkel?'],
  t_globus_3: ['wichtel', 'Dreht den Globus ganz nach oben, nach Lappland in Finnland.'],
  t_pult_1: ['wichtel', 'Vier Zettel, vier Farben. Hat hier irgendwas auch vier Farben?'],
  t_pult_2: ['wichtel', 'Meine Schublade im Pult hat ein Zahlenschloss. Mit bunten Rädern. [kichert] Ups.'],
  t_pult_3: ['wichtel', 'Am Pult: Rot ist die 2, Gelb die 1, Grün die 5, Blau die 3.'],
  t_finale_1: ['wichtel', 'Wer hat denn da mein Glöckchen? Schaut euch die Kuscheltiere an.'],
  t_finale_2: ['wichtel', 'Der Otter will etwas. Lest mal die Schilder an der Tafel.'],
  t_finale_3: ['wichtel', 'Füllt die Flasche nochmal und gebt sie dem Otter. Das Glöckchen bringt ihr dann mir.'],
  t_tuer: ['wichtel', 'Na? Ihr habt den Schlüssel. Und da ist eine Tür. [kichert] Ich sag ja nix.'],

  // --- Wichtel: Erweiterung (Taschenlampe, Passwort, Quiz) ---
  w_zettel_weg: ['wichtel', '[erschrocken] Oh nein, mein roter Zettel! [kichert] Der ist unter den Notebookwagen gerutscht. Da unten ist es stockdunkel.'],
  w_dunkel: ['wichtel', '[flüstert] Da unten ist es stockdunkel. Ohne Licht findet ihr da nix.'],
  w_passwort: ['wichtel', "[kichert] Passwort vergessen? Ich hab's geändert. Ein kleiner Tipp: Schaut mal an die Tür."],
  w_passwort_falsch: ['wichtel', 'Falsch! [kichert] Denkt an euer Klassentier.'],
  w_quiz_start: ['wichtel', '[kichert] Moment! Fast vergessen. Erst beantwortet ihr mir drei Fragen. Dann gehört der Schlüssel euch.'],
  w_quiz_1: ['wichtel', 'Frage eins: Was macht ihr auf der ersten Stufe der Lösungsleiter?'],
  w_quiz_2: ['wichtel', 'Frage zwei: Mit welcher Lesestrategie findet ihr das Wichtigste in einem Text?'],
  w_quiz_3: ['wichtel', 'Frage drei: Wie heißen die drei Phasen beim selbstregulierten Lernen?'],
  w_quiz_richtig: ['wichtel', 'Richtig! [klatscht]'],
  w_quiz_falsch: ['wichtel', '[kichert] Nee, nee, nee. Nochmal überlegen!'],
  w_quiz_ende: ['wichtel', '[seufzt] Na gut. Alles richtig. Jetzt gehört der Schlüssel wirklich euch.'],
  t_lampe_1: ['wichtel', 'Mein roter Zettel liegt unter dem Notebookwagen. Ihr braucht Licht.'],
  t_lampe_2: ['wichtel', 'In euren Boxen liegt eine Taschenlampe. Und in der Kuschelecke kullert ein Birnchen herum.'],
  t_lampe_3: ['wichtel', 'Steckt das Birnchen in die Taschenlampe und leuchtet unter den Notebookwagen.'],
  t_pw_1: ['wichtel', 'Das Smartboard will ein Passwort. Lest mal, was an der Tür hängt.'],
  t_pw_2: ['wichtel', 'Mein neues Passwort ist das Tier eurer Klasse. Fünf Buchstaben.'],
  t_pw_3: ['wichtel', 'Tippt O, T, T, E, R.'],

  // --- Otter ---
  o_hallo: ['otter', '[gähnt] Hmm? Oh. Hallo. Ich bin hier nur zum Kuscheln.'],
  o_gloeckchen: ['otter', 'Das Glöckchen? Hab ich gefunden. Klingelt so schön. [seufzt]'],
  o_durst: ['otter', 'Ich gebe es euch. Aber ich hab solchen Durst. Ich möchte trinken. Steht doch sogar an der Tafel.'],
  o_danke: ['otter', '[schlürft] Aaah. Danke. Hier, nehmt das Glöckchen. Und eure Flasche. [gähnt] Ich mach jetzt Winterschlaf.'],
  o_danach: ['otter', '[schnarcht leise] Chrrr … Pssst.'],
};

// Diese Zeilen werden gesprochen (alle Zeilen von Wichtel und Otter).
export const VOICED = new Set(Object.keys(LINES));

// ================= Gegenstände =================
// note: farbiger Zettel, wird ohne Bild gezeichnet (Farbe + Ziffer)
export const ITEMS = {
  flasche_leer: { name: 'Trinkflasche (leer)', emoji: '🫙', look: 'Eine leere Trinkflasche mit grünem Deckel. Gehört bestimmt jemandem, der sie in den Ferien vermisst.' },
  flasche_voll: { name: 'Trinkflasche (voll)', emoji: '💧', look: 'Die Flasche ist voll mit Wasser. Frisch aus dem Waschbecken.' },
  stecker: { name: 'Stromkabel', emoji: '🔌', look: 'Ein Stromkabel. Daran klebt ein Zettel: „Gehört zum Smartboard. Nicht wegwerfen!“ Tja.' },
  karte_ferien: { name: 'Ferien-Karte', emoji: '❄️', look: 'Eine Magnetkarte mit Schneeflocken. Darauf steht: FERIEN. Die schönste Karte im ganzen Stundenplan.' },
  postkarte: { name: 'Postkarte', emoji: '🏔️', look: 'Eine Postkarte mit Schnee und Nordlicht. Hinten steht: „Grüße aus der Heimat, wo es im Winter nie hell wird. Dein Opa-Wichtel aus Lappland.“' },
  gluehbirne: { name: 'Glühbirne', emoji: '💡', look: 'Ein winziges Birnchen. Das passt in eine Taschenlampe.' },
  birnchen2: { name: 'Lichterketten-Birnchen', img: 'gluehbirne', emoji: '💡', look: 'Noch ein Birnchen. Ganz klein, wie für eine Lichterkette.' },
  taschenlampe: { name: 'Taschenlampe (kaputt)', emoji: '🔦', look: 'Eine selbst gebaute Taschenlampe aus dem Technikunterricht. Leider ist das Birnchen durchgebrannt.' },
  lampe_an: { name: 'Taschenlampe', img: 'taschenlampe', emoji: '🔦', look: 'Die Taschenlampe leuchtet! Selbst gebaut und selbst repariert.' },
  gloeckchen: { name: 'Glöckchen', emoji: '🔔', look: 'Ein goldenes Glöckchen an einem roten Band. Es klingelt bei jeder Bewegung.' },
  schluessel: { name: 'Schlüssel', emoji: '🔑', look: 'Der Schlüssel für die Klassentür! Endlich!' },
  zettel_rot: { name: 'Roter Zettel', note: '#e2574c', digit: 2, look: 'Ein roter Zettel mit einer 2.' },
  zettel_gelb: { name: 'Gelber Zettel', note: '#f2c230', digit: 1, look: 'Ein gelber Zettel mit einer 1.' },
  zettel_gruen: { name: 'Grüner Zettel', note: '#5fae5a', digit: 5, look: 'Ein grüner Zettel mit einer 5.' },
  zettel_blau: { name: 'Blauer Zettel', note: '#4a8fd8', digit: 3, look: 'Ein blauer Zettel mit einer 3.' },
};

// Code am Pult: Reihenfolge der Räder und richtige Ziffern
export const LOCK = [
  { farbe: 'Rot', col: '#e2574c', code: 2 },
  { farbe: 'Gelb', col: '#f2c230', code: 1 },
  { farbe: 'Grün', col: '#5fae5a', code: 5 },
  { farbe: 'Blau', col: '#4a8fd8', code: 3 },
];

// Lösungsleiter vom Plakat (Lernbuddy, Repo srl5), von unten nach oben
export const LEITER = [
  'Ich lese die Aufgabe noch einmal.',
  'Ich prüfe ein Beispiel oder Merkblätter.',
  'Ich frage eine Mitschülerin oder einen Mitschüler.',
  'Ich frage die Lehrkraft.',
];

// Stundenplan (Nahaufnahme): Fächer sind frei erfunden, Freitag 6. Stunde bleibt leer
export const PLAN = {
  tage: ['Mo', 'Di', 'Mi', 'Do', 'Fr'],
  stunden: [
    ['Deutsch', 'Musik', 'Englisch', 'Mathe', 'Sprache'],
    ['Deutsch', 'Sport', 'Englisch', 'Mathe', 'Religion'],
    ['Mathe', 'Sport', 'NW', 'GL', 'Technik'],
    ['Englisch', 'Deutsch', 'NW', 'GL', 'Technik'],
    ['Lernzeit', 'Mathe', 'KS', 'Deutsch', 'Kunst'],
    ['NW', 'Lernzeit', 'Klassenrat', 'KS-MK', null],
  ],
};

// Wichtel-Quiz vor dem Schlüssel: Antwort 0 ist jeweils richtig (wird gemischt)
export const QUIZ = [
  { id: 'w_quiz_1', frage: 'Was macht ihr auf der ersten Stufe der Lösungsleiter?', antworten: ['Ich lese die Aufgabe noch einmal.', 'Ich frage sofort die Lehrkraft.', 'Ich rate einfach.'] },
  { id: 'w_quiz_2', frage: 'Mit welcher Lesestrategie findet ihr das Wichtigste in einem Text?', antworten: ['Schlüsselwörter finden', 'Nur die Bilder anschauen', 'Den Text ganz schnell weglegen'] },
  { id: 'w_quiz_3', frage: 'Wie heißen die drei Phasen beim selbstregulierten Lernen?', antworten: ['Planung – Durchführung – Reflexion', 'Lesen – Schreiben – Rechnen', 'Aufstehen – Frühstücken – Losgehen'] },
];
