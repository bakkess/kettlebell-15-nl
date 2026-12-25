/* ============================================================
   Kettlebell 15 — app-logica (Nederlandse versie)
   Programma van George Thomas: „The Only 15 Minute Kettlebell
   Plan You Need For 2026" (https://www.youtube.com/watch?v=_OGfNfb8Gcg)
   Gebaseerd op github.com/tho19b-oss/kettlebell-15, vertaald naar het Nederlands.

   - Rotatie van 2 weken: wk 1 = A B A, wk 2 = B A B (standaard ma/wo/vr,
     maar de dagen mogen schuiven: zie "Flexibel weekschema")
   - Workout A: kracht — circuit ×3 (front squat, clean & press, row), 90 s rust
   - Workout B: conditie — swings + thrusters als EMOM of intervallen
   ============================================================ */

"use strict";

/* ---------------- Daten: Übungen & Workouts ---------------- */

const EXERCISES = {
  fs: {
    name: "Front Squat",
    de: "Kniebuiging met de kettlebells voor de borst",
    muscles: "Benen, billen, core",
    video: "videos/front-squat.mp4",
    oneBell: {
      name: "Goblet Squat",
      sub: "Houd de kettlebell met beide handen voor je borst",
      perSide: false,
      video: "videos/goblet-squat.mp4",
      tips: [
        "Pak de kettlebell aan de zijkanten van het handvat en houd hem dicht tegen je borst",
        "Borst omhoog, core aangespannen. Onderin de squat komen je ellebogen tussen je knieën",
        "Zak diep, tot je bovenbenen horizontaal zijn, hielen blijven op de grond",
        "Duw je vanuit je hielen krachtig weer omhoog",
      ],
    },
    tips: [
      "Kettlebells in de rackpositie tegen borst en onderarm, ellebogen dicht bij je lichaam",
      "Borst omhoog, core aangespannen, diep zakken, hielen blijven op de grond",
      "Duw je vanuit je hielen krachtig weer omhoog",
    ],
  },
  cp: {
    name: "Clean & Press",
    de: "Naar de schouder brengen en boven je hoofd drukken",
    muscles: "Schouders, triceps, rug, benen",
    video: "videos/clean-press.mp4",
    oneBell: {
      name: "Clean & press eenarmig",
      sub: "Wissel van kant per ronde of per herhaling",
      perSide: true,
      video: "videos/clean-press-1kb.mp4",
      tips: [
        "Clean: breng de kettlebell met een heupzwaai naar de rackpositie. Hij moet zacht op je onderarm landen",
        "Press: zet je lichaam onder spanning en druk gecontroleerd boven je hoofd. Je bovenlichaam kantelt niet opzij",
        "Strek je vrije hand opzij voor balans, houd de pols van je werkhand recht",
        "Wissel van kant: beide armen even vaak, de herhalingen gelden per kant",
      ],
    },
    tips: [
      "Clean: breng de kettlebell met een heupzwaai naar de rackpositie. Hij moet zacht op je onderarm landen",
      "Houd je pols recht, niet laten knikken",
      "Press: zet je lichaam onder spanning, druk gecontroleerd boven je hoofd en laat langzaam zakken",
    ],
  },
  row: {
    name: "Row",
    de: "Voorovergebogen roeien",
    muscles: "Bovenrug, brede rugspier, biceps",
    video: "videos/row.mp4",
    oneBell: {
      name: "Eenarmig roeien",
      sub: "Steun met je vrije hand, wissel elke ronde van kant",
      perSide: true,
      video: "videos/row-1kb.mp4",
      tips: [
        "Spreidstand: voet van je vrije kant naar voren, heupen naar achteren, rug recht",
        "Steun met je vrije hand op je voorste bovenbeen",
        "Trek de kettlebell richting je heup, elleboog dicht bij je lichaam. Je bovenlichaam draait niet mee",
        "Trek je schouderblad bewust naar achteren, laat langzaam zakken en wissel dan van kant",
      ],
    },
    tips: [
      "Duw je heupen naar achteren, rug recht: stabiel voorover buigen (hip hinge)",
      "Trek de kettlebell richting je navel, ellebogen dicht bij je lichaam",
      "Trek je schouderbladen bewust naar elkaar toe en laat dan langzaam zakken",
    ],
  },
  swing: {
    name: "Swing",
    de: "Kettlebell swing",
    muscles: "Billen, hamstrings, onderrug: de hele achterkant van je lichaam",
    video: "videos/swing.mp4",
    oneBell: {
      name: "Swing",
      sub: "Met twee handen zwaaien, de standaard om mee te beginnen",
      perSide: false,
      video: null,
    },
    tips: [
      "De kracht komt uit het strekken van je heupen, het is geen squat, je armen blijven ontspannen",
      "Rug altijd recht, core aangespannen, de kettlebell zwaait tot ongeveer borsthoogte",
      "Beginners: start licht (6–8 kg) en bouw langzaam op, niet haasten!",
      "Versterkt onderrug en billen en kan rugpijn helpen voorkomen",
    ],
  },
  thruster: {
    name: "Thruster",
    de: "Front squat + boven je hoofd drukken in één beweging",
    muscles: "Hele lichaam: benen, schouders, core + hart en longen",
    video: "videos/thruster.mp4",
    oneBell: {
      name: "Goblet Thruster",
      sub: "Met twee handen in de gobletpositie voor je borst",
      perSide: false,
      video: "videos/goblet-thruster.mp4",
      tips: [
        "Beide handen aan de zijkanten van het handvat, kettlebell dicht tegen je borst, zoals bij de goblet squat",
        "Neem de vaart vanuit de diepe squat direct mee in het drukken boven je hoofd: één vloeiende beweging",
        "Bovenaan armen helemaal strekken, core aangespannen, geen holle rug",
        "Erg zwaar: begin echt licht en bouw langzaam op",
      ],
    },
    tips: [
      "Neem de vaart vanuit de diepe squat direct mee in het drukken boven je hoofd",
      "Eén vloeiende beweging, niet halverwege stilstaan",
      "Volgens de video „misschien wel de beste oefening ter wereld”: kracht, power, balans, mobiliteit en cardio in één",
      "Erg zwaar: begin echt licht en bouw langzaam op",
    ],
  },
};

const WORKOUT_A = {
  key: "A",
  focus: "Kracht",
  rounds: 3,
  restSec: 90,
  exercises: [
    { id: "fs", reps: "8–12" },
    { id: "cp", reps: "6–12" },
    { id: "row", reps: "10–15" },
  ],
};

const WORKOUT_B = {
  key: "B",
  focus: "Conditie & power",
  emom: { minutes: 14, swingReps: "15–20", thrusterReps: "5–6" },
  interval: { rounds: 7, swingWork: 30, swingRest: 30, thrusterWork: 20, thrusterRest: 40, easierWork: 15, easierRest: 45 },
};

/* Wettkampf-Farbcode der Kettlebells. Zwischengewichte bekommen eine
   hellere Stufe der nächsten Farbe, unter 8 kg und ab 36 kg Eisengrau/Weiß. */
const KG_COLORS = {
  8: "#F06EAA", 10: "#8EC2F2", 12: "#2F7DE1", 14: "#F7E36A", 16: "#F5D000",
  18: "#B794E8", 20: "#8E5BD0", 22: "#6BC78A", 24: "#2DAA5C", 26: "#F5AE5E",
  28: "#F28C28", 30: "#EE7A6A", 32: "#E2412E",
};
const KG_LEGEND = [8, 10, 12, 16, 20, 24, 28, 32];

const TRAINING_DAYS = [1, 3, 5]; // Mo, Mi, Fr
const KCAL_PER_MIN = 9;
const DEFAULT_WEIGHT = 8;
const VIDEO_URL = "https://www.youtube.com/watch?v=_OGfNfb8Gcg";

/* ---------------- Icons ---------------- */

const ICONS = {
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3 2.5.5 5 2.5 5 6a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 1.5.5 4 1.5 4z"/><path d="M12 2c1 3 4 5.5 4 9.5"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7V5a3 3 0 0 1 6 0v2"/><path d="M7.2 7h9.6c.7 1 2.2 3.4 2.2 7a7 7 0 0 1-14 0c0-3.6 1.5-6 2.2-7z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17.5 19 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.56-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.09a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.09a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1.03z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1.4"/><rect x="14" y="4" width="4" height="16" rx="1.4"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>',
  rest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M9 5H5v14h14v-4"/></svg>',
};

/* ---------------- State & Storage ---------------- */

const STORE_KEY = "kb15";

let state = {
  settings: { bells: 2, sound: true, cycleStart: null, theme: "system" },
  history: [],
};

let updateReady = false; // nieuwe versie klaar, herladen zodra er geen workout open is

const ui = {
  tab: "home",
  chartEx: "cp",
  flowA: null,
  flowB: null,
  pendingEntry: null,
  modalActions: [],
  elapsedInterval: null,
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.settings = Object.assign(state.settings, parsed.settings || {});
      state.history = Array.isArray(parsed.history) ? parsed.history : [];
    }
  } catch (_) { /* korrupte Daten → frisch starten */ }

  if (!state.settings.cycleStart) {
    state.settings.cycleStart = fmtISO(mondayOf(new Date()));
    saveState();
  }
  KBAudio.setEnabled(state.settings.sound);
}

/* Thema toepassen: "system" volgt de instelling van de telefoon */
function applyTheme() {
  const t = state.settings.theme || "system";
  const light = t === "light" || (t === "system" && matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.dataset.theme = light ? "light" : "dark";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = light ? "#F3F3F0" : "#2A2B2D";
}

function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) {}
}

/* ---------------- Backup: Export & Import ---------------- */

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "kettlebell15-backup-" + fmtISO(new Date()) + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function importDataPicker() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "application/json,.json";
  input.onchange = () => {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      let parsed = null;
      try { parsed = JSON.parse(reader.result); } catch (_) {}
      if (!parsed || !Array.isArray(parsed.history)) {
        showModal({
          title: "Importeren mislukt",
          text: "Dit bestand is geen geldige Kettlebell 15-back-up.",
          actions: [{ label: "OK", cls: "btn--primary", fn: hideModal }],
        });
        return;
      }
      showModal({
        title: "Back-up importeren?",
        text: `${parsed.history.length} workouts uit de back-up vervangen je huidige gegevens (${state.history.length} workouts).`,
        actions: [
          { label: "Annuleren", cls: "btn--ghost", fn: hideModal },
          { label: "Importeren", cls: "btn--primary", fn: () => { applyImport(parsed); hideModal(); } },
        ],
      });
    };
    reader.readAsText(file);
  };
  input.click();
}

