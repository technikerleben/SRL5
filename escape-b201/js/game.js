// Escape B201 – Der Wichtel hat den Schlüssel versteckt.
// Point-and-Click-Abenteuer für die ganze Klasse am Smartboard. Engine nach „Der leere Baum“.
import { NAMES, LINES, VOICED, ITEMS, LOCK, LEITER, PLAN, QUIZ } from './texte.js?v=20261218i';
import { initAudio, setMusic, setSfx, setVoice, startMusic, sfx, duckMusic, loadVoice, playVoice, stopVoiceAudio, loadClip, playClip } from './audio.js?v=20261218i';

// ================= Einstellungen =================
const params = new URLSearchParams(location.search);
const CONFIG = {
  gruss: params.get('gruss') || 'Schöne Ferien!',
  unterzeile: params.get('von') ? `wünscht ${params.get('von')}` : 'Die Tür ist offen. Ab in die Weihnachtsferien!',
};
const W = 1672, H = 941;
// Vorhandene Videos in assets/video/. Neue Datei hinzugefügt? Hier eintragen.
const VIDEOS = new Set(['intro', 'finale']);
const DEBUG = params.has('debug');
if (DEBUG) document.body.classList.add('debug');

// ================= Bilder laden =================
// Jedes Bild wird als .webp, .png oder .jpg gesucht. Fehlt es, erscheint ein Platzhalter.
const EXT = ['webp', 'png', 'jpg'];
const folder = (n) => /^bg_/.test(n) ? 'bg' : /^(wichtel_|otter_)/.test(n) ? 'figuren' : 'objekte';
const imgCache = new Map();
function loadImg(name) {
  if (imgCache.has(name)) return imgCache.get(name);
  const p = new Promise((res) => {
    let i = 0; const img = new Image();
    const tryNext = () => { if (i >= EXT.length) return res(null); img.src = `assets/img/${folder(name)}/${name}.${EXT[i++]}`; };
    img.onload = () => res(img.src); img.onerror = tryNext; tryNext();
  });
  imgCache.set(name, p); return p;
}
async function loadFirst(names) {
  for (const n of [].concat(names)) { if (!n) continue; const s = await loadImg(n); if (s) return s; }
  return null;
}

// ================= Spielzustand =================
const ZETTEL = ['zettel_rot', 'zettel_gelb', 'zettel_gruen', 'zettel_blau'];
const S = {
  scene: 'titel', inv: [], sel: null, busy: false, talking: false,
  wFace: 'neutral', oFace: 'gloeckchen', pop: new Set(), newItem: null,
  hint: { ficus: 0, board: 0, plan: 0, globus: 0, pult: 0, finale: 0, lampe: 0, pw: 0 }, hintsUsed: 0,
  f: {}, voice: true, lockVals: [0, 0, 0, 0], leiter: [null, null, null, null], leiterSel: null, pw: '', light: { x: 836, y: 420 },
};
const has = (i) => S.inv.includes(i);
if (DEBUG) window.__S = S;

// ================= DOM & Skalierung =================
const $ = (s) => document.querySelector(s);
const stage = $('#stage'), sceneEl = $('#scene'), layer = $('#layer');
const sayEl = $('#say'), menuEl = $('#menu'), choicesEl = $('#choices'), labelEl = $('#label');
const invItems = $('#invItems'), invActions = $('#invActions');
let scale = 1;
// Die Bühne wird links oben verankert und mit genauen Pixelwerten mittig gesetzt.
// Gemessen wird ein unsichtbares Vollflächen-Element: Das stimmt auch im iPad-Vollbild,
// wo innerWidth/innerHeight und 50 %-Werte manchmal noch die alte Größe melden.
const vp = document.createElement('div');
vp.style.cssText = 'position:fixed;inset:0;pointer-events:none;visibility:hidden';
document.body.appendChild(vp);
function fit() {
  const r = vp.getBoundingClientRect();
  const vw = r.width || innerWidth, vh = r.height || innerHeight;
  scale = Math.min(vw / W, vh / H);
  const x = Math.round((vw - W * scale) / 2), y = Math.round((vh - H * scale) / 2);
  stage.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
}
const refit = () => { fit(); [100, 350, 800, 1500].forEach((t) => setTimeout(fit, t)); };
addEventListener('resize', refit);
addEventListener('orientationchange', refit);
document.addEventListener('fullscreenchange', refit);
document.addEventListener('webkitfullscreenchange', refit);
window.visualViewport?.addEventListener('resize', refit);
fit();
function toBase(ev) {
  const r = stage.getBoundingClientRect();
  return { x: (ev.clientX - r.left) / scale, y: (ev.clientY - r.top) / scale };
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const rnd = (a) => a[Math.floor(Math.random() * a.length)];

// ================= Sprechen =================
let skipFn = null, skipAt = 0, sayHide = null;
const justSkipped = () => Date.now() - skipAt < 450;
let deVoice = null;
function pickVoice() {
  const vs = window.speechSynthesis?.getVoices() || [];
  deVoice = vs.find((v) => /^de[-_]DE/i.test(v.lang)) || vs.find((v) => v.lang?.startsWith('de')) || null;
}
if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function stopVoice() { stopVoiceAudio(); if (window.speechSynthesis) speechSynthesis.cancel(); }
function speakTTS(text, who) {
  return new Promise((res) => {
    if (!window.speechSynthesis) return res('fail');
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE'; if (deVoice) u.voice = deVoice;
    if (who === 'wichtel') { u.pitch = 1.8; u.rate = 1.12; } else { u.pitch = 0.6; u.rate = 0.85; }
    u.onend = () => res('done'); u.onerror = () => res('fail');
    speechSynthesis.cancel(); speechSynthesis.speak(u);
    setTimeout(() => res('done'), Math.max(4000, text.length * 110));
  });
}
async function voice(id, text, who, cancelled) {
  // Spieler bleibt Lesetext; Wichtel und Otter sprechen, wenn es eine Datei gibt
  if (!S.voice || who === 'me' || !VOICED.has(id)) return 'off';
  const buf = await Promise.race([loadVoice(id), wait(8000).then(() => null)]);
  if (cancelled() || !S.voice) return 'off';
  if (!buf) return 'off'; // ohne Datei nur Sprechblase
  return playVoice(buf);
}
// Sprechblase am Sprecher, wenn er im Bild ist
let lastSaid = null;
async function say(who, text, id) {
  hideMenu();
  lastSaid = [who, text, id];
  const clean = text.replace(/\[[^\]]*\]\s*/g, '');
  clearTimeout(sayHide);
  // feste Größe; oben, wo unten das Wichtige liegt (Nahaufnahmen)
  sayEl.className = who + (SCENES[S.scene]?.sayTop ? ' top' : '');
  sayEl.querySelector('b').textContent = NAMES[who] || '\u00a0';
  sayEl.querySelector('span').textContent = clean;
  sayEl.style.display = 'block';
  S.talking = true;
  if (who !== 'me') duckMusic(true);
  await new Promise((resolve) => {
    let done = false;
    const finish = () => { if (done) return; done = true; stopVoice(); resolve(); };
    skipFn = finish;
    const t0 = Date.now(), minT = Math.max(2200, clean.length * 70);
    voice(id, clean, who, () => done).then((r) => {
      const rest = r === 'done' && S.voice ? 350 : Math.max(0, minT - (Date.now() - t0));
      setTimeout(finish, rest);
    });
  });
  if (who !== 'me') duckMusic(false);
  // kurz stehen lassen: folgt gleich die nächste Zeile, blinkt der Kasten nicht
  sayHide = setTimeout(() => { sayEl.style.display = 'none'; }, 350); S.talking = false; skipFn = null;
}
const me = (t) => say('me', t);
const line = (id) => say(LINES[id][0], LINES[id][1], id);
async function wl(id, face = 'frech') { S.wFace = face; render(); await line(id); }
async function ol(id, face) { if (face) S.oFace = face; render(); await line(id); }

// Tippen überspringt laufenden Text
stage.addEventListener('pointerdown', (e) => {
  if (S.talking && skipFn && !e.target.closest('#hud')) { e.stopPropagation(); e.preventDefault(); skipAt = Date.now(); skipFn(); }
}, true);