function applyImport(parsed) {
  state = { settings: { bells: 2, sound: true, cycleStart: null }, history: [] };
  state.settings = Object.assign(state.settings, parsed.settings || {});
  state.history = Array.isArray(parsed.history) ? parsed.history : [];
  if (!state.settings.cycleStart) state.settings.cycleStart = fmtISO(mondayOf(new Date()));
  KBAudio.setEnabled(state.settings.sound);
  saveState();
  renderHome();
  renderProgress();
  renderSettingsOverlay();
}

/* ---------------- Datum & Plan-Logik ---------------- */

function fmtISO(d) {
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}

function parseISO(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function addDays(d, n) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() + n);
  return x;
}

function mondayOf(d) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}

/* 0 = Rotations-Woche 1 (A-B-A), 1 = Rotations-Woche 2 (B-A-B) */
function weekIndexFor(date) {
  const start = parseISO(state.settings.cycleStart);
  const diffDays = Math.round((mondayOf(date) - start) / 864e5);
  const w = Math.floor(diffDays / 7) % 2;
  return ((w % 2) + 2) % 2;
}

/* ---------------- Flexibel weekschema ----------------
   Elke week heeft 3 trainingen in een vaste volgorde (A·B·A of B·A·B).
   Standaard vallen ze op ma / wo / vr, maar de volgorde telt, niet de dag:
   train je op een andere dag, dan telt dat als de volgende training van de
   week en schuiven de resterende trainingen naar de volgende geplande dagen.
   Voorbeeld: ma getraind, di getraind → woensdag wordt rustdag, vrijdag blijft.
   Een gemiste training schuift door naar de volgende geplande dag. */

const SESSIONS_PER_WEEK = 3;
const DOW_SHORT = ["zo", "ma", "di", "wo", "do", "vr", "za"];
const DOW_ORDER = [1, 2, 3, 4, 5, 6, 0]; // ma … zo

/* Vaste trainingsdagen (instelbaar), standaard ma / wo / vr */
function standardDows() {
  const d = state.settings.trainingDays;
  return Array.isArray(d) && d.length === SESSIONS_PER_WEEK ? d : TRAINING_DAYS;
}

/* Geplande weekdagen voor één week: een aanpassing voor die week, anders de vaste dagen */
function plannedDowsFor(monIso) {
  const o = (state.settings.weekDays || {})[monIso];
  return Array.isArray(o) && o.length === SESSIONS_PER_WEEK ? o : standardDows();
}

/* Verplaats in de week van `iso` de training van dag `fromIso` naar dag `toIso` */
function moveTraining(fromIso, toIso) {
  const monIso = fmtISO(mondayOf(parseISO(toIso)));
  const dows = plannedDowsFor(monIso).filter((d) => d !== parseISO(fromIso).getDay());
  dows.push(parseISO(toIso).getDay());
  setWeekDows(monIso, dows);
}

function setWeekDows(monIso, dows) {
  const wd = Object.assign({}, state.settings.weekDays || {});
  const std = standardDows().slice().sort().join();
  if (dows.slice().sort().join() === std) delete wd[monIso];
  else wd[monIso] = dows;
  // oude weken opruimen
  const cutoff = fmtISO(addDays(mondayOf(new Date()), -7));
  Object.keys(wd).forEach((k) => { if (k < cutoff) delete wd[k]; });
  state.settings.weekDays = wd;
  saveState();
}

/* Slots van de week rond `date`: [{ workout, date (ISO of null), status }]
   status: "done" | "planned" (vandaag of later) | "open" (nog te doen, geen vaste dag meer)
           | "missed" (geplande dag voorbij zonder training; in een voorbije week zonder datum) */
function weekPlan(date) {
  const mon = mondayOf(date);
  const monIso = fmtISO(mon);
  const todayIso = fmtISO(new Date());
  const sunIso = fmtISO(addDays(mon, 6));
  const seq = weekIndexFor(mon) === 0 ? ["A", "B", "A"] : ["B", "A", "B"];
  const plannedDays = plannedDowsFor(monIso).map((dow) => fmtISO(addDays(mon, (dow + 6) % 7))).sort();

  // Dagen waarop getraind is (meerdere workouts op één dag tellen als één training)
  const doneDays = [...new Set(state.history
    .map((h) => h.date)
    .filter((d) => d >= monIso && d <= sunIso && d <= todayIso))].sort();

  const slots = [];
  const k = Math.min(SESSIONS_PER_WEEK, doneDays.length);
  for (let i = 0; i < k; i++) slots.push({ workout: seq[i], date: doneDays[i], status: "done" });

  const lastDone = k ? doneDays[k - 1] : "";
  if (sunIso < todayIso) {
    // Week voorbij: wat niet gedaan is, is gemist
    for (let i = k; i < SESSIONS_PER_WEEK; i++) slots.push({ workout: seq[i], date: null, status: "missed" });
    return slots;
  }
  // Open trainingen gaan in volgorde naar de geplande dagen ná de laatste training.
  // Zijn er meer dagen dan open trainingen, dan vervallen de vroegste (zo vervangt di de wo).
  // Een geplande dag die voorbij is zonder training blijft zichtbaar als "missed",
  // zodat je hem kunt inhalen of verplaatsen. Past het niet meer, dan blijft hij "open".
  const pending = SESSIONS_PER_WEEK - k;
  const upcoming = plannedDays.filter((d) => d > lastDone).slice(-pending);
  for (let i = k; i < SESSIONS_PER_WEEK; i++) {
    const d = upcoming.shift();
    slots.push({ workout: seq[i], date: d || null, status: !d ? "open" : d < todayIso ? "missed" : "planned" });
  }
  return slots;
}

/* 'A' | 'B' | null für ein Datum (gedaan of gepland) */
function workoutFor(date) {
  const iso = fmtISO(date);
  const slot = weekPlan(date).find((s) => s.date === iso);
  return slot ? slot.workout : null;
}

/* Eerstvolgende open training van deze week (ook als die op een latere dag gepland staat) */
function nextOpenSlot(date) {
  return weekPlan(date).find((s) => s.status !== "done") || null;
}

function entriesOn(iso) {
  return state.history.filter((h) => h.date === iso);
}

function nextTrainingInfo(from) {
  for (let i = 1; i <= 7; i++) {
    const d = addDays(from, i);
    const w = workoutFor(d);
    if (w) {
      const name = d.toLocaleDateString("nl-NL", { weekday: "long" });
      return { day: name, workout: w };
    }
  }
  return null;
}

/* Reeks: aantal trainingen op rij zonder een gemiste training */
function calcStreak() {
  let streak = 0;
  const today = new Date();
  for (let wk = 0; wk < 104; wk++) {
    const slots = weekPlan(addDays(today, -7 * wk)).slice().reverse();
    for (const s of slots) {
      if (s.status === "done") streak++;
      else if (s.status === "missed" && wk > 0) return streak; // deze week kun je nog inhalen
    }
  }
  return streak;
}

function minutesThisWeek() {
  const mon = mondayOf(new Date());
  const sun = addDays(mon, 6);
  return state.history
    .filter((h) => {
      const d = parseISO(h.date);
      return d >= mon && d <= sun;
    })
    .reduce((s, h) => s + (h.minutes || 0), 0);
}

function lastWeights(workoutKey) {
  for (let i = state.history.length - 1; i >= 0; i--) {
    const h = state.history[i];
    if (h.workout === workoutKey && h.weights) return Object.assign({}, h.weights);
  }
  return null;
}

/* ---------------- DOM-Helfer ---------------- */

const $ = (sel, root) => (root || document).querySelector(sel);

function el(id) { return document.getElementById(id); }

/* Übung passend zur Equipment-Einstellung: bei 1 Kettlebell wird die
   oneBell-Variante übergelegt (eigener Name, Hinweis, "je Seite",
   optional eigenes Video und eigene Tipps — sonst Fallback auf die Basis). */
function exFor(exId) {
  const base = EXERCISES[exId];
  if (state.settings.bells === 1 && base.oneBell) {
    return Object.assign({}, base, {
      name: base.oneBell.name,
      sub: base.oneBell.sub,
      perSide: !!base.oneBell.perSide,
      video: base.oneBell.video || base.video,
      tips: base.oneBell.tips || base.tips,
    });
  }
  return Object.assign({}, base, { sub: "Met 2 kettlebells uitvoeren", perSide: false });
}

/* Technik-Video als stummer Loop (verhält sich wie ein GIF, ist aber viel kleiner).
   Im Workout: Autoplay ohne Controls. Im Guide: mit Controls, Start per Tipp. */
function exVideo(exId, opts) {
  const src = exFor(exId).video;
  if (!src) return "";
  return (opts && opts.controls)
    ? `<video class="ex-video" src="${src}" controls muted loop playsinline preload="metadata"></video>`
    : `<video class="ex-video" src="${src}" autoplay muted loop playsinline preload="auto"></video>`;
}

function kcalOf(min) { return Math.round(min * KCAL_PER_MIN); }

function kgColor(kg) {
  if (kg < 8) return "#A7A8A4";
  if (kg > 32) return kg >= 40 ? "#F4F4F2" : "#C9CAC6";
  return KG_COLORS[Math.round(kg / 2) * 2] || "#A7A8A4";
}

/* Schrift auf dem Punkt: dunkel oder hell, je nachdem was mehr Kontrast gibt */
function kgInk(hex) {
  const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const n = parseInt(hex.slice(1), 16);
  const L = 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return (L + 0.05) / 0.058 >= 0.955 / (L + 0.05) ? "#161616" : "#F4F4F2";
}

function kgVars(kg) {
  const c = kgColor(kg);
  return `--kg:${c};--kg-ink:${kgInk(c)}`;
}

/* Gewichtspunkt im Wettkampf-Farbcode; size: "sm" | "md" | "lg" | "" */
function kgDot(kg, size) {
  return `<span class="kg${size ? " kg--" + size : ""}" style="${kgVars(kg)}" role="img" aria-label="${kg} kg">${kg}</span>`;
}

function maxWeight(entry) {
  const ws = entry && entry.weights ? Object.values(entry.weights).filter((w) => w != null) : [];
  return ws.length ? Math.max(...ws) : null;
}

/* Nutzer mit „Bewegung reduzieren" bekommen Standbilder statt Auto-Loops */
function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ---------------- Screen: Heute ---------------- */

function renderHome() {
  const today = new Date();
  const iso = fmtISO(today);
  const todays = workoutFor(today);
  const doneToday = entriesOn(iso);
  const streak = calcStreak();
  const wIdx = weekIndexFor(today);

  const dateLabel = today.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" });

  const nextLine = (next) => next ? ` Volgende training: <strong>${next.day}, workout ${next.workout}</strong>.` : "";
  const title = (t) => `<h1 class="today-title${t.length > 8 ? " today-title--long" : ""}">${t}</h1>`;

  let hero;
  const missed = doneToday.length === 0 ? weekPlan(today).find((s) => s.status === "missed") : null;
  if (missed) {
    // Een geplande training is niet gedaan: vandaag inhalen, de rest schuift mee
    const mDay = parseISO(missed.date).toLocaleDateString("nl-NL", { weekday: "long" });
    hero = `
      <section class="today" aria-label="Gemiste training inhalen">
        ${title("Inhalen")}
        <p class="today-meta">Op ${mDay} stond <strong>workout ${missed.workout}</strong> gepland, maar die is niet gedaan. Doe hem vandaag, dan schuift de rest van de week mee.</p>
        <button class="btn btn--primary" data-action="start-workout" data-w="${missed.workout}">${ICONS.play} Workout ${missed.workout} vandaag doen</button>
        <button class="btn-link" data-action="choose-workout">Liever een andere workout kiezen</button>
      </section>`;
  } else if (todays && doneToday.length === 0) {
    const isA = todays === "A";
    const w = lastWeights(todays) || {};
    const rows = isA
      ? WORKOUT_A.exercises.map((e) => ({ id: e.id, reps: e.reps, unit: exFor(e.id).perSide ? "per kant" : "herh." }))
      : [
          { id: "swing", reps: WORKOUT_B.emom.swingReps, unit: "herh. EMOM" },
          { id: "thruster", reps: WORKOUT_B.emom.thrusterReps, unit: "herh. EMOM" },
        ];
    hero = `
      <section class="today" aria-label="Workout van vandaag">
        ${title(isA ? "Kracht" : "Conditie & power")}
        <p class="today-meta"><strong>Workout ${todays}</strong> · ${isA ? "3 rondes circuit, 90 s rust" : "EMOM of intervallen"} · ca. 15 min</p>
        ${bellList(rows, w)}
        <button class="btn btn--primary" data-action="start-workout" data-w="${todays}">${ICONS.play} Workout starten</button>
        <button class="btn-link" data-action="choose-workout">Liever ruilen? Kies een workout</button>
      </section>`;
  } else if (todays && doneToday.length > 0) {
    // Falls getauscht wurde, das tatsächlich absolvierte Workout nennen
    const last = doneToday[doneToday.length - 1];
    const doneW = doneToday.some((h) => h.workout === todays) ? todays : last.workout;
    hero = `
      <section class="today" aria-label="Vandaag gedaan">
        ${title("Gedaan")}
        <p class="today-meta">Workout ${doneW} zit erop: ${last.minutes} min.${nextLine(nextTrainingInfo(today))}</p>
        ${loggedList(last)}
        <button class="btn btn--ghost" data-action="choose-workout">Extra workout starten</button>
      </section>`;
  } else if (doneToday.length === 0 && nextOpenSlot(today)) {
    // Geen geplande dag, maar er staat deze week nog een training open: vandaag doen mag
    const open = nextOpenSlot(today);
    const dayName = open.date ? parseISO(open.date).toLocaleDateString("nl-NL", { weekday: "long" }) : null;
    hero = `
      <section class="today" aria-label="Flexibele trainingsdag">
        ${title(dayName ? "Vrije dag" : "Inhalen")}
        <p class="today-meta">${dayName
          ? `Komt vandaag beter uit? Doe <strong>workout ${open.workout}</strong> nu in plaats van ${dayName}. ${dayName[0].toUpperCase() + dayName.slice(1)} wordt dan een rustdag.`
          : `Je hebt deze week nog <strong>workout ${open.workout}</strong> openstaan. Vandaag is een goed moment om hem in te halen.`}${dayName ? nextLine(nextTrainingInfo(today)).replace("Volgende training", "Anders is de volgende training") : ""}</p>
        <button class="btn btn--primary" data-action="start-workout" data-w="${open.workout}">${ICONS.play} Workout ${open.workout} vandaag doen</button>
        <button class="btn-link" data-action="choose-workout">Liever een andere workout kiezen</button>
      </section>`;
  } else {
    const extraDone = doneToday.length > 0;
    hero = `
      <section class="today" aria-label="Rustdag">
        ${title(extraDone ? "Toch getraind" : "Herstel")}
        <p class="today-meta">${extraDone
          ? "Je hebt vandaag vrijwillig getraind. Gun je spieren nu hun rust."
          : "Rustdag. Spieren groeien in de rust, de video raadt 24 tot 48 uur tussen de workouts aan."}${nextLine(nextTrainingInfo(today))}</p>
        ${extraDone ? loggedList(doneToday[doneToday.length - 1]) : ""}
        <button class="btn btn--ghost" data-action="choose-workout">Toch trainen</button>
      </section>`;
  }

  /* Wochenstreifen: Balken in der Farbe des schwersten Gewichts des Tages */
  const mon = mondayOf(today);
  const dows = ["ma", "di", "wo", "do", "vr", "za", "zo"];
  let strip = "";
  for (let i = 0; i < 7; i++) {
    const d = addDays(mon, i);
    const dIso = fmtISO(d);
    const w = workoutFor(d);
    const entries = entriesOn(dIso);
    const isToday = dIso === iso;
    let cls, slot, style = "", label;
    if (entries.length) {
      const top = Math.max(...entries.map((h) => maxWeight(h) || 0));
      cls = "wd--done";
      slot = ICONS.check;
      style = top ? ` style="--bar:${kgColor(top)}"` : ` style="--bar:var(--paint)"`;
      label = `gedaan${top ? ", tot " + top + " kg" : ""}`;
    } else if (w && dIso < iso) {
      cls = "wd--missed";
      slot = w;
      label = `Workout ${w} gepland, niet gedaan`;
    } else if (w) {
      // Vorschau: schwerstes Gewicht aus dem letzten Workout dieses Typs
      const planned = maxWeight({ weights: lastWeights(w) }) || DEFAULT_WEIGHT;
      cls = "wd--plan";
      slot = w;
      style = ` style="--bar:${kgColor(planned)}"`;
      label = `Workout ${w}, gepland tot ${planned} kg`;
    } else {
      cls = "wd--rest";
      slot = "–";
      label = "Rustdag";
    }
    strip += `
      <button class="wd ${cls}${isToday ? " wd--today" : ""}"${style} data-action="plan-day" data-date="${dIso}" aria-label="${dows[i]} ${d.getDate()}.: ${label}${isToday ? ", vandaag" : ""}">
        <span class="dow">${dows[i]}</span>
        <span class="dnum">${d.getDate()}</span>
        <span class="slot" aria-hidden="true">${slot}</span>
      </button>`;
  }

  el("screen-home").innerHTML = `
    <div class="brandbar">
      <span class="brand">Kettlebell 15</span>
      <button class="icon-btn" data-action="open-settings" aria-label="Instellingen">${ICONS.gear}</button>
    </div>
    <header>
      <p class="dateline">${dateLabel} · Rotatieweek ${wIdx + 1} (${wIdx === 0 ? "A–B–A" : "B–A–B"})</p>
    </header>

    ${hero}

    <h2 class="section-title">Deze week <small>tik op een dag om te plannen</small></h2>
    <div class="weekstrip">${strip}</div>

    <h2 class="section-title">Cijfers</h2>
    <div class="statline">
      <div><div class="v">${streak}</div><div class="k">Reeks</div></div>
      <div><div class="v">${state.history.length}</div><div class="k">Workouts</div></div>
      <div><div class="v">${minutesThisWeek()}</div><div class="k">Min./week</div></div>
    </div>
  `;
}

/* Übungszeilen mit Gewichtspunkt: rows = [{ id, reps, unit }] */
function bellList(rows, weights) {
  return `<ul class="bells">${rows
    .map((r) => `
      <li>
        ${kgDot(weights[r.id] != null ? weights[r.id] : DEFAULT_WEIGHT)}
        <span class="b-name">${exFor(r.id).name}</span>
        <span class="b-reps">${r.reps}<small>${r.unit}</small></span>
      </li>`)
    .join("")}</ul>`;
}

/* Gespeicherte Gewichte eines Eintrags als Übungszeilen */
function loggedList(entry) {
  if (!entry || !entry.weights) return "";
  const rows = Object.keys(entry.weights)
    .filter((id) => EXERCISES[id])
    .map((id) => ({ id, reps: "", unit: "" }));
  return rows.length ? bellList(rows, entry.weights) : "";
}

/* ---------------- Screen: Fortschritt ---------------- */

function renderProgress() {
  const totalMin = state.history.reduce((s, h) => s + (h.minutes || 0), 0);

  /* Chart-Daten */
  const exIds = ["fs", "cp", "row", "swing", "thruster"];
  const chips = exIds
    .map((id) => `<button class="chip-btn${ui.chartEx === id ? " is-active" : ""}" data-action="chart-ex" data-ex="${id}" aria-pressed="${ui.chartEx === id}">${exFor(id).name}</button>`)
    .join("");

  const points = state.history
    .filter((h) => h.weights && h.weights[ui.chartEx] != null)
    .map((h) => ({ date: h.date, w: h.weights[ui.chartEx] }))
    .slice(-10);

  const lastW = points.length ? points[points.length - 1].w : null;

  let historyHtml;
  if (!state.history.length) {
    historyHtml = `<div class="empty">Nog geen workouts.<br>Begin vandaag, je geschiedenis verschijnt hier.</div>`;
  } else {
    historyHtml = state.history
      .map((h, idx) => ({ h, idx }))
      .reverse()
      .slice(0, 30)
      .map(({ h, idx }) => {
        const d = parseISO(h.date).toLocaleDateString("nl-NL", { weekday: "short", day: "2-digit", month: "2-digit" });
        const modeLabel = h.mode === "emom" ? "EMOM" : h.mode === "interval" ? "Intervallen" : "Circuit, 3 rondes";
        const focus = h.workout === "A" ? "Kracht" : "Conditie";
        const kgs = h.weights
          ? Object.keys(h.weights).filter((id) => h.weights[id] != null).map((id) => kgDot(h.weights[id], "sm")).join("")
          : "";
        return `
          <button class="history-item" data-action="history-entry" data-idx="${idx}" aria-label="Workout ${h.workout}, ${d}, ${h.minutes} minuten. Tik om te verwijderen">
            <span class="h-icon">${h.workout}</span>
            <span class="grow">
              <span class="h-title">${focus}</span>
              <span class="h-sub">${d} · ${modeLabel}</span>
              ${kgs ? `<span class="h-kgs">${kgs}</span>` : ""}
            </span>
            <span class="h-min">${h.minutes} min<small>≈ ${kcalOf(h.minutes)} kcal</small></span>
          </button>`;
      })
      .join("");
    historyHtml = `<div class="history">${historyHtml}</div>`;
  }

  el("screen-progress").innerHTML = `
    <header>
      <h1 class="h-screen">Voortgang</h1>
    </header>

    <div class="chart-card mt-18">
      <div class="chart-head">
        ${lastW != null ? kgDot(lastW, "lg") : ""}
        <div>
          <div class="chart-val">${lastW != null ? lastW + "<small>kg nu</small>" : "<small>Nog geen gegevens</small>"}</div>
          <div class="chart-name">${exFor(ui.chartEx).name}</div>
        </div>
      </div>
      <div class="chip-row" role="group" aria-label="Oefening voor de grafiek">${chips}</div>
      ${renderChart(points)}
    </div>

    <p class="totals">Totaal: <strong>${state.history.length}</strong> workouts · <strong>${totalMin}</strong> minuten · ≈ <strong>${kcalOf(totalMin)}</strong> kcal</p>

    <h2 class="section-title">Geschiedenis <small>Tik om te verwijderen</small></h2>
    ${historyHtml}
  `;
}