// ================= Szenen =================
// Drei Raumansichten im Kreis (Pfeile links/rechts) und vier Nahaufnahmen (Zurück-Knopf).
const SCENES = {
  fenster: {
    bg: 'bg_fenster', left: 'regal', right: 'tuer',
    rects: [
      ['fenster', 0, 130, 620, 470], ['beamer', 990, 15, 145, 110], ['stundenplan', 850, 300, 240, 205],
      ['plakate', 1190, 228, 330, 115], ['tafel', 1110, 345, 480, 125], ['lichterkette', 1150, 470, 420, 110],
      ['pult', 760, 560, 320, 150], ['tische', 580, 712, 760, 101],
    ],
    sprites: () => [
      { hs: 'wichtel', img: ['wichtel_' + S.wFace, 'wichtel_neutral'], x: 1160, y: 374, h: 165, emoji: '🎅', cls: 'wichtel' },
      { hs: 'ficus', img: S.f.ficus ? ['ficus_frisch', 'ficus_trocken'] : 'ficus_trocken', x: 708, y: 578, h: 235, emoji: S.f.ficus ? '🌿' : '🥀' },
      !S.f.flasche && { hs: 'flasche', img: 'flasche_leer', x: 1010, y: 790, w: 34, emoji: '🫙' },
    ],
    extra: () => signsHTML() + (S.f.lichter ? lightsHTML() : ''),
  },
  tuer: {
    bg: 'bg_tuer', bgAlt: () => S.f.tuerOffen ? 'bg_tuer_offen' : null, left: 'fenster', right: 'regal',
    rects: [
      ['tafel_rest', 0, 105, 240, 440], ['schrank', 715, 220, 100, 480], ['smartboard', 248, 237, 468, 293],
      ['notebookwagen', 735, 405, 245, 400], ['tuer', 1040, 125, 280, 690], ['wunschliste', 1070, 270, 215, 250],
      ['urkunde', 1120, 35, 100, 110], ['papierkorb', 40, 615, 200, 140], ['tisch_tuer', 1180, 720, 492, 93],
    ],
    sprites: () => [
      S.f.kabel && { hs: 'smartboard', img: 'kabel_steckt', x: 660, y: 770, w: 380, emoji: '🔌' },
      S.f.tuerOffen && { hs: 'tuer', img: ['wichtel_winkend', 'wichtel_neutral'], x: 1200, y: 800, h: 190, emoji: '🎅' },
    ],
    extra: () => S.f.kabel ? `<div class="boardon"><span>🪜</span><b>Lösungsleiter</b></div>` : '',
  },
  regal: {
    bg: 'bg_regal', left: 'tuer', right: 'fenster',
    rects: [
      ['uhr', 95, 283, 70, 80], ['papierspender', 205, 300, 95, 110], ['waschbecken', 130, 465, 160, 95],
      ['regal_links', 390, 295, 220, 300], ['tafel_hinten', 620, 295, 360, 205], ['wuerfelregal', 632, 505, 330, 155],
      ['regal_rechts', 995, 295, 220, 310], ['globus', 1120, 195, 100, 105], ['sitzecke', 1210, 500, 290, 200],
      ['fenster_r', 1410, 130, 262, 400], ['tische_r', 0, 600, 780, 213],
    ],
    sprites: () => [
      { hs: 'otter', img: ['otter_' + S.oFace, 'otter_gloeckchen'], x: 712, y: 514, h: 118, emoji: '🦦' },
    ],
  },
  pult: {
    bg: 'bg_pult', back: 'fenster', rects: [],
    sprites: () => [S.f.schublade && { hs: 'schublade', img: 'schublade_offen', x: 836, y: 600, w: 1100, emoji: '🗄️' }],
    extra: () => S.f.schublade ? '' : lockHTML(),
  },
  plan: {
    bg: 'bg_stundenplan', back: 'fenster', sayTop: true, rects: [], sprites: () => [],
    extra: () => planHTML(),
  },
  board: {
    bg: null, back: 'tuer', rects: [], sprites: () => [],
    extra: () => boardHTML(),
  },
  dunkel: {
    bg: 'bg_tuer', back: 'tuer', sayTop: true, rects: [],
    sprites: () => [],
    extra: () => darkHTML(),
  },
  globus: {
    bg: null, back: 'regal', rects: [], sprites: () => [],
    extra: () => `<div class="globehint">${S.f.globus ? 'Der Globus ist aufgeklappt.' : 'Zum Drehen über den Globus wischen.'}</div>`,
  },
};

// ================= Hotspots =================
const DEFAULTS = {
  look: ['Nichts Besonderes.', 'Sieht ganz normal aus.'],
  take: ['Das bleibt lieber, wo es ist.', 'Das brauchen wir nicht.', 'Nö.'],
  use: ['Wir wüssten nicht, wie.', 'Da passiert nichts.'],
  item: ['Das bringt nichts.', 'Das funktioniert so nicht.', 'Nein, das passt nicht zusammen.'],
};
const HS = {
  // --- Fensterseite ---
  fenster: { name: 'Fenster', look: 'Draußen ist es grau und kalt. Gleich fängt es bestimmt an zu schneien. Und wir sitzen hier fest.', use: 'Die Fenster gehen nur auf Kipp. Da passt nicht mal der Wichtel durch.' },
  beamer: { name: 'Beamer', look: 'Der alte Beamer. Seit es das Smartboard gibt, macht er Dauerurlaub. Der Glückliche.' },
  stundenplan: { name: 'Stundenplan', look: () => S.f.plan ? 'Der Stundenplan ist wieder komplett. Freitag, letzte Stunde: FERIEN.' : 'Unser Stundenplan. Moment, da fehlt doch was!', go: 'plan' },
  plakate: { name: 'Otter-Schilder', look: 'Drei Schilder mit unserem Otter: „Ich bin still“, „Ich muss zur Toilette“ und „Ich möchte trinken“.', take: 'Die Schilder brauchen wir noch. Jeden Tag.' },
  tafel: { name: 'Tafel', look: 'Die Tafel. Oben drauf sitzt der Wichtel und baumelt mit den Beinen.', use: 'Wir könnten etwas an die Tafel schreiben. „Wichtel, gib den Schlüssel her!“ Bringt aber nichts.' },
  lichterkette: { name: 'Lichterkette', look: () => S.f.lichter ? 'Die Lichterkette leuchtet. Sehr gemütlich.' : 'Eine Lichterkette an der Tafel. Sie bleibt dunkel. In der Mitte fehlt ein Birnchen.',
    use: () => S.f.lichter ? 'Die leuchtet schon.' : 'Ohne das fehlende Birnchen bleibt alles dunkel.',
    item: (i) => i === 'birnchen2' ? fixLights() : i === 'gluehbirne' ? 'Das Birnchen ist zu groß für die Lichterkette. Das gehört eher in eine Taschenlampe.' : null },
  pult: { name: 'Lehrerpult', look: () => S.f.schublade ? 'Die Schublade ist offen und leer.' : 'Das Lehrerpult. Die Schublade hat ein Zahlenschloss mit vier bunten Rädern!', go: 'pult' },
  tische: { name: 'Tische', look: 'Unsere Gruppentische. Alle Stühle sind schon hochgestellt. Ferien!', take: 'Den Tisch nehmen wir nicht mit in die Ferien.' },
  wichtel: { name: 'Der Wichtel', look: 'Der Wichtel. Rote Mütze, weißer Bart, Ringelbeine. Und er grinst. Man sieht es nicht, aber man spürt es.',
    take: async () => { sfx.giggle(); return 'Wir greifen nach ihm. Er kichert und zieht die Beine hoch. Zu hoch!'; },
    use: () => S.f.quiz && !S.f.schluessel ? runQuiz() : hint(), talk: () => S.f.quiz && !S.f.schluessel ? runQuiz() : hint(),
    item: (i) => giveWichtel(i) },
  ficus: { name: 'Ficus', look: () => S.f.ficus ? 'Der Ficus steht wieder stramm. Gut gemacht.' : 'Ein Ficus. Die Blätter hängen traurig runter. Der hat seit Wochen nichts getrunken.',
    take: 'Der Topf ist viel zu schwer.', use: () => S.f.ficus ? 'Dem geht es gut.' : 'Wir streicheln die Blätter. Er bleibt traurig. Er braucht etwas anderes.',
    item: (i) => i === 'flasche_voll' ? waterFicus() : i === 'flasche_leer' ? 'Die Flasche ist leer. Gießen mit Luft klappt nicht.' : null },
  flasche: { name: 'Trinkflasche', look: 'Eine Trinkflasche auf dem Tisch. Leer. Die hat jemand vergessen.', take: () => pick('flasche_leer', 'flasche', 'Eine leere Trinkflasche. Kann man bestimmt brauchen.'), use: () => HS.flasche.take() },

  // --- Türseite ---
  schrank: { name: 'Schrank', look: 'Ein Holzschrank. Hier wohnen Bastelsachen, die keiner mehr findet.', use: 'Abgeschlossen. Natürlich.' },
  tisch_tuer: { name: 'Tisch', look: 'Ein Tisch mit einer schwarzen Filzmatte. Hier wird sonst gelötet und gebastelt.' },
  tafel_rest: { name: 'Tafel', look: 'Die andere Hälfte der Tafel. Hier stehen noch die Namen vom Tafeldienst.' },
  smartboard: { name: 'Smartboard',
    look: () => S.f.kabel ? 'Das Smartboard leuchtet! Darauf ist eine Leiter zu sehen.' : 'Das Smartboard ist schwarz. Wir sehen nur unser Spiegelbild. Ziemlich gut sehen wir aus. Aber das hilft nicht.',
    use: () => S.f.kabel ? goTo('board') : 'Wir drücken auf den Knopf. Nichts. Das Kabel fehlt!',
    take: 'Das Smartboard ist auf Rollen. Aber durch die Tür kommen wir damit auch nicht.',
    item: (i) => i === 'stecker' ? plugIn() : null },
  notebookwagen: { name: 'Notebookwagen',
    look: () => S.f.zettelWeg && !S.f.rot ? 'Unter dem Notebookwagen ist ein schmaler, dunkler Spalt. Da liegt bestimmt der rote Zettel.' : 'Notebookwagen 2. Abgeschlossen. Darin schlafen die Laptops schon in den Ferien.',
    use: () => S.f.zettelWeg && !S.f.rot ? goTo('dunkel') : 'Abgeschlossen. Und der Wichtel hat den Schlüssel bestimmt auch nicht.',
    item: (i) => i === 'lampe_an' && S.f.zettelWeg && !S.f.rot ? goTo('dunkel') : i === 'lampe_an' ? 'Wir leuchten unter den Wagen. Staubmäuse. Sonst nichts.' : null },
  tuer: { name: 'Klassentür', look: () => S.f.tuerOffen ? 'Die Tür ist offen!' : 'Die Klassentür. Abgeschlossen. Dahinter warten die Ferien.',
    use: async () => { if (S.f.tuerOffen) return; sfx.thud(); return 'Wir rütteln an der Klinke. Zu. Ganz eindeutig zu.'; },
    item: (i) => i === 'schluessel' ? finale() : null },
  wunschliste: { name: 'Wichtel-Wunschliste', item: (i) => i === 'schluessel' ? finale() : null, look: 'Unsere Wichtel-Wunschliste. Ganz klein steht darunter: „Wichtel wünscht sich: sein Glöckchen zurück.“ Und noch kleiner: „Mein neues Smartboard-Passwort: das Tier eurer Klasse!“', take: 'Die bleibt hängen. Wir sind ja nicht der Wichtel.' },
  urkunde: { name: 'Urkunde', look: 'Eine Urkunde über der Tür. Sehr offiziell. Sehr eingerahmt.' },
  papierkorb: { name: 'Papierkorb',
    look: () => !S.f.stecker ? 'Ein Papierkorb. Ganz unten liegt etwas Schwarzes, Langes.' : !S.f.birne2 ? 'Papierschnipsel. Dazwischen glitzert etwas Kleines.' : 'Nur noch Papierschnipsel.',
    take: () => !S.f.stecker ? (sfx.paper(), pick('stecker', 'stecker', 'Ein Stromkabel! Wer wirft denn so was weg? Ach so. Der Wichtel.'))
      : !S.f.birne2 ? (sfx.paper(), pick('birnchen2', 'birne2', 'Zwischen den Schnipseln liegt ein winziges Birnchen. Wie für eine Lichterkette.')) : 'Da ist nur noch Papier drin.',
    use: () => HS.papierkorb.take() },

  // --- Regalwand ---
  uhr: { name: 'Uhr', look: 'Die Uhr tickt. Jede Minute hier drin ist eine Minute weniger Ferien.' },
  papierspender: { name: 'Papiertuchspender',
    look: () => S.f.karte ? 'Ein Papiertuchspender. Ganz normale Papiertücher.' : 'Ein Papiertuchspender. Hinter den Tüchern steckt etwas Buntes.',
    take: () => S.f.karte ? 'Wir haben genug Tücher.' : (sfx.paper(), pick('karte_ferien', 'karte', 'Wir ziehen an den Tüchern, und raus fällt eine Magnetkarte mit Schneeflocken!')),
    use: () => HS.papierspender.take() },
  waschbecken: { name: 'Waschbecken', look: 'Ein Waschbecken. Fließend Wasser, kalt. Und nur kalt.',
    use: async () => { sfx.water(); return 'Wir waschen uns die Hände. Sauber. Aber immer noch eingeschlossen.'; },
    item: (i) => i === 'flasche_leer' ? fillBottle() : i === 'flasche_voll' ? 'Die ist schon voll.' : null },
  regal_links: { name: 'Eigentumsboxen',
    look: () => S.f.lampe ? 'Unsere Eigentumsboxen. In jeder steckt ein kleines Chaos.' : 'Unsere Eigentumsboxen. Aus einer schaut etwas aus Holz heraus.',
    take: () => S.f.lampe ? 'Wir schauen in ein paar Boxen. Stifte, Hefte, ein Radiergummi in Pizzaform. Nichts Wichtiges.' : pick('taschenlampe', 'lampe', 'Eine Taschenlampe aus dem Technikunterricht! Aber sie leuchtet nicht. Das Birnchen ist durchgebrannt.'),
    use: () => HS.regal_links.take() },
  regal_rechts: { name: 'Eigentumsboxen',
    look: () => S.f.postkarte ? 'Noch mehr Boxen. Die Post ist raus.' : 'Noch mehr Eigentumsboxen. Aus einer schaut eine Postkarte heraus!',
    take: () => S.f.postkarte ? 'Mehr Post gibt es nicht.' : pick('postkarte', 'postkarte', 'Eine Postkarte! Mit Schnee und Nordlicht drauf.'),
    use: () => HS.regal_rechts.take() },
  tafel_hinten: { name: 'Tafel', look: 'Die Tafel hinten mit unseren Namensschildern und der Papierkette.' },
  wuerfelregal: { name: 'Regal', look: 'Ein kleines Regal mit roten Schubladen. Oben drauf sitzt unser Kuschel-Otter.', use: 'In den Schubladen: Kleber, Scheren, Tesafilm. Kein Schlüssel.' },
  otter: { name: 'Kuschel-Otter',
    look: () => S.f.otter ? 'Der Kuschel-Otter schläft. Satt und zufrieden.' : 'Unser Kuschel-Otter. Um den Hals trägt er ein goldenes Glöckchen!',
    take: () => S.f.otter ? 'Psst. Er schläft.' : 'Wir wollen ihm das Glöckchen abnehmen. Er hält es ganz fest. Erst mal reden?',
    use: () => talkOtter(), talk: () => talkOtter(),
    item: (i) => i === 'flasche_voll' ? giveOtter() : i === 'flasche_leer' ? 'Der Otter schaut in die leere Flasche. Dann schaut er uns an. Enttäuscht.' : null },
  globus: { name: 'Globus', look: () => S.f.globus ? 'Der Globus ist aufgeklappt. Innen ist er leer.' : 'Ein Globus. Ganz oben auf dem Regal.', go: 'globus' },
  sitzecke: { name: 'Sitzecke',
    look: 'Die Kuschelecke mit den großen Kissen. Hier wird gelesen. Oder geschlafen.',
    use: () => S.f.birne ? 'Wir lassen uns in die Kissen fallen. Herrlich. Aber die Tür!' : (sfx.pickup(), pick('gluehbirne', 'birne', 'Wir wühlen in den Kissen. Ein winziges Birnchen!')),
    take: 'Die Kissen sind zu groß für den Rucksack.' },
  fenster_r: { name: 'Fenster', look: 'Draußen auf dem Schulhof ist niemand mehr. Alle sind schon in den Ferien. Außer uns.' },
  tische_r: { name: 'Tische', look: 'Lange Tischreihen. Auf einem Stuhl hängt noch eine Jacke. Die vermisst gleich jemand.' },

  // --- Nahaufnahme Pult ---
  schublade: { name: 'Schublade', look: 'Die Schublade ist leer. Den Schlüssel hat der Wichtel.' },
  // --- Nahaufnahme Stundenplan ---
  luecke: { name: 'Leere Stelle', look: () => S.f.plan ? 'Da hängt jetzt die Ferien-Karte.' : 'Freitag, letzte Stunde. Da fehlt eine Karte!',
    use: () => S.f.plan ? 'Passt.' : has('karte_ferien') ? placeCard() : 'Wir haben nichts, was da hinpasst.',
    item: (i) => i === 'karte_ferien' ? placeCard() : null },
};