function renderChart(points) {
  if (points.length === 0) {
    return `<div class="empty small">Rond een workout met deze oefening af,<br>dan zie je hier hoe je gewicht verloopt.</div>`;
  }

  const W = 340, H = 176, padL = 30, padR = 14, padT = 36, padB = 24;
  const ws = points.map((p) => p.w);
  let min = Math.min(...ws), max = Math.max(...ws);
  if (min === max) { min -= 2; max += 2; }
  const span = max - min;
  min -= span * 0.15;
  max += span * 0.15;

  const x = (i) => points.length === 1
    ? (padL + (W - padL - padR) / 2)
    : padL + (i * (W - padL - padR)) / (points.length - 1);
  const y = (w) => padT + (1 - (w - min) / (max - min)) * (H - padT - padB);

  /* Stufenlinie: jedes Stück in der Farbe seines Gewichts, der Sprung
     nach oben trägt schon die neue Farbe */
  let steps = "";
  for (let i = 1; i < points.length; i++) {
    const xm = (x(i - 1) + x(i)) / 2;
    const y0 = y(points[i - 1].w), y1 = y(points[i].w);
    steps += `<path class="step-line" style="stroke:${kgColor(points[i - 1].w)}" d="M ${x(i - 1)} ${y0} H ${xm}"/>`;
    steps += `<path class="step-line" style="stroke:${kgColor(points[i].w)}" d="M ${xm} ${y0} V ${y1} H ${x(i)}"/>`;
  }

  /* Gridlines */
  const gridVals = [min + (max - min) * 0.15, (min + max) / 2, max - (max - min) * 0.15];
  const grid = gridVals
    .map((v) => `<line class="grid-line" x1="${padL}" x2="${W - padR}" y1="${y(v)}" y2="${y(v)}"/>
                 <text class="grid-label" x="2" y="${y(v) + 3}">${Math.round(v)}</text>`)
    .join("");

  /* Punkte + Badges (letzter Wert immer; Maximum nur, wenn es höher liegt —
     sonst stünden zwei identische Badges nebeneinander) */
  const lastI = points.length - 1;
  const maxI = ws.indexOf(Math.max(...ws));
  const badgeIdx = new Set([lastI]);
  if (ws[maxI] > ws[lastI]) badgeIdx.add(maxI);
  let dots = "";
  let badges = "";
  points.forEach((p, i) => {
    const c = kgColor(p.w);
    dots += `<circle class="pt" cx="${x(i)}" cy="${y(p.w)}" r="7" fill="${c}"/>`;
    if (badgeIdx.has(i)) {
      const label = p.w + " kg";
      const bw = label.length * 6.5 + 12;
      let bx = x(i) - bw / 2;
      bx = Math.max(padL - 16, Math.min(bx, W - padR - bw + 8));
      const by = y(p.w) - 28;
      badges += `<g><rect x="${bx}" y="${by}" width="${bw}" height="18" rx="3" fill="${c}"/>
        <text class="badge-text" x="${bx + bw / 2}" y="${by + 13}" text-anchor="middle" fill="${kgInk(c)}">${label}</text></g>`;
    }
  });

  /* Datums-Labels an der X-Achse — max. 4, sonst wird es eng */
  const lblIdx = new Set([0, lastI]);
  if (points.length > 4) {
    lblIdx.add(Math.round(lastI / 3));
    lblIdx.add(Math.round((2 * lastI) / 3));
  }
  let xLabels = "";
  points.forEach((p, i) => {
    if (!lblIdx.has(i)) return;
    const d = parseISO(p.date);
    const lbl = String(d.getDate()).padStart(2, "0") + "-" + String(d.getMonth() + 1).padStart(2, "0");
    const anchor = i === 0 ? "start" : i === lastI ? "end" : "middle";
    const lx = i === 0 ? padL - 8 : i === lastI ? W - padR + 6 : x(i);
    xLabels += `<text class="grid-label" x="${lx}" y="${H - 5}" text-anchor="${anchor}">${lbl}</text>`;
  });

  return `
    <svg class="chart-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Verloop van het gewicht: ${points.map((p) => p.w + " kg").join(", ")}">
      ${grid}
      ${xLabels}
      ${steps}
      ${dots}
      ${badges}
    </svg>`;
}

/* ---------------- Screen: Guide ---------------- */

function renderGuide() {
  const exCards = ["fs", "cp", "row", "swing", "thruster"]
    .map((id) => {
      const e = EXERCISES[id];
      const v = exFor(id);
      const oneActive = state.settings.bells === 1;
      const inA = WORKOUT_A.exercises.some((x) => x.id === id);
      // Hinweis auf die jeweils andere Equipment-Variante — entfällt,
      // wenn die Ausführung identisch ist (Swing)
      const alt = oneActive
        ? (v.name === e.name ? "" : `Met 2 kettlebells: ${e.name}, met beide kettlebells tegelijk.`)
        : `Met 1 kettlebell: ${e.oneBell.name}. ${e.oneBell.sub}.`;
      return `
        <div class="guide-card">
          <div class="row">
            <div class="grow">
              <h3>${v.name}</h3>
              <div class="g-sub">${oneActive ? v.sub : e.de} · ${e.muscles}</div>
            </div>
            <span class="tag">${inA ? "Workout A" : "Workout B"}</span>
          </div>
          ${exVideo(id, { controls: true })}
          <ul>${v.tips.map((t) => `<li>${t}</li>`).join("")}</ul>
          ${alt ? `<div class="g-alt">${alt}</div>` : ""}
        </div>`;
    })
    .join("");

  const legend = KG_LEGEND
    .map((kg) => `<div>${kgDot(kg, "md")}<span>${kg} kg</span></div>`)
    .join("");

  el("screen-guide").innerHTML = `
    <header>
      <h1 class="h-screen">Het programma</h1>
    </header>

    <div class="guide-card mt-18">
      <h3>Zo werkt het plan</h3>
      <ul>
        <li><strong>3× per week, op ${standardDows().slice().sort((a, b) => DOW_ORDER.indexOf(a) - DOW_ORDER.indexOf(b)).map((d) => DOW_SHORT[d]).join(" / ")}:</strong> 15 minuten, twee workouts om en om. Je vaste dagen stel je in bij Instellingen. Tik op het hoofdscherm op een dag om een training voor deze week te verzetten</li>
        <li><strong>Workout A (kracht):</strong> circuit ×3 van ${WORKOUT_A.exercises.map((e) => exFor(e.id).name).join(", ")}, daarna 90 s rust</li>
        <li><strong>Workout B (conditie):</strong> ${exFor("swing").name}s + ${exFor("thruster").name}s, als EMOM of intervallen</li>
        <li><strong>Rotatie van 2 weken:</strong> week 1 = A·B·A, week 2 = B·A·B. Zo doe je elke workout 3× in 2 weken</li>
        <li><strong>Rust tussen de trainingen:</strong> minstens 24 uur, liefst 48 uur. Spieren groeien tijdens het herstel</li>
      </ul>
      <a class="link-video" href="${VIDEO_URL}" target="_blank" rel="noopener">${ICONS.ext} Originele video van George Thomas bekijken</a>
    </div>

    <div class="guide-card">
      <h3>Wat je nodig hebt</h3>
      <ul>
        <li>1 kettlebell is genoeg, 2 is ideaal (voor front squat, clean &amp; press en rows)</li>
        <li>1 m² ruimte: keuken, woonkamer, slaapkamer</li>
        <li>Niet trainen vlak bij glas of de mand van je huisdier</li>
      </ul>
    </div>

    <div class="guide-card">
      <h3>Kleurcode van de gewichten</h3>
      <div class="g-sub">Elk gewicht in de app heeft de kleur van de wedstrijdkettlebell. Tussengewichten (10, 14, 18 kg …) krijgen een lichtere tint van de volgende kleur.</div>
      <div class="kg-legend">${legend}</div>
    </div>

    <div class="guide-card">
      <h3>Veilig spieren opbouwen</h3>
      <ul>
        <li><strong>Licht beginnen:</strong> beginners doen swings met 6–8 kg, liever te licht dan te zwaar</li>
        <li><strong>Niet haasten:</strong> wie te snel te zwaar traint, raakt geblesseerd. Dat zegt de video ook</li>
        <li><strong>Opbouw:</strong> eerst de herhalingen opbouwen tot de bovenkant van het bereik (bijv. 8 → 12), dan het gewicht verhogen en weer onderaan het bereik beginnen</li>
        <li>Goede techniek is belangrijker dan elke extra kilo</li>
      </ul>
    </div>

    <h2 class="section-title">De 5 oefeningen</h2>
    ${exCards}

    <p class="foot">Kettlebell 15 · Programma van George Thomas<br>Alle gegevens blijven op je eigen toestel.</p>
  `;
}

/* ---------------- Einstellungen (Overlay) ---------------- */