// Lichtkegel der Taschenlampe folgt Finger bzw. Maus
function moveLight(e) {
  const dk = sceneEl.querySelector('.darkness'); if (!dk) return;
  const p = toBase(e); S.light = { x: p.x, y: p.y };
  dk.style.setProperty('--lx', p.x + 'px'); dk.style.setProperty('--ly', p.y + 'px');
}
sceneEl.addEventListener('pointermove', moveLight);
sceneEl.addEventListener('pointerdown', moveLight);

// ================= Rendern =================
function spriteEl(sp) {
  const el = document.createElement('div');
  el.className = 'sprite' + (sp.top ? ' top' : '') + (sp.cls ? ' ' + sp.cls : '') + (sp.h ? ' fixh' : '');
  el.style.left = sp.x + 'px'; el.style.top = sp.y + 'px';
  if (sp.h) el.style.height = sp.h + 'px'; else el.style.width = sp.w + 'px';
  el.dataset.hs = sp.hs; el.dataset.id = sp.id || sp.hs;
  if (S.pop.has(sp.id || sp.hs)) el.classList.add('pop');
  loadFirst(sp.img).then((src) => {
    if (src) { const im = new Image(); im.src = src; im.draggable = false; el.appendChild(im); }
    else {
      el.classList.add('ph'); el.classList.remove('fixh');
      const sz = sp.w || Math.round(sp.h * 0.7);
      el.style.width = Math.max(90, sz) + 'px'; el.style.height = (sp.h || Math.max(90, sz)) + 'px';
      el.innerHTML = `<span>${sp.emoji || '❓'}</span><small>${[].concat(sp.img)[0]}</small>`;
    }
  });
  bindHs(el, sp.hs);
  return el;
}
function bindHs(el, id) {
  el.addEventListener('click', (e) => onHotspot(id, e));
  el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') showLabel(id, e); });
  el.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') showLabel(id, e); });
  el.addEventListener('pointerleave', () => { labelEl.style.display = 'none'; });
}
function render() {
  const sc = SCENES[S.scene]; if (!sc) return;
  sceneEl.innerHTML = '';
  sceneEl.className = 'sc-' + S.scene;
  if (sc.bg) {
    const bg = new Image(); bg.className = 'bg'; bg.draggable = false;
    const want = [sc.bgAlt?.(), sc.bg].filter(Boolean);
    loadFirst(want).then((s) => {
      if (s) bg.src = s;
      else { sceneEl.classList.add('nobg'); sceneEl.dataset.bg = want[0]; }
    });
    sceneEl.appendChild(bg);
  }
  for (const [id, x, y, w, h] of sc.rects) {
    const d = document.createElement('div');
    d.className = 'hs'; d.dataset.name = HS[id].name; d.dataset.id = id;
    Object.assign(d.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
    bindHs(d, id); sceneEl.appendChild(d);
  }
  if (sc.extra) {
    const x = document.createElement('div'); x.className = 'scx'; x.innerHTML = sc.extra();
    sceneEl.appendChild(x); bindExtra(x);
  }
  for (const sp of sc.sprites().filter(Boolean)) sceneEl.appendChild(spriteEl(sp));
  S.pop.clear();
  $('#btnBack').style.display = sc.back ? 'block' : 'none';
  $('#btnLeft').style.display = $('#btnRight').style.display = sc.left ? 'grid' : 'none';
  globeShow(S.scene === 'globus');
  renderInv();
}
function renderInv() {
  invItems.innerHTML = '';
  for (const id of S.inv) {
    const it = ITEMS[id], d = document.createElement('div');
    d.className = 'item' + (S.sel === id ? ' sel' : '') + (S.newItem === id ? ' new' : '');
    d.title = it.name; d.dataset.id = id;
    if (it.note) d.innerHTML = `<span class="note" style="background:${it.note}">${it.digit}</span>`;
    else loadImg(it.img || id).then((src) => { d.innerHTML = src ? `<img src="${src}" alt="">` : `<span class="ph">${it.emoji}</span>`; });
    d.addEventListener('click', () => onItem(id));
    d.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') showLabelText(it.name, e); });
    d.addEventListener('pointerleave', () => { labelEl.style.display = 'none'; });
    invItems.appendChild(d);
  }
  S.newItem = null;
  invActions.classList.toggle('on', !!S.sel);
}
function wobble(id) {
  const el = sceneEl.querySelector(`[data-id="${id}"]`);
  if (el) { el.classList.remove('wobble'); void el.offsetWidth; el.classList.add('wobble'); }
}
function showLabel(id, e) { const n = HS[id].name; showLabelText(S.sel ? `${ITEMS[S.sel].name} → ${n}` : n, e); }
function showLabelText(t, e) {
  const p = toBase(e);
  labelEl.textContent = t; labelEl.style.left = p.x + 'px'; labelEl.style.top = p.y + 'px'; labelEl.style.display = 'block';
}

// ---------- HTML-Bausteine der Nahaufnahmen ----------
function lightsHTML() {
  const cols = ['#ffd56b', '#ff6b6b', '#7bd3ff', '#9dff8a', '#ffb3f0'];
  let h = '<div class="lights">';
  for (let i = 0; i < 16; i++) {
    const t = i / 15, x = 1124 + t * 456, y = 372 + Math.sin(t * Math.PI) * 182 - (t > .5 ? (t - .5) * 30 : 0);
    const c = cols[i % cols.length];
    h += `<i style="left:${x}px;top:${y}px;background:${c};box-shadow:0 0 16px 5px ${c};animation-delay:${(i * 0.23) % 1.6}s"></i>`;
  }
  return h + '</div>';
}
function signsHTML() {
  const sg = [[1200, 247, 78, 93, 'Ich bin still'], [1308, 237, 82, 100, 'Ich muss zur Toilette'], [1423, 232, 87, 101, 'Ich möchte trinken']];
  return sg.map(([x, y, w, h, t]) => `<div class="sign" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><i>🦦</i>${t}</div>`).join('');
}
function lockHTML() {
  return `<div class="lock">${LOCK.map((w, i) => `
    <button class="wheel" data-wheel="${i}" style="--c:${w.col}" aria-label="${w.farbe}es Rad">
      <span class="up">▲</span><b>${S.lockVals[i]}</b><span class="dn">▼</span><small>${w.farbe}</small></button>`).join('')}
    <button class="open" data-open="1">Öffnen</button></div>`;
}
// Gemaltes Raster in bg_stundenplan (Bild 1536×1024, auf 813 px Höhe eingepasst, links 226 px Rand)
const PLAN_X = [412, 589, 764, 942, 1120], PLAN_Y = [106, 193, 280, 368, 455, 541, 629], PLAN_W = 157, PLAN_H = 70;
function planHTML() {
  const cell = (r, c, cls, txt, extra = '') => `<i class="pc ${cls}" ${extra} style="left:${PLAN_X[c]}px;top:${PLAN_Y[r]}px;width:${PLAN_W}px;height:${PLAN_H}px">${txt}</i>`;
  let h = '<div class="plan">';
  PLAN.tage.forEach((t, c) => { h += cell(0, c, 'head', t); });
  PLAN.stunden.forEach((row, r) => {
    h += `<i class="pc nr" style="left:${PLAN_X[0] - 70}px;top:${PLAN_Y[r + 1] + 8}px">${r + 1}</i>`;
    row.forEach((f, c) => {
      if (f) h += cell(r + 1, c, 'card', f);
      else h += S.f.plan ? cell(r + 1, c, 'card ferien', 'FERIEN') : cell(r + 1, c, 'card gap', '?', 'data-hs="luecke" data-id="luecke"');
    });
  });
  return h + '</div>';
}
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function boardHTML() {
  if (!S.f.passwort) return `<div class="board pw"><h2>Smartboard gesperrt. Bitte Passwort eingeben.</h2>
    <div class="pwfield">${(S.pw || '').padEnd(5, '·').split('').join(' ')}</div>
    <div class="keys">${ABC.split('').map((c) => `<button data-key="${c}">${c}</button>`).join('')}<button data-key="DEL" class="wide">⌫</button><button data-key="OK" class="wide ok">OK</button></div></div>`;
  if (S.f.leiter) return `<div class="board done"><div class="ladder">${LEITER.map((t, i) => `<div class="rung ok" style="order:${4 - i}"><em>${i + 1}</em>${t}</div>`).join('')}</div>
    <div class="boardmsg">Geschafft! Die Lösungsleiter steht.</div></div>`;
  const placed = new Set(S.leiter.filter((x) => x !== null));
  const order = S.f.leiterOrder || (S.f.leiterOrder = [2, 0, 3, 1]);
  return `<div class="board"><h2>Bringt die Lösungsleiter in Ordnung! Von unten nach oben.</h2>
    <div class="ladder">${[3, 2, 1, 0].map((r) => `<div class="rung ${S.leiter[r] !== null ? 'ok' : ''}" data-rung="${r}"><em>${r + 1}</em>${S.leiter[r] !== null ? LEITER[S.leiter[r]] : ''}</div>`).join('')}</div>
    <div class="cards">${order.filter((i) => !placed.has(i)).map((i) => `<button class="lcard ${S.leiterSel === i ? 'sel' : ''}" data-card="${i}">${LEITER[i]}</button>`).join('')}</div></div>`;
}
function bindExtra(x) {
  x.querySelectorAll('[data-wheel]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation(); if (S.busy || S.talking || justSkipped()) return;
    const i = +b.dataset.wheel, down = !!e.target.closest('.dn');
    S.lockVals[i] = (S.lockVals[i] + (down ? 9 : 1)) % 10; sfx.tick();
    b.querySelector('b').textContent = S.lockVals[i];
  }));
  x.querySelector('[data-open]')?.addEventListener('click', (e) => { e.stopPropagation(); if (!S.busy && !S.talking) run(tryLock); });
  x.querySelectorAll('[data-hs]').forEach((el) => bindHs(el, el.dataset.hs));
  x.querySelectorAll('[data-card]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation(); if (S.busy || S.talking || justSkipped()) return;
    const i = +b.dataset.card; S.leiterSel = S.leiterSel === i ? null : i; sfx.click(); render();
  }));
  x.querySelectorAll('[data-rung]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation(); if (S.busy || S.talking || justSkipped()) return;
    if (S.leiterSel === null) return run(() => me('Erst eine Karte antippen, dann die Sprosse.'));
    run(() => placeRung(+b.dataset.rung));
  }));
  x.querySelectorAll('[data-key]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation(); if (S.busy || S.talking || justSkipped()) return;
    const k = b.dataset.key;
    if (k === 'OK') return run(checkPw);
    sfx.tick();
    S.pw = k === 'DEL' ? S.pw.slice(0, -1) : (S.pw + k).slice(0, 8);
    x.querySelector('.pwfield').textContent = S.pw.padEnd(5, '·').split('').join(' ');
  }));
  x.querySelector('[data-floor]')?.addEventListener('click', (e) => {
    e.stopPropagation(); moveLight(e); if (S.busy || S.talking || justSkipped() || !tapOk()) return;
    run(findRed);
  });
  x.querySelector('.boardon')?.addEventListener('click', (e) => { e.stopPropagation(); if (!S.busy && !S.talking) goTo('board'); });
}

// ================= Spielstand =================
const SAVE_KEY = 'escape-b201-spielstand-v1';
let playMs = 0, resumeAt = null;
const playTime = () => playMs + (resumeAt ? Date.now() - resumeAt : 0);
function clockRun(on) {
  if (on && resumeAt === null) resumeAt = Date.now();
  if (!on && resumeAt !== null) { playMs += Date.now() - resumeAt; resumeAt = null; }
}
function saveGame() {
  if (!S.started || S.done || S.scene === 'titel') return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      scene: S.scene, inv: S.inv, f: S.f, hint: S.hint, hintsUsed: S.hintsUsed, leiter: S.leiter, playMs: playTime(), savedAt: Date.now(),
    }));
  } catch {}
}
function loadGame() {
  try {
    const d = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (d && SCENES[d.scene] && Array.isArray(d.inv) && !d.f?.tuerOffen) return d;
  } catch {}
  return null;
}
function clearGame() { try { localStorage.removeItem(SAVE_KEY); } catch {} }
document.addEventListener('visibilitychange', () => {
  if (!S.started || S.done) return;
  if (document.hidden) { clockRun(false); saveGame(); } else clockRun(true);
});
addEventListener('pagehide', saveGame);

// ================= Bedienung =================
async function run(fn) {
  if (S.busy) return;
  S.busy = true;
  try { await fn(); } catch (err) { console.error(err); } finally { S.busy = false; saveGame(); }
}
async function result(r) { r = await r; if (typeof r === 'string') await me(r); }
// Am Smartboard tippen oft mehrere Kinder gleichzeitig: kurz hintereinander zählt nur der erste Tipp.
let lastTap = 0;
function tapOk() { const n = Date.now(); if (n - lastTap < 350) return false; lastTap = n; return true; }
function onHotspot(id, e) {
  e.stopPropagation();
  if (S.busy || S.talking || justSkipped() || !tapOk()) return;
  if (S.sel) { const it = S.sel; deselect(); run(() => useItemOn(it, id)); return; }
  const h = HS[id];
  if (h.go && !(h.goIf && !h.goIf())) { hideMenu(); run(async () => { await goTo(h.go); }); return; }
  showMenu(id, toBase(e));
}
function showMenu(id, p) {
  const h = HS[id];
  const verbs = [['look', 'Ansehen'], ['take', 'Nehmen'], ['use', 'Benutzen']];
  if (h.talk) verbs.push(['talk', 'Reden']);
  menuEl.innerHTML = `<h4>${h.name}</h4>`;
  for (const [v, label] of verbs) {
    const b = document.createElement('button'); b.textContent = label; b.dataset.v = v;
    b.addEventListener('click', (e) => { e.stopPropagation(); if (!tapOk()) return; hideMenu(); run(() => doVerb(id, v)); });
    menuEl.appendChild(b);
  }
  menuEl.style.display = 'block';
  const mw = menuEl.offsetWidth, mh = menuEl.offsetHeight;
  menuEl.style.left = Math.max(10, Math.min(W - mw - 10, p.x + 20)) + 'px';
  menuEl.style.top = Math.max(10, Math.min(H - 140 - mh, p.y - mh / 2)) + 'px';
}
function hideMenu() { menuEl.style.display = 'none'; }
async function doVerb(id, v) {
  const h = HS[id], handler = h[v];
  if (handler === undefined) return me(rnd(DEFAULTS[v] || DEFAULTS.use));
  await result(typeof handler === 'function' ? handler() : handler);
}
// Rückgabe null = passt nicht, undefined = erledigt, Text = Kommentar
async function useItemOn(item, id) {
  const h = HS[id];
  const r = h.item ? await h.item(item) : null;
  if (r === null) { sfx.wrong(); return me(rnd(DEFAULTS.item)); }
  if (typeof r === 'string') await me(r);
}
stage.addEventListener('click', (e) => { if (!e.target.closest('#menu')) hideMenu(); });