function renderSettingsOverlay() {
  const wIdx = weekIndexFor(new Date());

  openOverlay(`
    ${ovHead("Instellingen")}
    <div class="ov-body">
      <div class="settings">
        <div class="setting-row">
          <div class="grow">
            <div class="s-title">Kettlebells</div>
            <div class="s-sub">Past de oefeningen aan op wat je in huis hebt</div>
          </div>
          <div class="seg-control">
            <button class="${state.settings.bells === 1 ? "is-active" : ""}" data-action="set-bells" data-n="1" aria-pressed="${state.settings.bells === 1}">1</button>
            <button class="${state.settings.bells === 2 ? "is-active" : ""}" data-action="set-bells" data-n="2" aria-pressed="${state.settings.bells === 2}">2</button>
          </div>
        </div>
        <div class="setting-row setting-row--stack">
          <div class="grow">
            <div class="s-title">Weergave</div>
            <div class="s-sub">Licht, donker of gelijk aan je telefoon</div>
          </div>
          <div class="seg-control seg-control--3" role="group" aria-label="Weergave">
            ${[["system", "Systeem"], ["light", "Licht"], ["dark", "Donker"]].map(([k, l]) => {
              const on = (state.settings.theme || "system") === k;
              return `<button class="${on ? "is-active" : ""}" data-action="set-theme" data-theme="${k}" aria-pressed="${on}">${l}</button>`;
            }).join("")}
          </div>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="s-title">Geluid</div>
            <div class="s-sub">Piepjes bij een nieuwe fase en bij het aftellen</div>
          </div>
          <button class="switch ${state.settings.sound ? "is-on" : ""}" data-action="set-sound" role="switch" aria-checked="${state.settings.sound}" aria-label="Geluid aan of uit"></button>
        </div>
        <div class="setting-row setting-row--stack">
          <div class="grow">
            <div class="s-title">Vaste trainingsdagen</div>
            <div class="s-sub">${(ui.daysDraft || standardDows()).length < SESSIONS_PER_WEEK
              ? `Kies nog ${SESSIONS_PER_WEEK - (ui.daysDraft || standardDows()).length} ${SESSIONS_PER_WEEK - (ui.daysDraft || standardDows()).length === 1 ? "dag" : "dagen"}`
              : "Kies 3 dagen. Elke week begint met dit schema, op het hoofdscherm kun je per week schuiven"}</div>
          </div>
          <div class="day-pills">
            ${DOW_ORDER.map((d) => {
              const on = (ui.daysDraft || standardDows()).includes(d);
              return `<button class="${on ? "is-active" : ""}" data-action="set-day" data-dow="${d}" aria-pressed="${on}">${DOW_SHORT[d]}</button>`;
            }).join("")}
          </div>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="s-title">Rotatieweek</div>
            <div class="s-sub">Nu: week ${wIdx + 1} (${wIdx === 0 ? "A–B–A" : "B–A–B"})</div>
          </div>
          <button class="btn btn--ghost btn--small" data-action="cycle-swap">Wisselen</button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="s-title">Back-up</div>
            <div class="s-sub">Geschiedenis en instellingen opslaan als bestand</div>
          </div>
          <button class="btn btn--ghost btn--small" data-action="data-export">Exporteren</button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="s-title">Terugzetten</div>
            <div class="s-sub">Back-upbestand importeren, vervangt je huidige gegevens</div>
          </div>
          <button class="btn btn--ghost btn--small" data-action="data-import">Importeren</button>
        </div>
        <div class="setting-row">
          <div class="grow">
            <div class="s-title">Gegevens</div>
            <div class="s-sub">Geschiedenis en instellingen wissen</div>
          </div>
          <button class="btn btn--danger-ghost btn--small" data-action="data-reset">Wissen</button>
        </div>
      </div>
      <p class="foot">Alle gegevens blijven op je eigen toestel.</p>
      <p class="foot" style="opacity:.5;font-size:11px">${viewportLine()}</p>
    </div>
  `, { keepScroll: true, sheet: true });
  initSheetDrag();
}

/* Paneel omlaag vegen om te sluiten (aan de kop of het greepje) */
function initSheetDrag() {
  const ov = el("overlay");
  const head = ov.querySelector(".ov-head");
  if (!head || head._drag) return;
  head._drag = true;
  let sy = null, d = 0;
  head.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    sy = e.clientY; d = 0;
    head.setPointerCapture(e.pointerId);
  });
  head.addEventListener("pointermove", (e) => {
    if (sy === null) return;
    d = Math.max(0, e.clientY - sy);
    ov.style.transition = "none";
    ov.style.transform = `translateY(${d}px)`;
  });
  const end = () => {
    if (sy === null) return;
    sy = null;
    ov.style.transition = "";
    if (d > 90) { ov.style.transform = ""; requestCloseOverlay(); }
    else if (d) {
      const from = ov.style.transform;
      ov.style.transform = "";
      if (!reducedMotion()) ov.animate([{ transform: from }, { transform: "none" }], { duration: 420, easing: SPRING });
    }
  };
  head.addEventListener("pointerup", end);
  head.addEventListener("pointercancel", end);
}

/* Kleine regel met schermmaten, handig om weergaveproblemen op te lossen */
function viewportLine() {
  const v = window.KB_VIEWPORT || {};
  return `Scherm ${v.screenH} · webvlak ${v.innerH} · boven ${v.sat} · onder ${v.sab} · ${v.standalone ? "app" : "browser"}${v.short ? " · kort" : ""}`;
}

/* ---------------- Tabs ---------------- */

const TABS = ["home", "progress", "guide"];
const SPRING = "cubic-bezier(0.3, 1.25, 0.4, 1)"; // veer: schiet net iets door, zoals iOS

/* Tabwissel zoals een iOS-app: het nieuwe tabblad schuift in vanaf de kant
   waar het in de tabbalk staat, het oude schuift weg naar de andere kant. */
function switchTab(tab) {
  const prev = ui.tab;
  const from = el("screen-" + prev);
  const to = el("screen-" + tab);
  const dir = TABS.indexOf(tab) - TABS.indexOf(prev);
  const main = el("main");
  const animate = dir !== 0 && from && from.classList.contains("is-active") && !reducedMotion();

  if (animate) {
    // Oude scherm blijft even staan op zijn huidige scrollplek en schuift weg
    from.style.top = -main.scrollTop + "px";
    from.classList.add("is-leaving");
    const out = from.animate(
      [{ transform: "none", opacity: 1 }, { transform: `translateX(${dir > 0 ? -22 : 22}%)`, opacity: 0 }],
      { duration: 260, easing: "cubic-bezier(0.4, 0, 0.6, 1)" }
    );
    out.onfinish = out.oncancel = () => { from.classList.remove("is-leaving"); from.style.top = ""; };
  }

  ui.tab = tab;
  document.querySelectorAll(".tab").forEach((t) => {
    const on = t.dataset.tab === tab;
    t.classList.toggle("is-active", on);
    if (on) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current");
  });
  el("tab-ind").style.transform = `translateX(${TABS.indexOf(tab) * 100}%)`;
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("is-active"));
  to.classList.add("is-active");
  if (tab === "home") renderHome();
  if (tab === "progress") renderProgress();
  if (tab === "guide") renderGuide();
  main.scrollTop = 0;

  if (animate) {
    to.animate(
      [{ transform: `translateX(${dir > 0 ? 30 : -30}%)`, opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 520, easing: SPRING }
    );
    // Inhoud bouwt zich kort op (alleen bij binnenkomen, niet bij elke verversing)
    to.classList.remove("is-entering");
    void to.offsetWidth;
    to.classList.add("is-entering");
    clearTimeout(to._enterT);
    to._enterT = setTimeout(() => to.classList.remove("is-entering"), 900);
  }
}

/* Vegen naar links of rechts wisselt van tabblad */
function initTabSwipe() {
  const main = el("main");
  let sx = null, sy = 0, dx = 0, locked = false;
  main.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" || e.target.closest("input, textarea, select, .no-swipe")) return;
    sx = e.clientX; sy = e.clientY; dx = 0; locked = false;
  });
  main.addEventListener("pointermove", (e) => {
    if (sx === null) return;
    const d = e.clientX - sx;
    if (!locked) {
      if (Math.abs(d) < 10 && Math.abs(e.clientY - sy) < 10) return;
      if (Math.abs(e.clientY - sy) > Math.abs(d)) { sx = null; return; } // gewoon scrollen
      locked = true;
    }
    dx = d;
    const i = TABS.indexOf(ui.tab);
    const edge = (i === 0 && d > 0) || (i === TABS.length - 1 && d < 0);
    if (!reducedMotion()) el("screen-" + ui.tab).style.transform = `translateX(${d * (edge ? 0.2 : 0.5)}px)`;
  });
  const end = () => {
    if (sx === null) return;
    sx = null;
    const scr = el("screen-" + ui.tab);
    const i = TABS.indexOf(ui.tab);
    const next = dx < -60 ? i + 1 : dx > 60 ? i - 1 : i;
    if (locked) ui.swipedAt = performance.now();
    if (next !== i && next >= 0 && next < TABS.length) {
      scr.style.transform = "";
      switchTab(TABS[next]);
    } else if (dx) {
      const back = scr.animate([{ transform: scr.style.transform }, { transform: "none" }], { duration: 420, easing: SPRING });
      scr.style.transform = "";
      back.onfinish = null;
    }
  };
  main.addEventListener("pointerup", end);
  main.addEventListener("pointercancel", end);
  // Na een veeg geen tik op wat toevallig onder je vinger ligt
  main.addEventListener("click", (e) => {
    if (performance.now() - (ui.swipedAt || 0) < 350) { e.stopPropagation(); e.preventDefault(); }
  }, true);
}

/* ---------------- Overlay-Grundgerüst ---------------- */

/* opts.keepScroll: Scroll-Position übernehmen — nur für Re-Renders desselben
   Screens (z. B. Umschalter in Einstellungen/B-Auswahl). Neue Screens starten oben. */
function openOverlay(html, opts) {
  const ov = el("overlay");
  clearTimeout(ui.closeT);
  ov.classList.remove("is-closing");
  const sheet = !!(opts && opts.sheet);
  ov.classList.toggle("overlay--sheet", sheet);
  el("shade").hidden = !sheet;
  el("shade").classList.remove("is-closing");
  const prevBody = (opts && opts.keepScroll && !ov.hidden) ? ov.querySelector(".ov-body") : null;
  const scroll = prevBody ? prevBody.scrollTop : 0;
  ov.innerHTML = html;
  ov.hidden = false;
  if (scroll) {
    const body = ov.querySelector(".ov-body");
    if (body) body.scrollTop = scroll;
  }
  // Autoplay-Nudge: das muted-Attribut aus innerHTML reicht mobilen Browsern
  // nicht immer — Property setzen und play() explizit anstoßen
  ov.querySelectorAll("video[autoplay]").forEach((v) => {
    v.muted = true;
    if (reducedMotion()) { v.pause(); return; }
    const p = v.play();
    if (p) p.catch(() => {});
  });
}

function closeOverlay() {
  KBTimer.stop();
  KBWake.off();
  stopElapsedTicker();
  const ov = el("overlay");
  const shade = el("shade");
  const finish = () => {
    ov.hidden = true;
    ov.innerHTML = "";
    ov.classList.remove("is-closing", "overlay--sheet");
    ov.style.transform = "";
    shade.hidden = true;
    shade.classList.remove("is-closing");
  };
  if (ov.hidden || reducedMotion()) finish();
  else {
    // Eerst wegschuiven, dan pas verbergen
    ov.classList.add("is-closing");
    shade.classList.add("is-closing");
    clearTimeout(ui.closeT);
    ui.closeT = setTimeout(finish, 300);
  }
  ui.flowA = null;
  ui.flowB = null;
  ui.pendingEntry = null;
  ui.daysDraft = null;
  if (updateReady) setTimeout(reloadIfIdle, 450);
}

function ovHead(title, sub) {
  return `
    <div class="ov-head">
      <button class="icon-btn" data-action="ov-close" aria-label="Sluiten">${ICONS.x}</button>
      <div class="text-center">
        <div class="title">${title}</div>
        ${sub ? `<div class="sub">${sub}</div>` : ""}
      </div>
      <div style="width:40px"></div>
    </div>`;
}