// Inventar
function onItem(id) {
  if (S.busy || S.talking || justSkipped()) return;
  hideMenu();
  if (!S.sel) { S.sel = id; renderInv(); return; }
  if (S.sel === id) { deselect(); return; }
  const a = S.sel; deselect(); run(() => combine(a, id));
}
function deselect() { S.sel = null; renderInv(); }
invActions.addEventListener('click', (e) => {
  const a = e.target.dataset.a; if (!a || !S.sel) return;
  e.stopPropagation();
  const it = S.sel;
  if (a === 'drop') return deselect();
  deselect();
  if (a === 'look') run(() => me(ITEMS[it].look));
  if (a === 'use') run(() => useAlone(it));
});
function give(id) { if (!has(id)) S.inv.push(id); S.newItem = id; sfx.pickup(); }
function take(id) { S.inv = S.inv.filter((x) => x !== id); if (S.sel === id) S.sel = null; }
async function pick(item, flag, text) {
  S.f[flag] = true; give(item); render();
  return text || `${ITEMS[item].name} eingesteckt.`;
}
async function combine(a, b) {
  const k = [a, b].sort().join('+');
  if (ZETTEL.includes(a) && ZETTEL.includes(b)) return me('Zwei Zettel, zwei Ziffern. Die gehören bestimmt zu einem Zahlenschloss.');
  if (k === 'gluehbirne+taschenlampe') {
    take('gluehbirne'); take('taschenlampe'); sfx.click(); await wait(300); give('lampe_an'); renderInv(); sfx.sparkle();
    return me('Altes Birnchen raus, neues rein, Schalter an … Licht! Wir sind doch Technikprofis.');
  }
  if (k === 'birnchen2+taschenlampe') return me('Das Birnchen ist viel zu klein für die Taschenlampe.');
  if (k === 'flasche_voll+gluehbirne' || k === 'flasche_leer+gluehbirne') return me('Wasser und Strom? Lieber nicht. Wir sind doch Technikprofis.');
  sfx.wrong(); return me('Das passt nicht zusammen.');
}
async function useAlone(it) {
  if (it === 'flasche_voll') return me('Ein Schluck für uns? Nein, das Wasser brauchen wir noch.');
  if (it === 'flasche_leer') return me('Leer. Irgendwo im Raum gibt es bestimmt Wasser.');
  if (it === 'postkarte') return me(ITEMS.postkarte.look);
  if (it === 'taschenlampe') return me('Klick. Klick. Nichts. Das Birnchen ist durchgebrannt.');
  if (it === 'lampe_an') return S.f.zettelWeg && !S.f.rot ? me('Wo ist es denn richtig dunkel? Unter dem Notebookwagen!') : me('Wir leuchten herum. Sehr hell. Sehr schön.');
  if (it === 'gloeckchen') { sfx.jingle(); return me('Klingeling! Das hört der Wichtel bestimmt gern.'); }
  if (ZETTEL.includes(it)) { await me(ITEMS[it].look); return me('Wo gibt es etwas in dieser Farbe zum Einstellen?'); }
  if (it === 'schluessel') return S.scene === 'tuer' ? finale() : me('Der passt bestimmt in die Klassentür.');
  return me('Damit allein können wir nichts anfangen.');
}

// ================= Rätsel =================
// Kette Ficus
async function fillBottle() {
  take('flasche_leer'); sfx.water(); await wait(900); give('flasche_voll'); renderInv();
  return 'Wir füllen die Flasche am Waschbecken. Randvoll!';
}
async function waterFicus() {
  if (S.f.ficus) return 'Der hat genug getrunken.';
  take('flasche_voll'); sfx.water(); await wait(900);
  S.f.ficus = true; S.pop.add('ficus'); give('flasche_leer'); render(); sfx.sparkle();
  await me('Wir gießen den Ficus. Er richtet sich auf, und aus den Blättern fällt ein grüner Zettel!');
  await zettel('zettel_gruen');
}
async function zettel(id) {
  sfx.paper(); give(id); renderInv();
  if (!S.f.zettelKommentar) { S.f.zettelKommentar = true; S.wFace = 'erschrocken'; await line('w_zettel'); S.wFace = 'neutral'; render(); }
  if (ZETTEL.every(has)) await me('Wir haben alle vier Zettel! Rot, Gelb, Grün und Blau. Das schreit nach einem Zahlenschloss.');
}

// Kette Smartboard
async function plugIn() {
  if (S.f.kabel) return 'Das Kabel steckt schon.';
  take('stecker'); sfx.plug(); await wait(400);
  S.f.kabel = true; S.pop.add('smartboard'); render(); sfx.boardOn();
  await me('Kabel rein, Knopf drücken … Das Smartboard geht an! Darauf ist eine Leiter zu sehen.');
}
async function placeRung(r) {
  const c = S.leiterSel; S.leiterSel = null;
  if (S.leiter[r] !== null) { render(); return me('Da hängt schon eine Karte.'); }
  if (c !== r) {
    sfx.wrong(); render();
    if (!S.f.leiterFalsch) { S.f.leiterFalsch = true; return line('w_leiter_falsch'); }
    return me('Die Karte rutscht wieder runter. Falsche Stufe.');
  }
  S.leiter[r] = c; sfx.click(); render();
  if (S.leiter.every((x) => x !== null)) {
    S.f.leiter = true; sfx.lightsOn(); render(); await wait(1200);
    await me('Die Leiter leuchtet auf! Aus dem Smartboard-Rahmen fällt ein blauer Zettel.');
    await zettel('zettel_blau');
  }
}

async function checkPw() {
  if (S.pw === 'OTTER') {
    S.f.passwort = true; S.pw = ''; sfx.boardOn(); render();
    return me('Passwort richtig! Das Smartboard ist entsperrt. Da ist die Leiter.');
  }
  sfx.wrong(); S.pw = ''; render();
  if (!S.f.pwFalsch) { S.f.pwFalsch = true; return line('w_passwort_falsch'); }
  return me('Falsches Passwort. Das Feld ist wieder leer.');
}

// Unter dem Notebookwagen: Taschenlampe als Lichtkegel
const RED_AT = { x: 1180, y: 600 };
function darkHTML() {
  const lit = has('lampe_an');
  return `${S.f.rot ? '' : `<div class="floornote" style="left:${RED_AT.x}px;top:${RED_AT.y}px"></div>`}
    <div class="darkness ${lit ? 'lit' : ''}" style="--lx:${S.light.x}px;--ly:${S.light.y}px"></div>
    <div class="floorhit" data-floor="1"></div>
    <div class="globehint">${lit ? 'Mit dem Finger leuchten. Den Zettel antippen!' : 'Hier ist es stockdunkel.'}</div>`;
}
async function findRed() {
  if (S.f.rot) return me('Hier liegen nur noch Staubmäuse.');
  if (!has('lampe_an')) return line('w_dunkel');
  const d = Math.hypot(S.light.x - RED_AT.x, S.light.y - RED_AT.y);
  if (d > 190) return me(rnd(['Staubmäuse.', 'Ein alter Radiergummi. Kein Zettel.', 'Nur Staub. Weiterleuchten!']));
  S.f.rot = true; render();
  await me('Da ist er! Der rote Zettel lag ganz hinten unter dem Wagen.');
  await zettel('zettel_rot');
}

// Kette Stundenplan
async function placeCard() {
  if (S.f.plan) return 'Die Karte hängt schon.';
  take('karte_ferien'); sfx.click(); S.f.plan = true; render(); sfx.sparkle(); await wait(500);
  await me('Freitag, letzte Stunde: FERIEN. So muss das! Hinter der Karte klebt ein gelber Zettel.');
  await zettel('zettel_gelb');
}

// Kette Globus (three.js)
let globe = null, globeCanvas = null;
async function globeShow(on) {
  if (on && !globeCanvas) {
    globeCanvas = document.createElement('canvas'); globeCanvas.id = 'globe';
    try {
      const { createGlobe } = await import('./globe.js?v=20261218i');
      globe = createGlobe(globeCanvas, { texture: 'assets/img/objekte/globus_textur.jpg', onAligned: () => run(globeOpen) });
      if (DEBUG) window.__globe = globe;
    } catch (err) { console.warn('Globus nicht verfügbar', err); }
  }
  if (!globeCanvas) return;
  if (on) { if (S.scene === 'globus' && !globeCanvas.isConnected) sceneEl.appendChild(globeCanvas); globe?.resume(); }
  else globe?.pause();
}
async function globeOpen() {
  if (S.f.globus) return;
  S.f.globus = true; sfx.lid(); await wait(400); sfx.sparkle(); render();
  await me(S.f.postkarte ? 'Lappland! Der Globus klickt und klappt auf. Ein roter Zettel flattert heraus …' : 'Finnland, ganz oben! Der Globus klickt und klappt auf. Ein roter Zettel flattert heraus …');
  S.f.zettelWeg = true; sfx.whoosh();
  await me('… segelt durch den ganzen Raum und rutscht unter den Notebookwagen!');
  S.wFace = 'erschrocken'; await line('w_zettel_weg'); S.wFace = 'neutral'; render();
}

// Zahlenschloss am Pult
async function tryLock() {
  const ok = LOCK.every((w, i) => S.lockVals[i] === w.code);
  if (!ok) { sfx.wrong(); return line('w_code_falsch'); }
  sfx.unlock(); await wait(500); sfx.drawer();
  S.f.schublade = true; ZETTEL.forEach(take); render();
  await me('Klick! Die Schublade springt auf. Und da liegt … der Schlüssel!');
  sfx.whoosh(); await goTo('fenster');
  S.wFace = 'schluessel'; S.pop.add('wichtel'); render();
  await line('w_schublade');
  await line('w_gloeckchen_will');
}

// Finale-Kette: Otter, Glöckchen, Wichtel
function choose(options, title) {
  return new Promise((res) => {
    choicesEl.innerHTML = title ? `<h4>${title}</h4>` : '';
    options.forEach(([text, orig], i) => {
      const b = document.createElement('button'); b.textContent = text; b.dataset.i = orig ?? i;
      b.addEventListener('click', (e) => { e.stopPropagation(); choicesEl.style.display = 'none'; res(i); });
      choicesEl.appendChild(b);
    });
    choicesEl.style.display = 'block';
  });
}
async function talkOtter() {
  if (S.f.otter) return ol('o_danach');
  if (!S.f.otterHallo) { S.f.otterHallo = true; await ol('o_hallo'); }
  let again = true;
  while (again) {
    const opts = [
      ['Woher hast du das Glöckchen?', async () => { await ol('o_gloeckchen'); return true; }],
      ['Können wir das Glöckchen haben?', async () => { await ol('o_durst', 'durstig'); S.f.otterDurst = true; return false; }],
      ['Schlaf gut, Otter.', async () => false],
    ];
    const i = await choose(opts);
    await say('me', opts[i][0]);
    again = await opts[i][1]();
  }
  S.oFace = 'gloeckchen'; render();
}
async function giveOtter() {
  if (S.f.otter) return 'Er schläft schon.';
  take('flasche_voll'); S.oFace = 'trinkt'; render(); sfx.slurp(); await wait(800);
  await line('o_danke');
  // Flasche zurückgeben, sonst kann man den Ficus danach nicht mehr gießen
  S.f.otter = true; S.oFace = 'ohne'; give('gloeckchen'); give('flasche_leer'); sfx.jingle(); render();
  await line('w_winterschlaf');
}
async function giveWichtel(i) {
  if (i === 'gloeckchen') {
    if (!S.f.schublade) { sfx.jingle(); return 'Der Wichtel streckt die Hand aus. „Mein Glöckchen! Behaltet es noch. Erst knackt ihr meine Schublade.“'; }
    take('gloeckchen'); sfx.jingle(); S.wFace = 'winkend'; S.f.quiz = true; render();
    await line('w_gloeckchen_da');
    return runQuiz();
  }
  if (ZETTEL.includes(i)) return 'Der Wichtel kichert. „Den Zettel will ich nicht zurück. Zu spät!“';
  return null;
}

async function runQuiz() {
  S.wFace = 'frech'; render();
  await line('w_quiz_start');
  for (const q of QUIZ) {
    for (;;) {
      await line(q.id);
      const order = [0, 1, 2].sort(() => Math.random() - 0.5);
      const i = await choose(order.map((o) => [q.antworten[o], o]), q.frage);
      if (order[i] === 0) { sfx.sparkle(); S.wFace = 'lachend'; render(); await line('w_quiz_richtig'); S.wFace = 'frech'; render(); break; }
      sfx.wrong(); S.wFace = 'lachend'; render(); await line('w_quiz_falsch'); S.wFace = 'frech'; render();
    }
  }
  S.wFace = 'winkend'; render();
  await line('w_quiz_ende');
  give('schluessel'); S.f.schluessel = true; renderInv(); sfx.sparkle();
}

// Easter Egg: Lichterkette reparieren
async function fixLights() {
  take('gluehbirne'); sfx.click(); await wait(300);
  S.f.lichter = true; render(); sfx.lightsOn();
  S.wFace = 'lachend'; render(); await line('w_elektriker'); S.wFace = S.f.schublade && !S.f.schluessel ? 'schluessel' : 'neutral'; render();
}

// ================= Lösungsleiter (Tipps) =================
const CHAINS = [
  { k: 'ficus', done: () => S.f.ficus, started: () => S.f.flasche },
  { k: 'board', done: () => S.f.leiter, started: () => S.f.kabel || S.f.stecker },
  { k: 'plan', done: () => S.f.plan, started: () => S.f.karte },
  { k: 'globus', done: () => S.f.rot, started: () => S.f.postkarte || S.f.zettelWeg },
];
async function hint() {
  hideMenu(); S.hintsUsed++;
  if (has('schluessel')) return wl('t_tuer');
  if (S.f.quiz && !S.f.schluessel) return runQuiz();
  let k;
  if (S.f.schublade) k = 'finale';
  else if (CHAINS.every((c) => c.done())) k = 'pult';
  else k = (CHAINS.find((c) => c.started() && !c.done()) || CHAINS.find((c) => !c.done())).k;
  if (k === 'globus' && S.f.zettelWeg) k = 'lampe';
  if (k === 'board' && S.f.kabel && !S.f.passwort) k = 'pw';
  S.hint[k] = Math.min(3, S.hint[k] + 1);
  const face = S.wFace;
  await wl(`t_${k}_${S.hint[k]}`, 'zeigend');
  S.wFace = face === 'zeigend' ? 'neutral' : face; render();
}

// ================= Szenenwechsel =================
async function goTo(scene) {
  hideMenu(); labelEl.style.display = 'none';
  sfx.steps();
  S.scene = scene; S.leiterSel = null;
  render(); saveGame();
  if (scene === 'board' && !S.f.passwort && !S.f.pwInfo) { S.f.pwInfo = true; S.wFace = 'frech'; await line('w_passwort'); S.wFace = 'neutral'; }
  if (scene === 'dunkel') { if (has('lampe_an')) { if (!S.f.lampeInfo) { S.f.lampeInfo = true; await me('Wir knipsen die Taschenlampe an und leuchten unter den Wagen.'); } } else await line('w_dunkel'); }
  if (scene === 'globus' && !S.f.globusInfo) { S.f.globusInfo = true; await me('Ein Globus zum Drehen. Wischt darüber, um ihn zu drehen.'); }
}
$('#btnBack').addEventListener('click', (e) => { e.stopPropagation(); if (!S.busy && !S.talking && tapOk()) goTo(SCENES[S.scene].back); });
$('#btnLeft').addEventListener('click', (e) => { e.stopPropagation(); if (!S.busy && !S.talking && tapOk()) goTo(SCENES[S.scene].left); });
$('#btnRight').addEventListener('click', (e) => { e.stopPropagation(); if (!S.busy && !S.talking && tapOk()) goTo(SCENES[S.scene].right); });

// ================= HUD =================
$('#btnHint').addEventListener('click', (e) => { e.stopPropagation(); if (S.scene !== 'titel' && !S.talking && !S.busy) run(hint); });
function toggleBtn(sel, key, setter) {
  const btn = $(sel);
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); S[key] = !S[key]; setter(S[key]);
    if (key === 'voice' && !S.voice) stopVoice();
    btn.classList.toggle('off', !S[key]); btn.setAttribute('aria-pressed', S[key]);
  });
}
S.music = true; S.sfx = true;
toggleBtn('#btnSound', 'sfx', setSfx);
toggleBtn('#btnVoice', 'voice', setVoice);
$('#btnFull').addEventListener('click', (e) => { e.stopPropagation(); toggleFull(); });
// 🔁 Letzten Text noch einmal zeigen und abspielen
$('#btnRepeat').addEventListener('click', (e) => {
  e.stopPropagation();
  if (!lastSaid || S.busy || S.talking || S.scene === 'titel') return;
  const [who, text, id] = lastSaid;
  run(() => say(who, text, id));
});

// Zahnrad: Spiel von vorn starten (mit Ja/Nein-Abfrage)
const confirmEl = $('#confirm');
$('#btnGear').addEventListener('click', (e) => { e.stopPropagation(); hideMenu(); confirmEl.classList.add('on'); });
confirmEl.addEventListener('click', (e) => {
  e.stopPropagation();
  const c = e.target.dataset.c;
  if (c === 'ja') { S.done = true; stopVoice(); clearGame(); location.reload(); }
  else if (c === 'nein' || e.target === confirmEl) confirmEl.classList.remove('on');
});
async function toggleFull() {
  const d = document, el = d.documentElement;
  try {
    if (d.fullscreenElement || d.webkitFullscreenElement) await (d.exitFullscreen?.() ?? d.webkitExitFullscreen?.());
    else await (el.requestFullscreen?.() ?? el.webkitRequestFullscreen?.());
  } catch {}
  refit();
}