/* ---------------- Workout A: Zirkel ---------------- */

/* Verstrichene Gesamtzeit — Workout A hat keinen durchlaufenden Timer,
   deshalb eigener 1-s-Ticker, solange der Flow offen ist */
function elapsedA() {
  return fmtTime(Math.floor((Date.now() - ui.flowA.startTs) / 1000));
}

function startElapsedTicker() {
  stopElapsedTicker();
  ui.elapsedInterval = setInterval(() => {
    const span = el("aElapsed");
    if (ui.flowA && span) span.textContent = elapsedA();
  }, 1000);
}

function stopElapsedTicker() {
  if (ui.elapsedInterval) { clearInterval(ui.elapsedInterval); ui.elapsedInterval = null; }
}

function startFlowA() {
  KBWake.on();
  const w = lastWeights("A") || { fs: DEFAULT_WEIGHT, cp: DEFAULT_WEIGHT, row: DEFAULT_WEIGHT };
  ui.flowA = {
    round: 1,
    done: { fs: false, cp: false, row: false },
    weights: w,
    startTs: Date.now(),
  };
  startElapsedTicker();
  renderFlowA();
}

function renderFlowA() {
  const f = ui.flowA;
  const allDone = WORKOUT_A.exercises.every((e) => f.done[e.id]);

  const segs = [1, 2, 3]
    .map((r) => `<div class="seg${r < f.round ? " is-done" : r === f.round ? " is-current" : ""}"></div>`)
    .join("");

  const cards = WORKOUT_A.exercises
    .map((e) => {
      const ex = exFor(e.id);
      return `
        <div class="ex-card${f.done[e.id] ? " is-done" : ""}">
          <div class="ex-top">
            <button class="check" data-action="a-check" data-ex="${e.id}" aria-pressed="${f.done[e.id]}" aria-label="${ex.name} afvinken">${ICONS.check}</button>
            <div class="grow">
              <div class="ex-name">${ex.name}</div>
              <div class="ex-sub">${ex.sub}</div>
            </div>
            <div class="ex-reps"><div class="n">${e.reps}</div><div class="l">${ex.perSide ? "per kant" : "herh."}</div></div>
          </div>
          ${exVideo(e.id)}
          ${stepper("a", e.id, f.weights[e.id])}
        </div>`;
    })
    .join("");

  openOverlay(`
    ${ovHead("Workout A · kracht", `Ronde ${f.round} van ${WORKOUT_A.rounds} · <span id="aElapsed">${elapsedA()}</span>`)}
    <div class="ov-body">
      <div class="rounds">${segs}</div>
      ${cards}
      <p class="foot">Alle 3 oefeningen direct achter elkaar, dan 90 s rust.</p>
    </div>
    <div class="ov-footer">
      <button class="btn btn--primary" data-action="a-round" ${allDone ? "" : "disabled"}>
        ${f.round < WORKOUT_A.rounds ? "Ronde klaar, 90 s rust" : "Workout afronden"}
      </button>
    </div>
  `);
}

/* Gewichts-Stepper in 2-kg-Schritten; der Punkt zeigt die Wettkampffarbe */
function stepper(flow, exId, kg) {
  const name = exFor(exId).name;
  return `
    <div class="stepper">
      <button class="s-btn" data-action="w-step" data-flow="${flow}" data-ex="${exId}" data-d="-2" aria-label="${name}: 2 kg lichter">−</button>
      <div class="s-val" aria-live="polite">${stepperVal(kg)}</div>
      <button class="s-btn" data-action="w-step" data-flow="${flow}" data-ex="${exId}" data-d="2" aria-label="${name}: 2 kg zwaarder">+</button>
    </div>`;
}

function stepperVal(kg, stamp) {
  return kgDot(kg, "lg").replace('class="kg kg--lg"', `class="kg kg--lg${stamp ? " stamp" : ""}"`) + "<span>kg</span>";
}

function completeRoundA() {
  const f = ui.flowA;
  if (f.round < WORKOUT_A.rounds) {
    renderRestA();
  } else {
    finishWorkout({
      workout: "A",
      mode: "circuit",
      startTs: f.startTs,
      weights: Object.assign({}, f.weights),
      title: "Workout A · kracht",
      cells: WORKOUT_A.exercises.map((e) => ({ v: f.weights[e.id] + " kg", k: exFor(e.id).name, kg: f.weights[e.id] })),
    });
  }
}

function renderRestA() {
  const f = ui.flowA;
  openOverlay(`
    ${ovHead("Rust", `Ronde ${f.round} van ${WORKOUT_A.rounds} gedaan · <span id="aElapsed">${elapsedA()}</span>`)}
    <div class="timer-wrap">
      <div class="timer-ring is-rest" id="tRing">
        ${ringSvg()}
        <div class="ring-center">
          <div class="t-time" id="tTime">1:30</div>
        </div>
      </div>
      <div class="t-exercise">
        <div class="name">Even op adem komen</div>
        <div class="target">Zo meteen verder met ronde ${f.round + 1}</div>
      </div>
      <div class="t-next">Hierna: <strong>${WORKOUT_A.exercises.map((e) => exFor(e.id).name).join(" · ")}</strong></div>
      <div class="t-controls">
        <button class="btn btn--ghost" data-action="rest-skip">Rust overslaan</button>
      </div>
    </div>
  `);

  KBTimer.start(
    [{ seconds: WORKOUT_A.restSec, label: "Rust", type: "rest" }],
    {
      onTick: (p, i, left) => updateRing(p.seconds, left),
      onDone: () => advanceRoundA(),
      endSound: "phase", // Fanfare nur am Workout-Ende, nicht nach jeder Pause
    }
  );
}

function advanceRoundA() {
  KBTimer.stop();
  const f = ui.flowA;
  f.round++;
  f.done = { fs: false, cp: false, row: false };
  renderFlowA();
}

/* ---------------- Workout B: Auswahl + Timer ---------------- */

function startFlowB() {
  KBWake.on();
  const w = lastWeights("B") || { swing: DEFAULT_WEIGHT, thruster: DEFAULT_WEIGHT };
  ui.flowB = {
    mode: "emom",
    easier: false,
    weights: w,
    startTs: Date.now(),
  };
  renderFlowBSelect();
}

function renderFlowBSelect() {
  const f = ui.flowB;
  const iv = WORKOUT_B.interval;
  const swEx = exFor("swing");
  const thEx = exFor("thruster");

  openOverlay(`
    ${ovHead("Workout B · conditie", `${swEx.name}s + ${thEx.name}s`)}
    <div class="ov-body">
      <button class="mode-card${f.mode === "emom" ? " is-selected" : ""}" data-action="b-mode" data-mode="emom" aria-pressed="${f.mode === "emom"}">
        <span class="radio"></span>
        <span class="mc-title">EMOM · ${WORKOUT_B.emom.minutes} min</span>
        <span class="mc-text">„Every Minute On the Minute”: oneven minuut → <strong>${WORKOUT_B.emom.swingReps} ${swEx.name}s</strong>, even minuut → <strong>${WORKOUT_B.emom.thrusterReps} ${thEx.name}s</strong>. De rest van elke minuut is rust.</span>
      </button>
      <button class="mode-card${f.mode === "interval" ? " is-selected" : ""}" data-action="b-mode" data-mode="interval" aria-pressed="${f.mode === "interval"}">
        <span class="radio"></span>
        <span class="mc-title">Intervallen · ${iv.rounds} rondes</span>
        <span class="mc-text">${iv.swingWork} s ${swEx.name}s → ${iv.swingRest} s rust → ${f.easier ? iv.easierWork : iv.thrusterWork} s ${thEx.name}s → ${f.easier ? iv.easierRest : iv.thrusterRest} s rust.</span>
      </button>
      ${f.mode === "interval" ? `
        <div class="easier">
          <div class="setting-row">
            <div class="grow">
              <div class="s-title">Lichtere versie</div>
              <div class="s-sub">${thEx.name}s ${iv.easierWork} s werk / ${iv.easierRest} s rust, als ${iv.thrusterWork} s te zwaar is</div>
            </div>
            <button class="switch ${f.easier ? "is-on" : ""}" data-action="b-easier" role="switch" aria-checked="${f.easier}" aria-label="Lichtere versie"></button>
          </div>
        </div>` : ""}
      <hr class="divider">
      <div class="ex-card">
        <div class="ex-top">
          <div class="grow">
            <div class="ex-name">${swEx.name}</div>
            <div class="ex-sub">${swEx.sub}</div>
          </div>
        </div>
        ${exVideo("swing")}
        ${stepper("b", "swing", f.weights.swing)}
      </div>
      <div class="ex-card">
        <div class="ex-top">
          <div class="grow">
            <div class="ex-name">${thEx.name}</div>
            <div class="ex-sub">${thEx.sub}</div>
          </div>
        </div>
        ${exVideo("thruster")}
        ${stepper("b", "thruster", f.weights.thruster)}
      </div>
    </div>
    <div class="ov-footer">
      <button class="btn btn--primary" data-action="b-start">${ICONS.play} Workout starten</button>
    </div>
  `, { keepScroll: true });
}

function buildPhasesB() {
  const f = ui.flowB;
  const swEx = exFor("swing");
  const thEx = exFor("thruster");
  const phases = [];

  if (f.mode === "emom") {
    const m = WORKOUT_B.emom;
    for (let i = 1; i <= m.minutes; i++) {
      const isSwing = i % 2 === 1;
      // reps/unit stehen groß unter dem Namen, hint klein darunter; nextEx bekommt seinen Gewichtspunkt
      const nextIsSwing = !isSwing;
      phases.push({
        seconds: 60,
        type: "work",
        ex: isSwing ? "swing" : "thruster",
        label: `Minute ${i}/${m.minutes}`,
        exName: isSwing ? swEx.name + "s" : thEx.name + "s",
        reps: isSwing ? m.swingReps : m.thrusterReps,
        unit: "herh.",
        hint: "De rest van de minuut is rust",
        next: i < m.minutes ? `${nextIsSwing ? swEx.name : thEx.name}s ${nextIsSwing ? m.swingReps : m.thrusterReps}` : "Klaar",
        nextEx: i < m.minutes ? (nextIsSwing ? "swing" : "thruster") : null,
      });
    }
  } else {
    const iv = WORKOUT_B.interval;
    const tWork = f.easier ? iv.easierWork : iv.thrusterWork;
    const tRest = f.easier ? iv.easierRest : iv.thrusterRest;
    const restHint = "Ontspannen, rustig ademhalen";
    for (let r = 1; r <= iv.rounds; r++) {
      const label = `Ronde ${r}/${iv.rounds}`;
      phases.push({
        seconds: iv.swingWork, type: "work", ex: "swing", label, exName: swEx.name + "s",
        reps: `${iv.swingWork} s`, unit: "vol gas",
        next: `${iv.swingRest} s rust`, nextEx: null,
      });
      phases.push({
        seconds: iv.swingRest, type: "rest", ex: null, label, exName: "Rust", hint: restHint,
        next: `${thEx.name}s ${tWork} s`, nextEx: "thruster",
      });
      phases.push({
        seconds: tWork, type: "work", ex: "thruster", label, exName: thEx.name + "s",
        reps: `${tWork} s`, unit: "vol gas",
        next: `${tRest} s rust`, nextEx: null,
      });
      phases.push({
        seconds: tRest, type: "rest", ex: null, label, exName: "Rust", hint: restHint,
        next: r < iv.rounds ? `${swEx.name}s ${iv.swingWork} s` : "Klaar",
        nextEx: r < iv.rounds ? "swing" : null,
      });
    }
  }
  return phases;
}