// ================= Schnee (three.js) =================
let snowLayer = null;
async function snow(on) {
  try {
    const canvas = $('#snow'); canvas.style.display = on ? 'block' : 'none';
    if (!snowLayer && on) { const { createSnow } = await import('./snow.js'); snowLayer = createSnow(canvas, { count: 650 }); }
    if (snowLayer) on ? snowLayer.resume() : snowLayer.pause();
  } catch (err) { console.warn('Schnee nicht verfügbar', err); }
}

// ================= Videos & Overlays =================
function overlay(html = '') {
  const d = document.createElement('div'); d.className = 'full'; d.innerHTML = html;
  layer.appendChild(d); return d;
}
function playVideo(name) {
  return new Promise((res) => {
    if (!VIDEOS.has(name)) return res(null);
    const d = overlay();
    const v = document.createElement('video');
    Object.assign(v, { muted: true, playsInline: true, autoplay: true, preload: 'auto' });
    v.setAttribute('playsinline', ''); v.src = `assets/video/${name}.mp4`;
    let started = false;
    const fail = () => { if (!started) { d.remove(); res(null); } };
    v.addEventListener('playing', () => { if (!started) playClip(name); started = true; });
    v.addEventListener('ended', () => res(d));
    v.addEventListener('error', fail);
    setTimeout(fail, 9000);
    d.appendChild(v); v.play().catch(() => {});
  });
}

// ================= Start =================
async function titleScreen() {
  document.body.classList.add('hide-ui');
  const saved = loadGame();
  const src = await loadFirst(['bg_tuer']);
  const t = overlay(`${src ? `<img src="${src}" alt="">` : '<div class="titlebg"></div>'}
    <div class="title">Der Wichtel-Schlüssel</div>
    <div class="subtitle">Ein Escape-Abenteuer in Raum B201</div>
    <div class="tonhinweis"><span>♪</span>Ton an! Der Wichtel redet gern.<span>♪</span></div>
    <button class="startbtn">${saved ? 'Weiterspielen' : 'Los geht’s'}</button>
    ${saved ? '<button class="newbtn">Neu beginnen</button>' : ''}
    <div class="loading">Tippt auf Dinge, um sie anzusehen, zu nehmen oder zu benutzen.</div>`);
  preload();
  t.querySelector('.startbtn').addEventListener('click', (e) => { e.stopPropagation(); startGame(t, saved); }, { once: true });
  t.querySelector('.newbtn')?.addEventListener('click', (e) => { e.stopPropagation(); clearGame(); startGame(t, null); }, { once: true });
}
function preload() {
  ['bg_fenster', 'bg_tuer', 'bg_regal', 'bg_pult', 'bg_stundenplan', 'bg_tuer_offen',
    'wichtel_neutral', 'wichtel_frech', 'wichtel_lachend', 'wichtel_zeigend', 'wichtel_erschrocken', 'wichtel_schluessel', 'wichtel_winkend',
    'otter_gloeckchen', 'otter_durstig', 'otter_trinkt', 'otter_ohne', 'ficus_trocken', 'ficus_frisch', 'kabel_steckt', 'schublade_offen',
    ...Object.keys(ITEMS).filter((k) => !ITEMS[k].note).map((k) => ITEMS[k].img || k)].forEach((n) => loadImg(n));
}
async function startGame(t, saved) {
  initAudio(); // keine Musik
  loadClip('intro'); loadClip('finale');
  VOICED.forEach((id) => { if (!id.startsWith('t_')) loadVoice(id); }); // Tipps erst bei Bedarf laden
  if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); }
  if (!DEBUG) { const el = document.documentElement; try { await (el.requestFullscreen?.({ navigationUI: 'hide' }) ?? el.webkitRequestFullscreen?.()); } catch {} }
  refit();
  t.querySelector('.startbtn').remove(); t.querySelector('.newbtn')?.remove(); t.querySelector('.loading')?.remove();
  if (saved) return continueGame(t, saved);
  t.querySelectorAll('.title, .subtitle, .tonhinweis').forEach((el) => { el.style.transition = 'opacity 1s'; el.style.opacity = 0; });
  S.busy = true;
  const vid = await playVideo('intro');
  if (!vid) { t.querySelector('img')?.classList.add('kb-in'); await wait(DEBUG ? 600 : 3500); }
  S.scene = 'fenster'; render();
  t.style.transition = 'opacity 1.2s'; t.style.opacity = 0; if (vid) { vid.style.transition = 'opacity 1.2s'; vid.style.opacity = 0; }
  snow(false);
  await wait(1200); t.remove(); vid?.remove();
  document.body.classList.remove('hide-ui');
  await wl('w_intro', 'frech');
  await wl('w_hilfe', 'zeigend');
  S.wFace = 'neutral'; render();
  S.busy = false; S.started = true; clockRun(true); saveGame();
  idleHint();
}
async function continueGame(t, d) {
  S.busy = true;
  Object.assign(S, { scene: d.scene, inv: d.inv, f: d.f || {}, hint: { ...S.hint, ...d.hint }, hintsUsed: d.hintsUsed || 0, leiter: d.leiter || S.leiter });
  S.wFace = S.f.quiz && !S.f.schluessel ? 'frech' : S.f.schublade && !S.f.schluessel ? 'schluessel' : 'neutral';
  S.oFace = S.f.otter ? 'ohne' : 'gloeckchen';
  playMs = d.playMs || 0;
  render();
  t.querySelectorAll('.title, .subtitle, .tonhinweis').forEach((el) => { el.style.transition = 'opacity .6s'; el.style.opacity = 0; });
  t.style.transition = 'opacity 1s'; t.style.opacity = 0;
  snow(false);
  await wait(1000); t.remove();
  document.body.classList.remove('hide-ui');
  S.started = true; clockRun(true);
  await line('w_zurueck');
  S.busy = false;
  idleHint();
}
// Nach 90 Sekunden ohne Fortschritt meldet sich der Wichtel (einmal je Flaute)
function idleHint() {
  let last = Date.now(), lastState = '', said = false;
  setInterval(() => {
    const state = JSON.stringify([S.inv, S.f]);
    if (state !== lastState) { lastState = state; last = Date.now(); said = false; }
    if (!said && !S.busy && !S.talking && !S.done && Date.now() - last > 90000) { said = true; run(() => line('w_leerlauf')); }
  }, 5000);
}

// ================= Finale =================
async function finale() {
  if (S.scene !== 'tuer') return 'Erst mal zur Tür.';
  clockRun(false); S.done = true; clearGame();
  take('schluessel'); renderInv();
  sfx.unlock(); await wait(700); sfx.door();
  S.f.tuerOffen = true; S.wFace = 'winkend'; render();
  await wait(1500);
  document.body.classList.add('hide-ui');
  const vid = await playVideo('finale');
  let out = vid;
  if (!out) {
    const src = await loadFirst(['bg_tuer_offen', 'bg_tuer']);
    out = overlay(src ? `<img src="${src}" alt="" class="kb-out">` : '<div class="titlebg"></div>');
    out.classList.add('fade');
  }
  snow(true);
  await wait(1500);
  const card = document.createElement('div'); card.className = 'endcard';
  card.innerHTML = '<h1></h1><p></p><p class="extra"></p>';
  const sec = Math.round(playTime() / 1000);
  const extra = [`Eure Zeit: ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')} Minuten`];
  if (S.hintsUsed === 0) extra.push('🏅 Ganz ohne Lösungsleiter!');
  else if (S.hintsUsed <= 4) extra.push('🪜 Nur ' + S.hintsUsed + '× Lösungsleiter');
  if (S.f.lichter) extra.push('💡 Elektriker-Abzeichen');
  card.querySelector('.extra').textContent = extra.join('   ·   ');
  card.querySelector('h1').textContent = CONFIG.gruss;
  card.querySelector('p').textContent = CONFIG.unterzeile;
  out.appendChild(card); void card.offsetWidth; card.classList.add('on');
  await wait(1200);
  await line('w_finale');
  const again = document.createElement('button'); again.className = 'startbtn'; again.textContent = 'Nochmal spielen';
  again.addEventListener('click', () => location.reload());
  out.appendChild(again);
}

if (DEBUG) window.__dbg = { goTo, render, me, S };
titleScreen();