function startTimerB() {
  const f = ui.flowB;
  // Dauer ab Timer-Start messen — Zeit auf dem Auswahl-Screen zählt nicht
  f.startTs = Date.now();
  const phases = buildPhasesB();
  const modeLabel = f.mode === "emom" ? "EMOM" : "Intervallen";
  const swEx = exFor("swing");
  const thEx = exFor("thruster");

  openOverlay(`
    ${ovHead("Workout B · " + modeLabel, `${swEx.name}s + ${thEx.name}s`)}
    <div class="timer-wrap">
      <div class="t-label" id="tLabel"></div>
      <div class="timer-ring" id="tRing">
        ${ringSvg()}
        <div class="ring-center">
          <div class="t-time" id="tTime"></div>
        </div>
      </div>
      <div class="t-exercise">
        <div class="t-ex-row"><span id="tKg"></span><div class="name" id="tEx"></div></div>
        <div class="t-reps" id="tReps"></div>
        <div class="target" id="tTarget"></div>
      </div>
      <div class="t-next" id="tNext"></div>
      <video class="ex-video t-video" id="tVideo" muted loop playsinline preload="auto" hidden></video>
      <div class="t-controls">
        <button class="btn btn--ghost" data-action="t-pause" id="tPauseBtn">${ICONS.pause} Pauze</button>
      </div>
    </div>
  `);

  KBTimer.start(phases, {
    onPhase: (p) => {
      el("tLabel").textContent = p.label;
      el("tEx").textContent = p.exName;
      el("tKg").innerHTML = p.ex ? kgDot(f.weights[p.ex], "lg") : "";
      el("tReps").innerHTML = p.reps ? `${p.reps}<small>${p.unit}</small>` : "";
      el("tTarget").textContent = p.hint || "";
      el("tNext").innerHTML = p.next
        ? `Daarna: ${p.nextEx ? kgDot(f.weights[p.nextEx], "sm") : ""}<strong>${p.next}</strong>`
        : "";
      const ring = el("tRing");
      ring.classList.toggle("is-rest", p.type === "rest");
      if (p.ex) ring.style.setProperty("--ring", kgColor(f.weights[p.ex]));
      // Technik-Loop zur aktuellen Übung (falls ein Clip hinterlegt ist)
      const tv = el("tVideo");
      if (tv) {
        const src = p.ex && exFor(p.ex).video;
        if (src) {
          if (!tv.src.endsWith(src)) tv.src = src;
          tv.hidden = false;
          tv.muted = true;
          if (!reducedMotion()) {
            const pr = tv.play();
            if (pr) pr.catch(() => {});
          }
        } else {
          tv.pause();
          tv.hidden = true;
        }
      }
    },
    onTick: (p, i, left) => updateRing(p.seconds, left),
    onDone: () => {
      finishWorkout({
        workout: "B",
        mode: f.mode,
        startTs: f.startTs,
        weights: Object.assign({}, f.weights),
        title: "Workout B · " + (f.mode === "emom" ? "EMOM" : "Intervallen"),
        cells: [
          { v: f.weights.swing + " kg", k: swEx.name, kg: f.weights.swing },
          { v: f.weights.thruster + " kg", k: thEx.name, kg: f.weights.thruster },
        ],
      });
    },
  });
}

/* ---------------- Timer-Ring (SVG) ---------------- */

const RING_R = 130;
const RING_C = 2 * Math.PI * RING_R;

function ringSvg() {
  return `
    <svg viewBox="0 0 280 280">
      <circle class="ring-bg" cx="140" cy="140" r="${RING_R}" fill="none" stroke-width="12"/>
      <circle class="ring-fg" id="ringFg" cx="140" cy="140" r="${RING_R}" fill="none" stroke-width="12"
        stroke-linecap="round" stroke-dasharray="${RING_C}" stroke-dashoffset="0"/>
    </svg>`;
}

function updateRing(total, left) {
  const t = el("tTime");
  if (t) t.textContent = fmtTime(left);
  const fg = el("ringFg");
  if (fg) {
    const frac = Math.max(0, Math.min(1, left / total));
    fg.style.strokeDashoffset = String(RING_C * (1 - frac));
  }
}

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m + ":" + String(r).padStart(2, "0");
}

/* ---------------- Abschluss & Speichern ---------------- */

function finishWorkout(opts) {
  KBTimer.stop();
  // Echte Dauer messen statt Planwert — gedeckelt, falls das Overlay
  // versehentlich lange offen/pausiert blieb
  const minutes = Math.max(1, Math.min(60, Math.round((Date.now() - opts.startTs) / 60000)));
  ui.pendingEntry = {
    date: fmtISO(new Date()),
    workout: opts.workout,
    mode: opts.mode,
    minutes,
    weights: opts.weights,
    ts: Date.now(),
  };

  const cells = [
    { v: minutes + " min", k: "Duur" },
    { v: "≈ " + kcalOf(minutes), k: "kcal" },
    ...opts.cells,
  ];

  openOverlay(`
    ${ovHead("Gelukt!", opts.title)}
    <div class="ov-body">
      <div class="done-hero">
        <h2>Workout ${opts.workout} klaar</h2>
        <p>${opts.workout === "A"
          ? "Je spieren zijn flink aan het werk gezet. Gun jezelf nu rust en eiwitten."
          : "Conditie &amp; power gedaan. Je hart heeft vandaag hard gewerkt."}</p>
      </div>
      <div class="summary">
        ${cells.map((c) => `<div class="cell"><span class="k">${c.k}</span>${c.kg != null ? kgDot(c.kg, "md") : ""}<span class="v">${c.v}</span></div>`).join("")}
      </div>
    </div>
    <div class="ov-footer">
      <button class="btn btn--primary" data-action="save-finish">${ICONS.check} Opslaan &amp; klaar</button>
    </div>
  `);
}

function saveFinish() {
  if (ui.pendingEntry) {
    state.history.push(ui.pendingEntry);
    saveState();
  }
  closeOverlay();
  switchTab("home");
}

/* ---------------- Modal ---------------- */

function showModal(opts) {
  ui.modalActions = opts.actions.map((a) => a.fn);
  const m = el("modal");
  m.innerHTML = `
    <div class="modal">
      <h3>${opts.title}</h3>
      <p>${opts.text || ""}</p>
      <div class="m-actions">
        ${opts.actions
          .map((a, i) => `<button class="btn ${a.cls || "btn--ghost"}" data-action="modal-act" data-i="${i}">${a.label}</button>`)
          .join("")}
      </div>
    </div>`;
  m.hidden = false;
}

function hideModal() {
  const m = el("modal");
  m.hidden = true;
  m.innerHTML = "";
  ui.modalActions = [];
}

function confirmAbort() {
  const timerRunning = KBTimer.isRunning();
  if (timerRunning) KBTimer.pause();
  showModal({
    title: "Workout stoppen?",
    text: "Wat je in deze workout hebt gedaan, gaat verloren.",
    actions: [
      { label: "Verder trainen", cls: "btn--primary", fn: () => { hideModal(); if (timerRunning) KBTimer.resume(); } },
      { label: "Workout stoppen", cls: "btn--danger-ghost", fn: () => { hideModal(); closeOverlay(); } },
    ],
  });
}

/* X auf dem „Geschafft!"-Screen: Das Workout ist fertig, aber ungespeichert —
   nicht den Abbruch-Dialog zeigen, sondern Speichern anbieten */
function confirmDiscardFinished() {
  showModal({
    title: "Workout opslaan?",
    text: "Je workout is klaar, maar nog niet opgeslagen.",
    actions: [
      { label: "Opslaan & klaar", cls: "btn--primary", fn: () => { hideModal(); saveFinish(); } },
      { label: "Weggooien", cls: "btn--danger-ghost", fn: () => { hideModal(); closeOverlay(); switchTab("home"); } },
    ],
  });
}

/* Zentrale Schließen-Logik für das Overlay (X-Button und Escape) */
function requestCloseOverlay() {
  if (ui.pendingEntry) confirmDiscardFinished();
  else if (ui.flowA || ui.flowB) confirmAbort();
  else closeOverlay();
}

function chooseWorkoutModal() {
  showModal({
    title: "Kies een workout",
    text: "Welke workout wil je doen?",
    actions: [
      { label: "Workout A · kracht", cls: "btn--primary", fn: () => { hideModal(); startFlowA(); } },
      { label: "Workout B · conditie", cls: "btn--blue", fn: () => { hideModal(); startFlowB(); } },
      { label: "Annuleren", cls: "btn--ghost", fn: hideModal },
    ],
  });
}

/* Tik op een dag in de weekbalk: training hierheen halen of verplaatsen */
function dayName(iso) {
  return parseISO(iso).toLocaleDateString("nl-NL", { weekday: "long" });
}

function planDayModal(iso) {
  const todayIso = fmtISO(new Date());
  const dateLabel = parseISO(iso).toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" });
  const slots = weekPlan(parseISO(iso));
  const here = slots.find((s) => s.date === iso);
  const monIso = fmtISO(mondayOf(parseISO(iso)));
  const changed = !!(state.settings.weekDays || {})[monIso];
  const resetAct = changed
    ? [{ label: "Terug naar vaste dagen", cls: "btn--ghost", fn: () => { setWeekDows(monIso, standardDows()); hideModal(); renderHome(); } }]
    : [];
  const cancel = { label: "Annuleren", cls: "btn--ghost", fn: hideModal };

  if ((iso < todayIso && !(here && here.status === "missed")) || (here && here.status === "done") || entriesOn(iso).length) {
    showModal({ title: dateLabel, text: "Deze dag is al voorbij of je hebt al getraind. Die kun je niet meer verzetten.", actions: [...resetAct, cancel] });
    return;
  }

  if (here) {
    // Geplande dag: training naar een andere vrije dag van deze week schuiven
    const taken = slots.map((s) => s.date).filter(Boolean);
    const free = [];
    for (let i = 0; i < 7; i++) {
      const dIso = fmtISO(addDays(parseISO(monIso), i));
      if (dIso >= todayIso && !taken.includes(dIso) && !entriesOn(dIso).length) free.push(dIso);
    }
    showModal({
      title: dateLabel,
      text: (here.status === "missed"
        ? `Workout ${here.workout} stond hier gepland, maar is niet gedaan. `
        : `Hier staat workout ${here.workout}. `) + (free.length
        ? "Naar welke dag wil je deze training verplaatsen?"
        : "Er is deze week geen vrije dag meer om naartoe te schuiven."),
      actions: [
        ...free.map((f) => ({ label: "Naar " + dayName(f), cls: "btn--ghost", fn: () => { moveTraining(iso, f); hideModal(); renderHome(); } })),
        ...resetAct, cancel,
      ],
    });
    return;
  }

  // Rustdag: een geplande training hierheen halen
  const movable = slots.filter((s) => s.status === "planned" || s.status === "missed");
  showModal({
    title: dateLabel,
    text: movable.length
      ? "Dit is nu een rustdag. Welke training wil je naar deze dag halen?"
      : "Je hebt deze week geen geplande trainingen meer om te verzetten.",
    actions: [
      ...movable.map((m) => ({ label: `${dayName(m.date)[0].toUpperCase() + dayName(m.date).slice(1)}${m.status === "missed" ? " (niet gedaan)" : ""} hierheen`, cls: "btn--primary", fn: () => { moveTraining(m.date, iso); hideModal(); renderHome(); } })),
      ...resetAct, cancel,
    ],
  });
}

/* ---------------- Events ---------------- */

document.addEventListener("click", (ev) => {
  const t = ev.target.closest("[data-action]");
  if (!t) return;
  const a = t.dataset.action;

  switch (a) {
    case "tab":
      switchTab(t.dataset.tab);
      break;

    case "start-workout":
      KBAudio.unlock();
      t.dataset.w === "A" ? startFlowA() : startFlowB();
      break;

    case "choose-workout":
      chooseWorkoutModal();
      break;

    case "plan-day":
      planDayModal(t.dataset.date);
      break;

    case "set-day": {
      const dow = Number(t.dataset.dow);
      const cur = ui.daysDraft || standardDows().slice();
      const next = cur.includes(dow) ? cur.filter((d) => d !== dow) : (cur.length < SESSIONS_PER_WEEK ? cur.concat(dow) : cur);
      if (next.length === SESSIONS_PER_WEEK) {
        state.settings.trainingDays = next.slice().sort();
        ui.daysDraft = null;
        saveState();
        renderHome();
        renderGuide();
      } else {
        ui.daysDraft = next;
      }
      renderSettingsOverlay();
      break;
    }

    case "ov-close":
      requestCloseOverlay();
      break;

    /* --- Workout A --- */
    case "a-check": {
      const f = ui.flowA;
      if (!f) break;
      const ex = t.dataset.ex;
      f.done[ex] = !f.done[ex];
      // Gezielt im DOM togglen statt neu rendern — sonst springt der Scroll
      // und die Technik-Videos starten von vorn
      t.setAttribute("aria-pressed", String(f.done[ex]));
      t.closest(".ex-card").classList.toggle("is-done", f.done[ex]);
      const allDone = WORKOUT_A.exercises.every((e) => f.done[e.id]);
      const btn = $('#overlay [data-action="a-round"]');
      if (btn) btn.disabled = !allDone;
      break;
    }
    case "a-round":
      completeRoundA();
      break;
    case "rest-skip":
      advanceRoundA();
      break;

    /* --- Gewichts-Stepper --- */
    case "w-step": {
      const f = t.dataset.flow === "a" ? ui.flowA : ui.flowB;
      if (!f) break;
      const ex = t.dataset.ex;
      const d = Number(t.dataset.d);
      // Kettlebells gibt es in 2-kg-Schritten → aufs 2er-Raster snappen
      const next = Math.round(((f.weights[ex] || DEFAULT_WEIGHT) + d) / 2) * 2;
      f.weights[ex] = Math.max(2, Math.min(48, next));
      // Nur die Anzeige aktualisieren — kein Re-Render, sonst springt der Scroll
      t.closest(".stepper").querySelector(".s-val").innerHTML = stepperVal(f.weights[ex], true);
      break;
    }

    /* --- Workout B --- */
    case "b-mode":
      ui.flowB.mode = t.dataset.mode;
      renderFlowBSelect();
      break;
    case "b-easier":
      ui.flowB.easier = !ui.flowB.easier;
      renderFlowBSelect();
      break;
    case "b-start":
      startTimerB();
      break;

    /* --- Timer --- */
    case "t-pause": {
      const btn = el("tPauseBtn");
      if (KBTimer.isPaused()) {
        KBTimer.resume();
        btn.innerHTML = ICONS.pause + " Pauze";
      } else {
        KBTimer.pause();
        btn.innerHTML = ICONS.play + " Verder";
      }
      break;
    }

    case "save-finish":
      saveFinish();
      break;

    /* --- Fortschritt --- */
    case "chart-ex":
      ui.chartEx = t.dataset.ex;
      renderProgress();
      break;
    case "history-entry": {
      const idx = Number(t.dataset.idx);
      const h = state.history[idx];
      if (!h) break;
      const d = parseISO(h.date).toLocaleDateString("nl-NL", { weekday: "short", day: "2-digit", month: "2-digit" });
      showModal({
        title: `Workout ${h.workout} · ${d}`,
        text: `${h.minutes} min · ≈ ${kcalOf(h.minutes)} kcal. Deze workout verwijderen?`,
        actions: [
          { label: "Bewaren", cls: "btn--primary", fn: hideModal },
          {
            label: "Verwijderen",
            cls: "btn--danger-ghost",
            fn: () => {
              state.history.splice(idx, 1);
              saveState();
              hideModal();
              renderProgress();
              renderHome(); // Streak & Stats aktualisieren
            },
          },
        ],
      });
      break;
    }

    /* --- Einstellungen --- */
    case "open-settings":
      renderSettingsOverlay();
      break;
    case "set-bells":
      state.settings.bells = Number(t.dataset.n);
      saveState();
      renderSettingsOverlay();
      renderHome(); // Hero nennt Übungsnamen — sichtbaren Screen hinterm Overlay aktualisieren
      break;
    case "set-theme":
      state.settings.theme = t.dataset.theme;
      saveState();
      applyTheme();
      renderSettingsOverlay();
      break;
    case "set-sound":
      state.settings.sound = !state.settings.sound;
      KBAudio.setEnabled(state.settings.sound);
      if (state.settings.sound) KBAudio.test();
      saveState();
      renderSettingsOverlay();
      break;
    case "cycle-swap": {
      const d = parseISO(state.settings.cycleStart);
      state.settings.cycleStart = fmtISO(addDays(d, -7));
      saveState();
      renderSettingsOverlay();
      break;
    }
    case "data-export":
      exportData();
      break;
    case "data-import":
      importDataPicker();
      break;
    case "data-reset":
      showModal({
        title: "Alles wissen?",
        text: "Je hele geschiedenis en alle instellingen worden gewist. Dit kun je niet ongedaan maken.",
        actions: [
          { label: "Bewaren", cls: "btn--primary", fn: hideModal },
          {
            label: "Ja, alles wissen",
            cls: "btn--danger-ghost",
            fn: () => {
              localStorage.removeItem(STORE_KEY);
              state = { settings: { bells: 2, sound: true, cycleStart: null }, history: [] };
              loadState();
              hideModal();
              closeOverlay();
              switchTab("home");
            },
          },
        ],
      });
      break;

    case "modal-act": {
      const fn = ui.modalActions[Number(t.dataset.i)];
      if (fn) fn();
      break;
    }
  }
});

/* Nach Rückkehr in die App (Screen-Lock, App-Wechsel) pausierte Technik-Loops wieder anstoßen */
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible" || reducedMotion()) return;
  document.querySelectorAll("#overlay video[autoplay], #overlay .t-video:not([hidden])").forEach((v) => {
    v.muted = true;
    const p = v.play();
    if (p) p.catch(() => {});
  });
});

/* Modal: Klick auf Backdrop schließt (außer es ist ein Abbruch-Dialog mit laufendem Timer — dann lieber explizit) */
el("modal").addEventListener("click", (ev) => {
  if (ev.target === el("modal") && !KBTimer.isRunning()) hideModal();
});

/* Escape schließt Modal bzw. Overlay (Desktop-Komfort) */
document.addEventListener("keydown", (ev) => {
  if (ev.key !== "Escape") return;
  if (!el("modal").hidden) {
    if (!KBTimer.isRunning()) hideModal();
    return;
  }
  if (!el("overlay").hidden) requestCloseOverlay();
});

/* ---------------- Init ---------------- */

/* Meet de schermmaten (voor de regel onderaan Instellingen en ?debug).
   De weergave zelf regelt CSS; dit past niets aan. */
function fixIosViewport() {
  const ios = /iPhone|iPod/.test(navigator.userAgent);
  const standalone = navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;left:0;top:0;width:0;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)";
  document.body.appendChild(probe);
  const cs = getComputedStyle(probe);
  const sat = parseFloat(cs.paddingTop) || 0;
  const sab = parseFloat(cs.paddingBottom) || 0;
  probe.remove();
  const portraitH = Math.max(screen.width, screen.height);
  const info = { ios, standalone, innerH: window.innerHeight, screenH: portraitH, sat, sab };
  info.short = window.innerHeight < portraitH - 20;
  window.KB_VIEWPORT = info;
  if (/[?&]debug/.test(location.search)) {
    let box = document.getElementById("vpDebug");
    if (!box) {
      box = document.createElement("pre");
      box.id = "vpDebug";
      box.style.cssText = "position:fixed;left:8px;top:50%;z-index:99;margin:0;padding:8px;background:#000c;color:#0f0;font:12px/1.3 monospace;pointer-events:none";
      document.body.appendChild(box);
    }
    box.textContent = JSON.stringify(info, null, 1);
  }
}
fixIosViewport();
window.addEventListener("resize", fixIosViewport);
window.addEventListener("orientationchange", () => setTimeout(fixIosViewport, 300));

loadState();
renderHome();
renderProgress();
renderGuide();
applyTheme();
matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
  if ((state.settings.theme || "system") === "system") applyTheme();
});
switchTab("home");
initTabSwipe();

/* Updates direct tonen: zodra een nieuwe versie klaarstaat, laadt de app zichzelf
   opnieuw. Nooit midden in een workout of met een open venster: dan wacht hij
   tot het venster dicht is. Bij terugkeren naar de app wordt op updates gecontroleerd. */
function reloadIfIdle() {
  if (updateReady && el("overlay").hidden) location.reload();
}

if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("./sw.js").then((reg) => {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") reg.update().catch(() => {});
    });
  }).catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) return; // eerste installatie: de pagina is al actueel
    updateReady = true;
    reloadIfIdle();
  });
}
