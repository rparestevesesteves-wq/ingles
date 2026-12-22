"use strict";

/* ---------- Definições gerais ---------- */

let LANG = "pt"; // língua das explicações, escolhida nas definições
const LEVELS = ["A2", "B1", "B2", "C1", "C2"];
const AREA_NAMES = { grammar: "Gramática", vocabulary: "Vocabulário" };
const INSTRUCTIONS = {
  choice: "Escolhe a opção certa.",
  gap: "Completa a frase.",
  order: "Toca nas palavras para formar a frase.",
  fix: "A frase tem um erro. Corrige‑a, mudando só o necessário.",
  match: "Toca numa expressão e depois no seu par.",
  translate: "Traduz para inglês."
};

const app = document.getElementById("app");
let session = null; // sessão a decorrer: { kind, sid, steps, index, results }

/* ---------- Pequenas ajudas ---------- */

function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (value === false || value === null || value === undefined) continue;
    if (key.startsWith("on")) el.addEventListener(key.slice(2), value);
    else if (key === "value") el.value = value;
    else el.setAttribute(key, value === true ? "" : value);
  }
  el.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}

const en = (tag, props, ...children) => h(tag, { lang: "en", ...props }, ...children);

// Texto com *inglês* entre asteriscos
const rich = (text) => text.split("*").map((part, i) => (i % 2 ? en("em", null, part) : part));

// Igual à função normalise() de tools/check-content.js
const normalise = (text) =>
  text.toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, " ").trim().replace(/[\s.!?]+$/, "");

const isAccepted = (ex, text) => ex.answers.some((a) => normalise(a) === normalise(text));

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function show(...nodes) {
  app.replaceChildren(...nodes);
  window.scrollTo(0, 0);
  const main = app.querySelector("main");
  if (main) main.focus({ preventScroll: true });
}

/* ---------- Conteúdo ---------- */

const CONTENT_LIST = globalThis.CONTENT || [];
const levelData = (name) => CONTENT_LIST.find((c) => c.level === name);
const hasSessions = (name) => Boolean(levelData(name) && levelData(name).sessions.length);
const sessionData = (sid) => CONTENT_LIST.flatMap((c) => c.sessions).find((s) => s.id === sid);

// Todos os exercícios e palavras, por id. "key" identifica a matéria.
const INDEX = new Map();
for (const { level, sessions } of CONTENT_LIST) {
  for (const data of sessions) {
    const add = (area, id, extra) =>
      INDEX.set(id, { id, level, area, data, key: `${level}/${area}/${data[area].topic}`, ...extra });
    data.grammar.exercises.forEach((ex) => add("grammar", ex.id, { ex }));
    data.vocabulary.exercises.forEach((ex) => add("vocabulary", ex.id, { ex }));
    data.vocabulary.words.forEach((word) => add("vocabulary", word.id, { word }));
  }
}

const topicTitle = (entry) => entry.data[entry.area].title[LANG];

// Uma palavra revê-se com uma escolha múltipla feita a partir da própria lista
function exerciseFor(id) {
  const { ex, word, data } = INDEX.get(id);
  if (ex) return ex;
  const others = shuffle(data.vocabulary.words.filter((w) => w !== word)).slice(0, 3);
  return {
    id, type: "choice", isWord: true, prompt: word.pt,
    options: [word, ...others].map((w) => w.en), answers: [word.en],
    explanation: { pt: `*${word.example}* ${word.examplePt}`, en: `*${word.example}*` }
  };
}

/* ---------- Progresso guardado ---------- */

const STORE_KEY = "professor-ingles";
const STORE_VERSION = 1;
const DAY = 86400000;
const INTERVALS = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 }; // caixa -> dias até à próxima revisão
// Exercícios por bloco para cada duração em minutos. São estimativas.
const GUIDED = {
  10: { review: 5, grammar: 9, vocabulary: 8 }, // só um dos blocos principais, à vez
  20: { review: 7, grammar: 12, vocabulary: 8 },
  30: { review: 10, grammar: 20, vocabulary: 12 }
};
const CUSTOM = { 10: 15, 20: 30, 30: 45 };
const DURATIONS = [10, 20, 30];
const BACKUP_EVERY = 10;

// Os dias são números inteiros, contados na hora local
function today() {
  const now = Date.now();
  return Math.floor((now - new Date(now).getTimezoneOffset() * 60000) / DAY);
}
const formatDay = (day, options = { day: "numeric", month: "long" }) =>
  new Date(day * DAY).toLocaleDateString("pt-PT", { ...options, timeZone: "UTC" });
function whenText(day) {
  const distance = day - today();
  return distance <= 0 ? "hoje" : distance === 1 ? "amanhã" : `a ${formatDay(day)}`;
}

const emptyState = () => ({
  app: STORE_KEY,
  version: STORE_VERSION,
  level: "A2",
  items: {},      // id -> { box, due, last }
  notebook: {},   // id -> { right: [dias em que acertou] }
  history: {},    // matéria -> últimas 10 respostas (1 certa, 0 errada)
  days: [],       // dias com treino
  sessions: {},   // id da sessão -> { count, last }
  finished: 0,    // sessões guiadas terminadas
  backupAt: 0,    // valor de "finished" quando se guardou a última cópia
  disputed: [],   // respostas que a pessoa diz estarem certas, para rever o conteúdo
  current: null,  // sessão a meio
  lastShort: null, // área principal da última sessão de 10 minutos
  settings: { lang: "pt", theme: "auto" }
});

// Lê um texto guardado e aproveita só o que tem a forma certa. Dá erro se não for desta app.
function parseState(raw) {
  const data = JSON.parse(raw);
  if (!data || data.app !== STORE_KEY || data.version !== STORE_VERSION) throw new Error("formato desconhecido");
  const clean = emptyState();
  const isDay = (n) => Number.isInteger(n) && n > 0 && n < 100000;
  const isCount = (n) => Number.isInteger(n) && n >= 0;
  const entries = (value) => Object.entries(value && typeof value === "object" ? value : {}).filter(([, v]) => v);
  if (hasSessions(data.level)) clean.level = data.level;
  for (const [id, v] of entries(data.items))
    if (INTERVALS[v.box] && isDay(v.due) && isDay(v.last)) clean.items[id] = { box: v.box, due: v.due, last: v.last };
  for (const [id, v] of entries(data.notebook))
    if (Array.isArray(v.right)) clean.notebook[id] = { right: v.right.filter(isDay) };
  for (const [key, v] of entries(data.history))
    if (Array.isArray(v)) clean.history[key] = v.filter((n) => n === 0 || n === 1).slice(-10);
  for (const [id, v] of entries(data.sessions))
    if (isCount(v.count) && isDay(v.last)) clean.sessions[id] = { count: v.count, last: v.last };
  if (Array.isArray(data.days)) clean.days = [...new Set(data.days.filter(isDay))].sort((a, b) => a - b);
  if (isCount(data.finished)) clean.finished = data.finished;
  if (isCount(data.backupAt)) clean.backupAt = Math.min(data.backupAt, clean.finished);
  if (Array.isArray(data.disputed)) clean.disputed = data.disputed.filter((d) => d && typeof d.id === "string");
  clean.current = cleanSession(data.current);
  if (AREA_NAMES[data.lastShort]) clean.lastShort = data.lastShort;
  const { lang, theme } = data.settings || {};
  if (["pt", "en"].includes(lang)) clean.settings.lang = lang;
  if (["auto", "light", "dark"].includes(theme)) clean.settings.theme = theme;
  return clean;
}

// Aproveita a sessão a meio. Passos que já não existem na app são retirados.
function cleanSession(s) {
  if (!s || !["guided", "custom"].includes(s.kind) || !Array.isArray(s.steps) || !Number.isInteger(s.index)) return null;
  if (s.kind === "guided" && !sessionData(s.sid)) return null;
  const known = (step) => Boolean(step) && (step.kind === "exercise" ? INDEX.has(step.id)
    : ["lesson", "words"].includes(step.kind) && Boolean(sessionData(step.sid || s.sid)));
  const steps = s.steps.filter(known);
  if (!steps.length) return null;
  const results = Object.fromEntries(Object.entries(s.results || {}).filter(([id, r]) => INDEX.has(id) && r && r.before));
  return { kind: s.kind, sid: s.sid, steps, index: s.steps.slice(0, Math.max(0, s.index)).filter(known).length, results };
}

let storeWarning = "";
let lastRaw = null; // o que esta página leu ou escreveu por último

function loadState() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORE_KEY);
    lastRaw = raw;
    if (raw === null) return emptyState();
    return parseState(raw);
  } catch {
    if (raw === null) {
      storeWarning = "Este browser não deixa guardar dados. Podes treinar, mas o progresso perde-se quando fechares a página.";
    } else {
      // Não apagar o que não se conseguiu ler
      try { localStorage.setItem(`${STORE_KEY}-ilegivel`, raw); } catch { /* sem espaço */ }
      storeWarning = "Não foi possível ler o progresso guardado, por isso a app começou do zero. Se tens uma cópia, podes repô-la nas Definições.";
    }
    return emptyState();
  }
}

function save() {
  try {
    const raw = JSON.stringify(state);
    localStorage.setItem(STORE_KEY, raw);
    lastRaw = raw;
  } catch {
    storeWarning = "Não foi possível guardar o progresso neste telemóvel. Guarda uma cópia nas Definições antes de fechares a página.";
  }
}

let state = loadState();

// Aplica a língua das explicações e o tema
function applySettings() {
  const { lang, theme } = state.settings;
  LANG = lang;
  const root = document.documentElement;
  if (theme === "auto") delete root.dataset.theme;
  else root.dataset.theme = theme;
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    const dark = theme === "auto" ? meta.media.includes("dark") : theme === "dark";
    meta.content = dark ? "#00402C" : "#00563B";
  }
}
applySettings();

// Se a app estiver aberta em dois separadores, o mais antigo atualiza-se em vez de apagar o trabalho do outro
function syncTabs() {
  let raw;
  try { raw = localStorage.getItem(STORE_KEY); } catch { return; }
  if (raw === null || raw === lastRaw) return;
  state = loadState();
  applySettings();
  session = null;
  renderHome();
}
window.addEventListener("storage", syncTabs);
window.addEventListener("pageshow", syncTabs);
document.addEventListener("visibilitychange", () => { if (!document.hidden) syncTabs(); });

/* ---------- Revisão espaçada e caderno de erros ---------- */

function schedule(item, correct) {
  const day = today();
  if (!correct) return { box: 1, due: day + INTERVALS[1], last: day };
  // Repetir antes da data não faz subir de caixa
  if (item && item.due > day) return { ...item, last: day };
  const box = Math.min(5, (item ? item.box : 1) + 1);
  return { box, due: day + INTERVALS[box], last: day };
}

// Regista uma resposta e devolve como as coisas estavam antes, para se poder anular
function record(id, correct, standsFor) {
  const { key } = INDEX.get(id);
  const day = today();
  const before = {
    item: state.items[id] || null,
    note: state.notebook[id] || null,
    history: state.history[key] || [],
    other: standsFor ? state.items[standsFor] || null : null
  };
  state.items[id] = schedule(state.items[id], correct);
  if (standsFor) state.items[standsFor] = schedule(state.items[standsFor], correct);
  state.history[key] = [...before.history, correct ? 1 : 0].slice(-10);
  if (!correct) state.notebook[id] = { right: [] };
  else if (before.note) {
    const right = [...new Set([...before.note.right, day])];
    if (right.length >= 2) delete state.notebook[id];
    else state.notebook[id] = { right };
  }
  if (!state.days.includes(day)) state.days.push(day);
  return before;
}

function undo(id, before, standsFor) {
  const put = (map, key, value) => { if (value) map[key] = value; else delete map[key]; };
  put(state.items, id, before.item);
  put(state.notebook, id, before.note);
  if (standsFor) put(state.items, standsFor, before.other);
  state.history[INDEX.get(id).key] = before.history;
}

const rightToday = (id) => state.notebook[id].right.includes(today());
const notebookIds = () => Object.keys(state.notebook).filter((id) => INDEX.has(id));

function reviewSteps(size) {
  const day = today();
  const allowed = (id) => INDEX.has(id) && LEVELS.indexOf(INDEX.get(id).level) <= LEVELS.indexOf(state.level);
  const errors = notebookIds().filter((id) => allowed(id) && !rightToday(id));
  const due = Object.keys(state.items)
    .filter((id) => allowed(id) && !state.notebook[id] && state.items[id].due <= day);
  const queue = [...shuffle(errors), ...shuffle(due).sort((a, b) => state.items[a].due - state.items[b].due)];

  const chosen = queue.slice(0, size).map((id) => ({ kind: "exercise", block: "review", id }));

  // Trocar por outro exercício da mesma matéria, ainda não visto ou visto há mais tempo.
  // Os do caderno ficam, porque é preciso acertar nesses mesmos.
  const taken = new Set(queue);
  for (const step of chosen) {
    const entry = INDEX.get(step.id);
    if (state.notebook[step.id] || entry.word) continue;
    const seen = (id) => (state.items[id] ? state.items[id].last : 0);
    const other = shuffle([...INDEX.values()])
      .filter((e) => e.key === entry.key && e.ex && !taken.has(e.id) && seen(e.id) < seen(step.id))
      .sort((a, b) => seen(a.id) - seen(b.id))[0];
    if (!other) continue;
    taken.add(other.id);
    step.standsFor = step.id;
    step.id = other.id;
  }
  return shuffle(chosen);
}

/* ---------- Versões novas ---------- */

// Ao abrir, compara a versão desta página com a publicada. Se for outra, recarrega no ecrã inicial,
// onde não há nada a meio. O progresso não se perde, porque está guardado à parte.
const Updates = (() => {
  const versionOf = (text) => (/app\.js\?v=([0-9a-f]+)/.exec(text) || [])[1];
  const current = document.currentScript ? versionOf(document.currentScript.src) : undefined;
  let waiting = null;
  let lastCheck = 0;

  async function check() {
    if (!current || Date.now() - lastCheck < 5 * 60000) return;
    lastCheck = Date.now();
    try {
      const published = versionOf(await (await fetch("./", { cache: "no-store" })).text());
      // Só se tenta uma vez por versão, para nunca ficar a recarregar sem parar
      if (published && published !== current && sessionStorage.getItem("versao") !== published) waiting = published;
      if (waiting && atHome()) apply();
    } catch { /* sem internet: fica a versão que já abriu */ }
  }
  const atHome = () => Boolean(document.querySelector("main.home"));

  function apply() {
    if (!waiting) return false;
    try { sessionStorage.setItem("versao", waiting); } catch { return false; }
    waiting = null;
    location.reload();
    return true;
  }

  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
  return { check, apply };
})();

/* ---------- Início ---------- */

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const lastSeen = (id) => (state.items[id] ? state.items[id].last : 0);
const hasNew = (list) => list.some((x) => !state.items[x.id]);

// Primeiro as sessões com algo por ver; depois, a que foi feita há mais tempo
function nextSession() {
  const list = levelData(state.level).sessions;
  const last = (s) => (state.sessions[s.id] ? state.sessions[s.id].last : 0);
  return list.find((s) => hasNew([...s.grammar.exercises, ...s.vocabulary.exercises])) || [...list].sort((a, b) => last(a) - last(b))[0];
}

const warning = () => storeWarning && h("div", { class: "notice", role: "alert" }, h("p", null, storeWarning));

function backupReminder() {
  if (state.finished - state.backupAt < BACKUP_EVERY) return null;
  return h("div", { class: "notice" },
    h("p", null, "O browser pode apagar os dados guardados. Guarda uma cópia do teu progresso."),
    h("button", { type: "button", onclick: renderSettings }, "Ir para a cópia"));
}

// Lista de paragens. "ahead": percurso por começar, com a linha toda desenhada.
const routeList = (stops, ahead) =>
  h("ol", { class: ahead ? "route ahead" : "route" }, stops.map((s) =>
    h("li", { class: s.state }, h("b", null, s.title), h("span", { class: "muted" }, s.detail))));

const SUMMARY_STOP = { title: "Resumo", detail: "O que correu bem e o que rever", state: "todo" };

function currentRoute({ steps, index, sid }) {
  const blocks = [...new Set(steps.map((s) => s.block))];
  const now = steps[index] ? blocks.indexOf(steps[index].block) : blocks.length;
  const describe = (block) => {
    if (block === "review") return { title: "Revisão", detail: plural(steps.filter((s) => s.block === block).length, "exercício", "exercícios") };
    if (AREA_NAMES[block]) return { title: AREA_NAMES[block], detail: sessionData(sid)[block].title[LANG] };
    const entry = [...INDEX.values()].find((e) => e.key === block);
    return { title: topicTitle(entry), detail: AREA_NAMES[entry.area] };
  };
  return routeList([
    ...blocks.map((block, i) => ({ ...describe(block), state: i < now ? "done" : i === now ? "now" : "todo" })),
    { ...SUMMARY_STOP, state: now === blocks.length ? "now" : "todo" }
  ]);
}

function nextRoute() {
  const next = nextSession();
  const waiting = reviewSteps(Infinity).length;
  const stops = [
    waiting > 0 && { title: "Revisão", detail: `${plural(waiting, "exercício", "exercícios")} para rever` },
    { title: "Gramática", detail: next.grammar.title[LANG] },
    { title: "Vocabulário", detail: next.vocabulary.title[LANG] },
    SUMMARY_STOP
  ].filter(Boolean);
  return routeList(stops.map((s, i) => ({ ...s, state: i ? "todo" : "now" })), true);
}

const isInstalled = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isPhone = () => window.matchMedia("(pointer: coarse)").matches;

function renderHome() {
  if (Updates.apply()) return;
  const levelButtons = LEVELS.filter(hasSessions).map((name) =>
    h("button", {
      type: "button", "aria-pressed": String(name === state.level), "aria-label": `Nível ${name}`,
      onclick: () => { state.level = name; save(); renderHome(); }
    }, name));
  const soon = LEVELS.filter((name) => !hasSessions(name));
  const errors = notebookIds().length;
  const link = (label, detail, onclick) => h("li", null, h("button", { type: "button", onclick }, h("span", null, label), detail));

  show(
    h("header", { class: "sign" },
      h("h1", null, "Professor de Inglês"),
      h("div", { class: "levels", role: "group", "aria-label": "Nível" }, levelButtons)),
    h("main", { class: "step home", tabindex: "-1" },
      warning(),
      h("h2", null, state.current ? "Tens uma sessão a meio" : "A tua próxima sessão"),
      state.current ? currentRoute(state.current) : nextRoute(),
      h("div", { class: "stack" },
        state.current && h("button", { type: "button", class: "primary", onclick: resumeSession }, "Continuar"),
        h("button", { type: "button", class: state.current ? "center" : "primary", onclick: renderDuration }, state.current ? "Nova sessão guiada" : "Sessão guiada"),
        h("button", { type: "button", class: "center", onclick: renderChoose }, "Eu escolho"),
        state.current && h("p", { class: "muted" }, "Se começares outra, esta termina. As respostas que já deste ficam guardadas.")),
      backupReminder(),
      h("ul", { class: "links" },
        link("Caderno de erros", errors ? h("span", { class: "plate" }, String(errors)) : h("span", { class: "muted" }, "vazio"), renderNotebook),
        link("Progresso", null, renderProgress),
        link("Teste de nível", h("span", { class: "muted" }, "opcional"), renderTestIntro),
        link("Definições", null, renderSettings),
        isPhone() && !isInstalled() && link("Instalar no ecrã inicial", null, renderInstall)),
      h("p", { class: "muted" }, "Alinhada com os níveis A2 e B1.", soon.length > 0 && ` ${soon.join(", ")} em breve.`)));
}

/* ---------- Sessão ---------- */

// Escolhe n exercícios: primeiro os nunca vistos, depois os vistos há mais tempo. Mantém a ordem original.
function pick(list, n) {
  return list.map((ex, i) => ({ ex, i }))
    .sort((a, b) => lastSeen(a.ex.id) - lastSeen(b.ex.id) || a.i - b.i)
    .slice(0, n)
    .sort((a, b) => a.i - b.i)
    .map(({ ex }) => ex);
}

function buildGuided(minutes) {
  const data = nextSession();
  const plan = GUIDED[minutes];
  const review = reviewSteps(plan.review);
  const used = new Set(review.map((s) => s.id));

  let areas = ["grammar", "vocabulary"];
  if (minutes === 10) {
    const fresh = areas.filter((a) => hasNew(data[a].exercises));
    areas = fresh.length === 1 ? fresh : [state.lastShort === "grammar" ? "vocabulary" : "grammar"];
  }
  // O tempo de revisão que sobra passa para o primeiro bloco
  let spare = plan.review - review.length;
  const steps = [...review];
  for (const area of areas) {
    steps.push({ kind: area === "grammar" ? "lesson" : "words", block: area, sid: data.id });
    const free = data[area].exercises.filter((ex) => !used.has(ex.id));
    for (const ex of pick(free, plan[area] + spare)) steps.push({ kind: "exercise", block: area, id: ex.id });
    spare = 0;
  }
  return { kind: "guided", sid: data.id, index: 0, results: {}, steps, short: minutes === 10 ? areas[0] : null };
}

// keys: matérias escolhidas, no formato do INDEX. As matérias novas começam com a explicação.
function buildCustom(keys, minutes) {
  const topics = keys.map((key) => {
    const entries = [...INDEX.values()].filter((e) => e.key === key);
    const fresh = !entries.some((e) => state.items[e.id]);
    const kind = entries[0].area === "grammar" ? "lesson" : "words";
    return {
      key,
      intro: fresh ? [...new Set(entries.map((e) => e.data.id))].map((sid) => ({ kind, block: key, sid })) : [],
      // As palavras só se perguntam depois de terem sido apresentadas
      pool: shuffle(entries.filter((e) => e.ex || state.items[e.id])).sort((a, b) => lastSeen(a.id) - lastSeen(b.id)),
      chosen: []
    };
  });
  // Uma de cada matéria, à vez, até chegar ao número pretendido
  for (let left = CUSTOM[minutes]; left > 0;) {
    const open = topics.filter((t) => t.pool.length);
    if (!open.length) break;
    for (const t of open.slice(0, left)) t.chosen.push(t.pool.shift());
    left -= Math.min(left, open.length);
  }
  const steps = topics.flatMap((t) =>
    [...t.intro, ...shuffle(t.chosen).map((e) => ({ kind: "exercise", block: t.key, id: e.id }))]);
  return { kind: "custom", index: 0, results: {}, steps };
}

function begin(built) {
  const { short, ...rest } = built;
  if (short) state.lastShort = short;
  session = rest;
  state.current = session;
  save();
  renderStep();
}

function renderDuration() {
  const option = (minutes) => {
    const built = buildGuided(minutes);
    const count = (block) => built.steps.filter((s) => s.block === block && s.id).length;
    const detail = [["review", "revisão"], ["grammar", "gramática"], ["vocabulary", "vocabulário"]]
      .filter(([block]) => count(block)).map(([block, name]) => `${count(block)} de ${name}`).join(", ");
    return h("button", { type: "button", onclick: () => begin(built) }, h("b", null, `${minutes} minutos`), h("span", { class: "muted" }, detail));
  };
  showPage("Sessão guiada",
    h("div", { class: "stack" },
      h("h2", null, "Quanto tempo tens?"),
      h("div", { class: "durations" }, DURATIONS.map(option)),
      h("p", { class: "muted" }, "O tempo é uma estimativa. Não há cronómetro.")));
}

// Grupo de botões em que só um fica escolhido
function segmented(label, options, value, onchange) {
  const buttons = options.map(([v, text]) => h("button", {
    type: "button", "aria-pressed": String(v === value),
    onclick: () => { buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(options[i][0] === v))); onchange(v); }
  }, text));
  return h("div", { class: "segmented", role: "group", "aria-label": label }, buttons);
}

/* ---------- Eu escolho ---------- */

function renderChoose() {
  const chosen = new Set();
  let minutes = 20;
  const { topics } = levelData(state.level);
  const available = new Set([...INDEX.values()].map((e) => e.key));
  const summary = h("p", { role: "status" });
  const start = h("button", { type: "button", class: "primary", onclick: () => begin(buildCustom([...chosen], minutes)) }, "Começar");

  function update() {
    start.disabled = !chosen.size;
    if (!chosen.size) { summary.textContent = "Escolhe pelo menos uma matéria ou um tema."; return; }
    const n = buildCustom([...chosen], minutes).steps.filter((s) => s.id).length;
    const short = n < CUSTOM[minutes] ? ` Ainda não há mais nesta escolha, por isso deve demorar cerca de ${Math.max(1, Math.round((n * 2) / 3))} minutos.` : "";
    summary.textContent = `${plural(n, "exercício", "exercícios")}.${short}`;
  }

  const sections = ["grammar", "vocabulary"].map((area) => {
    const key = (t) => `${state.level}/${area}/${t.id}`;
    const ready = topics[area].filter((t) => available.has(key(t)));
    const soon = topics[area].filter((t) => !available.has(key(t)));
    const boxes = ready.map((t) => h("input", {
      type: "checkbox",
      onchange: (e) => { if (e.target.checked) chosen.add(key(t)); else chosen.delete(key(t)); update(); }
    }));
    const list = h("div", { class: "stack", hidden: true },
      h("h2", null, area === "grammar" ? "Matérias de gramática" : "Temas de vocabulário"),
      h("ul", { class: "topics" }, ready.map((t, i) => h("li", null, h("label", null, boxes[i], h("span", null, t.title[LANG]))))),
      soon.length > 0 && h("details", null,
        h("summary", null, `Em breve (${soon.length})`),
        h("ul", { class: "soon" }, soon.map((t) => h("li", null, t.title[LANG])))));
    const toggle = h("button", {
      type: "button", "aria-pressed": "false",
      onclick: () => {
        list.hidden = !list.hidden;
        toggle.setAttribute("aria-pressed", String(!list.hidden));
        // Com uma só matéria disponível, fica logo escolhida
        boxes.forEach((box, i) => {
          box.checked = !list.hidden && boxes.length === 1;
          if (box.checked) chosen.add(key(ready[i])); else chosen.delete(key(ready[i]));
        });
        update();
      }
    }, AREA_NAMES[area]);
    return { toggle, list };
  });

  update();
  showPage(`Eu escolho: ${state.level}`,
    h("section", { class: "stack" },
      h("h2", null, "O que queres praticar?"),
      h("div", { class: "segmented", role: "group", "aria-label": "Áreas" }, sections.map((x) => x.toggle))),
    sections.map((x) => x.list),
    h("section", { class: "stack" },
      h("h2", null, "Quanto tempo?"),
      segmented("Duração", DURATIONS.map((m) => [m, `${m} min`]), minutes, (m) => { minutes = m; update(); })),
    h("div", { class: "stack" }, summary, start));
}

// Treino do caderno: as respostas ficam guardadas, mas o treino em si não se retoma
function startTraining(ids) {
  session = {
    kind: "training", index: 0, results: {},
    steps: shuffle(ids).map((id) => ({ kind: "exercise", block: "review", id }))
  };
  renderStep();
}

function resumeSession() {
  session = state.current;
  const step = session.steps[session.index];
  if (step && step.id && session.results[step.id]) session.index++;
  save();
  renderStep();
}

function leaveSession() {
  const back = session.kind === "training" ? renderNotebook : renderHome;
  session = null;
  back();
}

function nextStep() {
  session.index++;
  save();
  renderStep();
}

// Barra de topo com a linha do percurso. "at" é a posição, contada em paragens.
function trackBar({ stops, at, value, max, where, label, onexit }) {
  const marks = stops <= 6 ? Array.from({ length: stops + 1 }, (_, i) => i) : [0, stops];
  return h("header", { class: "bar" },
    h("button", { type: "button", "aria-label": "Sair", onclick: onexit }, "✕"),
    h("div", {
      class: "track", role: "progressbar", "aria-label": label, style: `--at:${at / stops}`,
      "aria-valuemin": "0", "aria-valuemax": String(max), "aria-valuenow": String(value)
    }, marks.map((m) => h("i", { class: m > at ? "todo" : null, style: `--at:${m / stops}` })), h("u")),
    h("p", { class: "where" }, where));
}

function sessionBar(step) {
  const { steps, index, kind } = session;
  const blocks = [...new Set(steps.map((s) => s.block))];
  const own = steps.map((s, i) => (s.block === step.block ? i : -1)).filter((i) => i >= 0);
  const entry = step.id && INDEX.get(step.id);
  const where = !entry ? (step.kind === "lesson" ? "Gramática: explicação" : "Vocabulário: palavras novas")
    : `${kind === "training" ? "Caderno de erros" : step.block === "review" ? "Revisão" : AREA_NAMES[entry.area]}: ${topicTitle(entry)}`;
  return trackBar({
    stops: blocks.length, at: blocks.indexOf(step.block) + own.indexOf(index) / own.length,
    value: index, max: steps.length, where, label: "Progresso da sessão", onexit: leaveSession
  });
}

function renderStep() {
  const step = session.steps[session.index];
  if (!step) return renderSummary();
  const render = { lesson: lessonStep, words: wordsStep, exercise: exerciseStep };
  show(sessionBar(step), h("main", { class: "step", tabindex: "-1" }, render[step.kind](step)));
}

const continueButton = (label) => h("button", { type: "button", class: "primary", onclick: nextStep }, label);

function lessonContent(lesson) {
  return [
    h("div", { class: "points" }, lesson.points.map((p) => h("p", null, rich(p[LANG])))),
    h("ul", { class: "examples" }, lesson.examples.map((e) =>
      h("li", null,
        en("p", { class: "sentence" }, e.en),
        h("p", null, e.pt),
        h("p", { class: "muted" }, rich(e.note[LANG])))))
  ];
}

function lessonStep(step) {
  const { title, lesson } = sessionData(step.sid || session.sid).grammar;
  return [h("h1", null, title[LANG]), lessonContent(lesson), continueButton("Começar os exercícios")];
}

function wordsStep(step) {
  const { title, words } = sessionData(step.sid || session.sid).vocabulary;
  return [
    h("h1", null, title[LANG]),
    h("p", null, "Lê cada expressão antes de passares aos exercícios."),
    h("ul", { class: "words" }, words.map((w) =>
      h("li", null,
        en("p", { class: "word" }, w.en),
        h("p", null, w.pt),
        en("p", null, w.example),
        h("p", { class: "muted" }, w.examplePt)))),
    h("button", { type: "button", class: "primary", onclick: () => { meetWords(words); nextStep(); } }, "Começar os exercícios")
  ];
}

// As palavras vistas pela primeira vez entram na revisão a partir de amanhã
function meetWords(words) {
  const day = today();
  for (const w of words) if (!state.items[w.id]) state.items[w.id] = { box: 1, due: day + INTERVALS[1], last: day };
}

/* ---------- Exercícios ---------- */

function exerciseStep(step) {
  const { area, data } = INDEX.get(step.id);
  const ex = exerciseFor(step.id);
  const slot = h("div");
  const build = { choice: choiceView, gap: gapView, order: orderView, fix: writeView, translate: writeView, match: matchView };
  const finish = (correct, given) => {
    session.results[ex.id] = { correct, before: record(ex.id, correct, step.standsFor) };
    save();
    showFeedback(slot, ex, correct, given, step.standsFor);
  };
  const instruction = ex.isWord ? "Como se diz em inglês?" : INSTRUCTIONS[ex.type];
  return [
    h("h1", { class: "instruction" }, instruction),
    build[ex.type](ex, finish),
    // Só na gramática: no vocabulário, a lista de palavras daria a resposta
    area === "grammar" && h("details", { class: "help" }, h("summary", null, "Ver explicação"), lessonContent(data.grammar.lesson)),
    slot
  ];
}

// Divide a pergunta no espaço ___ e coloca lá o que for preciso
function withGap(prompt, node) {
  const [before, after] = prompt.split("___");
  return after === undefined ? [prompt] : [before, node, after];
}

function markedAnswer(correct, given, answer) {
  return h("span", null,
    !correct && given && h("s", { class: "mark-no" }, given),
    h("strong", { class: "mark-ok" }, correct ? given : answer));
}

function choiceView(ex, finish) {
  const blank = h("span", { class: "blank", role: "img", "aria-label": "espaço" });
  const buttons = shuffle(ex.options).map((option) => {
    const button = en("button", { type: "button", onclick: () => answer(option) }, option);
    button.option = option;
    return button;
  });
  function answer(option) {
    const correct = option === ex.answers[0];
    for (const b of buttons) {
      b.disabled = true;
      if (b.option === ex.answers[0]) { b.classList.add("right"); b.append(h("small", { lang: "pt-PT" }, "✓ certa")); }
      else if (b.option === option) { b.classList.add("wrong"); b.append(h("small", { lang: "pt-PT" }, "✕ a tua")); }
    }
    if (blank.isConnected) blank.replaceWith(markedAnswer(correct, option, ex.answers[0]));
    finish(correct, option);
  }
  return h("div", { class: "stack" },
    h("p", { class: "question", lang: ex.isWord ? "pt-PT" : "en" }, withGap(ex.prompt, blank)),
    h("div", { class: "options" }, buttons));
}

const TYPING = { autocomplete: "off", autocorrect: "off", autocapitalize: "off", spellcheck: "false", enterkeyhint: "done", lang: "en" };

function typedForm(field, content, ex, onAnswer) {
  const confirm = h("button", { class: "primary", disabled: !field.value.trim() }, "Confirmar");
  field.addEventListener("input", () => { confirm.disabled = !field.value.trim(); });
  field.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); form.requestSubmit(); }
  });
  // Quando o teclado abre, manter o campo e o botão à vista
  field.addEventListener("focus", () => setTimeout(() => {
    if (document.activeElement === field) confirm.scrollIntoView({ block: "center" });
  }, 350));
  const form = h("form", {
    class: "stack",
    onsubmit: (e) => {
      e.preventDefault();
      const text = field.value.trim();
      if (!text || field.disabled) return;
      field.blur();
      field.disabled = true;
      confirm.remove();
      onAnswer(text);
    }
  }, content, ex.hint && h("p", { class: "muted" }, ex.hint[LANG]), confirm);
  return form;
}

function gapView(ex, finish) {
  const input = h("input", { type: "text", "aria-label": "A tua resposta", ...TYPING });
  return typedForm(input, en("p", { class: "question" }, withGap(ex.prompt, input)), ex, (text) => {
    const correct = isAccepted(ex, text);
    input.replaceWith(markedAnswer(correct, text, ex.answers[0]));
    finish(correct, text);
  });
}

function writeView(ex, finish) {
  const fixing = ex.type === "fix";
  const area = h("textarea", { rows: "2", "aria-label": "A tua resposta", value: fixing ? ex.prompt : "", ...TYPING });
  const prompt = h("p", { class: "question", lang: fixing ? "en" : "pt-PT" }, ex.prompt);
  return typedForm(area, [prompt, area], ex, (text) => {
    const correct = isAccepted(ex, text);
    area.replaceWith(en("p", { class: "question" }, markedAnswer(correct, text, ex.answers[0])));
    finish(correct, text);
  });
}

function orderView(ex, finish) {
  let tiles = shuffle(ex.tiles.map((text, i) => ({ text, i })));
  if (isAccepted(ex, tiles.map((t) => t.text).join(" "))) tiles = [...tiles.slice(1), tiles[0]];
  const chosen = [];

  const line = en("div", { class: "line", role: "group", "aria-label": "A tua frase" });
  const bank = en("div", { class: "tiles" }, tiles.map((t) => {
    t.button = h("button", { type: "button", onclick: () => { chosen.push(t); draw(); } }, t.text);
    return t.button;
  }));
  const confirm = h("button", { type: "button", class: "primary", onclick: answer }, "Confirmar");

  function draw() {
    line.replaceChildren(
      ...chosen.map((t) => h("button", {
        type: "button", "aria-label": `Retirar ${t.text}`,
        onclick: () => { chosen.splice(chosen.indexOf(t), 1); draw(); }
      }, t.text)),
      h("span", { class: "end" }, ex.end));
    for (const t of tiles) t.button.classList.toggle("used", chosen.includes(t));
    confirm.disabled = chosen.length < tiles.length;
  }
  function answer() {
    const text = chosen.map((t) => t.text).join(" ");
    const correct = isAccepted(ex, text);
    const sentence = text[0].toUpperCase() + text.slice(1) + ex.end;
    bank.remove();
    confirm.remove();
    line.replaceWith(en("p", { class: "question" }, markedAnswer(correct, sentence, ex.answers[0] + ex.end)));
    finish(correct, sentence);
  }
  draw();
  return h("div", { class: "stack" }, line, bank, confirm);
}

function matchView(ex, finish) {
  const items = [0, 1].map((side) => shuffle(ex.pairs.map((pair, i) => ({ side, i, text: pair[side] }))));
  const links = new Map(); // índice da esquerda -> índice da direita
  let selected = null;

  const rightLang = ex.pairsLang === "pt" ? "pt-PT" : "en";
  const all = items.flat();
  for (const item of all)
    item.button = h("button", { type: "button", lang: item.side ? rightLang : "en", onclick: () => tap(item) });
  const confirm = h("button", { type: "button", class: "primary", onclick: answer }, "Confirmar");

  const partner = (item) =>
    item.side === 0 ? links.get(item.i) : [...links].filter(([, r]) => r === item.i).map(([l]) => l)[0];

  function unlink(item) {
    if (item.side === 0) links.delete(item.i);
    else for (const [l, r] of [...links]) if (r === item.i) links.delete(l);
  }
  function tap(item) {
    if (partner(item) !== undefined) { unlink(item); selected = item; }
    else if (selected && selected.side !== item.side) {
      const [left, right] = item.side ? [selected, item] : [item, selected];
      links.set(left.i, right.i);
      selected = null;
    } else selected = selected === item ? null : item;
    draw();
  }
  // O número de cada par segue a ordem da coluna da esquerda
  const numberOf = (item) => {
    const left = item.side === 0 ? item.i : partner(item);
    return items[0].findIndex((x) => x.i === left) + 1;
  };
  function draw() {
    for (const item of all) {
      const paired = partner(item) !== undefined;
      item.button.replaceChildren(item.text, ...(paired ? [h("span", { class: "badge" }, String(numberOf(item)))] : []));
      item.button.setAttribute("aria-pressed", String(selected === item));
      item.button.classList.toggle("paired", paired);
    }
    confirm.disabled = links.size < ex.pairs.length;
  }
  function answer() {
    selected = null;
    draw();
    for (const item of all) {
      const ok = partner(item) === item.i;
      item.button.disabled = true;
      item.button.classList.remove("paired");
      item.button.classList.add(ok ? "right" : "wrong");
      item.button.append(h("small", { "aria-label": ok ? "certo" : "errado" }, ok ? "✓" : "✕"));
    }
    confirm.remove();
    finish([...links].every(([l, r]) => l === r), [...links]);
  }
  draw();
  return h("div", { class: "stack" },
    h("div", { class: "match" }, items.map((side) => h("div", null, side.map((x) => x.button)))), confirm);
}

/* ---------- Correção ---------- */

function correctText(ex) {
  if (ex.type === "match") return ex.pairs.map(([a, b]) => h("span", { style: "display:block" }, `${a} = ${b}`));
  if (ex.type === "order") return ex.answers[0] + ex.end;
  // Escreve a frase completa, sem a pista entre parênteses
  if (ex.prompt.includes("___")) return ex.prompt.replace(/___(\s*\([^)]*\))?/, () => ex.answers[0]);
  return ex.answers[0];
}

function showFeedback(slot, ex, correct, given, standsFor) {
  const canDispute = !correct && ["gap", "order", "fix", "translate"].includes(ex.type);
  const dispute = canDispute && h("button", {
    type: "button", class: "center",
    onclick: () => {
      const result = session.results[ex.id];
      undo(ex.id, result.before, standsFor);
      record(ex.id, true, standsFor);
      delete state.notebook[ex.id];
      result.correct = true;
      state.disputed.push({ id: ex.id, given, day: today() });
      save();
      dispute.replaceWith(h("p", { role: "status" }, "Contada como certa. O caso ficou registado para rever o exercício."));
    }
  }, "A minha resposta também estava certa");

  const panel = h("section", { class: `feedback ${correct ? "ok" : "no"}`, role: "status" },
    h("h2", null, correct ? "✓ Certo" : "✕ Ainda não"),
    h("div", null, h("p", null, "Resposta correta:"), en("p", { class: "correct" }, correctText(ex))),
    h("p", { lang: LANG === "en" ? "en-GB" : null }, rich(ex.explanation[LANG])),
    continueButton("Continuar"),
    dispute);
  const help = app.querySelector(".help");
  if (help) help.open = false; // para a correção ficar logo a seguir à pergunta
  slot.replaceWith(panel);
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Espera que o teclado feche antes de mostrar a explicação
  setTimeout(() => {
    if (panel.isConnected) panel.scrollIntoView({ block: "nearest", behavior: smooth ? "smooth" : "auto" });
  }, 120);
}

/* ---------- Resumo ---------- */

// Junta ids por matéria: [{ key, entry, ids }]
function byTopic(ids) {
  const groups = new Map();
  for (const id of ids) {
    const entry = INDEX.get(id);
    if (!groups.has(entry.key)) groups.set(entry.key, { key: entry.key, entry, ids: [] });
    groups.get(entry.key).ids.push(id);
  }
  return [...groups.values()];
}

function renderSummary() {
  const { results, kind, sid } = session;
  const training = kind === "training";
  if (!training) {
    if (kind === "guided") {
      const done = state.sessions[sid];
      state.sessions[sid] = { count: (done ? done.count : 0) + 1, last: today() };
    }
    state.finished++;
    state.current = null;
    save();
  }
  session = null;

  const topics = byTopic(Object.keys(results)).map((t) => ({
    ...t,
    right: t.ids.filter((id) => results[id].correct).length,
    total: t.ids.length,
    due: Math.min(...t.ids.map((id) => state.items[id].due))
  }));
  const right = topics.reduce((sum, t) => sum + t.right, 0);
  const total = topics.reduce((sum, t) => sum + t.total, 0);

  const row = (t) => h("li", null,
    h("b", null, topicTitle(t.entry)), h("span", null, `${t.right} de ${t.total}`),
    h("span", { class: "muted" }, `${AREA_NAMES[t.entry.area]}. Volta ${whenText(t.due)}.`));
  const group = (title, list) => list.length > 0 && h("section", { class: "stack" }, h("h2", null, title), h("ul", { class: "results" }, list.map(row)));

  show(
    h("header", { class: "sign" }, h("h1", null, training ? "Treino terminado" : "Sessão terminada")),
    h("main", { class: "step page", tabindex: "-1" },
    warning(),
    total > 0 && h("p", { class: "score" }, h("strong", null, `${right} de ${total}`), "respostas certas"),
    group("Correu bem", topics.filter((t) => t.right / t.total >= 0.85)),
    group("A rever", topics.filter((t) => t.right / t.total < 0.85)),
    right < total && h("p", { class: "muted" }, "As perguntas falhadas estão no caderno de erros."),
    backupReminder(),
    h("button", { type: "button", class: "primary", onclick: training ? renderNotebook : renderHome },
      training ? "Voltar ao caderno" : "Voltar ao início")));
}

/* ---------- Ecrãs secundários ---------- */

function showPage(title, ...content) {
  show(
    h("header", { class: "sign" },
      h("button", { type: "button", class: "back", "aria-label": "Voltar ao início", onclick: renderHome }, "←"),
      h("h1", null, title)),
    h("main", { class: "step page", tabindex: "-1" }, warning(), content));
}

/* ---------- Instalar no ecrã inicial ---------- */

function renderInstall() {
  showPage("Instalar no ecrã inicial",
    h("p", null, "A app fica com um ícone próprio, abre em ecrã inteiro e o progresso fica mais protegido."),
    state.days.length > 0 && h("div", { class: "notice" },
      h("p", null, "No iPhone, a app instalada começa vazia. Guarda uma cópia do progresso antes e, depois de instalares, abre a app pelo ícone e repõe-na nas Definições."),
      h("button", { type: "button", class: "center", onclick: renderSettings }, "Ir para a cópia")),
    h("section", { class: "stack" },
      h("h2", null, "No iPhone"),
      h("ol", { class: "steps" },
        h("li", null, "Abre esta página no Safari."),
        h("li", null, "Toca em Partilhar, o quadrado com uma seta para cima."),
        h("li", null, "Escolhe \"Adicionar ao ecrã principal\" e confirma."))),
    h("section", { class: "stack" },
      h("h2", null, "No Android"),
      h("ol", { class: "steps" },
        h("li", null, "Abre esta página no Chrome."),
        h("li", null, "Toca no menu dos três pontos."),
        h("li", null, "Escolhe \"Adicionar ao ecrã principal\" ou \"Instalar aplicação\"."))));
}

/* ---------- Caderno de erros ---------- */

function itemText({ ex, word }) {
  if (word) return h("p", null, word.pt);
  if (ex.type === "order") return en("p", null, ex.tiles.join(" / "));
  if (ex.type === "match") return en("p", null, ex.pairs.map((p) => p[0]).join(", "));
  return h("p", { lang: ex.type === "translate" ? "pt-PT" : "en" }, ex.prompt.replace("___", "_____"));
}

function renderNotebook() {
  const ids = notebookIds();
  if (!ids.length) {
    return showPage("Caderno de erros",
      h("p", null, "Não tens exercícios por corrigir. Quando falhares uma pergunta, ela aparece aqui para a treinares."));
  }
  const ready = (list) => list.filter((id) => !rightToday(id));
  const groups = byTopic(ids);
  const status = (id) => (rightToday(id) ? "Certo hoje. Falta acertar noutro dia."
    : state.notebook[id].right.length ? "Falta acertar mais uma vez."
    : "Falta acertar em dois dias diferentes.");

  showPage("Caderno de erros",
    h("p", null, "Um exercício sai daqui depois de duas respostas certas em dias diferentes."),
    groups.length > 1 && ready(ids).length > 0 &&
      h("button", { type: "button", class: "primary", onclick: () => startTraining(ready(ids)) }, `Treinar todos (${ready(ids).length})`),
    groups.map((g) => h("section", { class: "stack" },
      h("div", null, h("h2", null, topicTitle(g.entry)), h("p", { class: "muted" }, `${AREA_NAMES[g.entry.area]} ${g.entry.level}`)),
      ready(g.ids).length
        ? h("button", { type: "button", class: groups.length > 1 ? "center" : "primary", onclick: () => startTraining(ready(g.ids)) }, `Treinar só estes (${ready(g.ids).length})`)
        : h("p", null, "Já acertaste em todos hoje. Volta amanhã."),
      h("ul", { class: "errors" }, g.ids.map((id) => h("li", null, itemText(INDEX.get(id)), h("p", { class: "muted" }, status(id))))))));
}

/* ---------- Progresso ---------- */

const STATE_CLASS = { Fraco: "weak", "A melhorar": "mid", Forte: "strong" };

function topicState(answers) {
  if (answers.length < 5) return "Por ver";
  const share = answers.reduce((a, b) => a + b, 0) / answers.length;
  return share < 0.6 ? "Fraco" : share < 0.85 ? "A melhorar" : "Forte";
}

function monthCalendar() {
  const day = today();
  const date = new Date(day * DAY);
  const first = day - date.getUTCDate() + 1;
  const length = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  const offset = (new Date(first * DAY).getUTCDay() + 6) % 7; // a semana começa à segunda
  const trained = new Set(state.days);
  const count = state.days.filter((d) => d >= first && d < first + length).length;
  const cells = Array.from({ length }, (_, i) => {
    const d = first + i;
    return h("li", {
      class: [trained.has(d) && "trained", d === day && "today"].filter(Boolean).join(" ") || null,
      style: i === 0 && `grid-column-start:${offset + 1}`,
      "aria-label": trained.has(d) ? `${i + 1}, com treino` : null
    }, String(i + 1));
  });
  return h("section", { class: "stack" },
    h("div", null,
      h("h2", null, "Dias de treino"),
      h("p", { class: "muted" }, `${plural(count, "dia", "dias")} em ${formatDay(day, { month: "long" })}, ${state.days.length} no total.`)),
    h("div", null,
      h("div", { class: "week", "aria-hidden": "true" }, ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"].map((d) => h("span", null, d))),
      h("ol", { class: "month" }, cells)));
}

function renderProgress() {
  const topics = byTopic([...INDEX.keys()]);
  const row = (t) => {
    const answers = state.history[t.key] || [];
    const right = answers.filter(Boolean).length;
    const label = topicState(answers);
    return h("li", null,
      h("b", null, topicTitle(t.entry)), h("span", { class: `state ${STATE_CLASS[label] || ""}` }, label),
      h("span", { class: "muted" }, label === "Por ver"
        ? `${plural(answers.length, "resposta", "respostas")}. São precisas 5 para avaliar.`
        : `${right} certas nas últimas ${answers.length}.`),
      h("span", { class: "ticks", "aria-hidden": "true" }, answers.map((a) => h("i", { class: a ? "hit" : null }))));
  };
  showPage("Progresso",
    monthCalendar(),
    LEVELS.filter(hasSessions).flatMap((level) => Object.keys(AREA_NAMES).map((area) =>
      h("section", { class: "stack" },
        h("h2", null, `${AREA_NAMES[area]} ${level}`),
        h("ul", { class: "results" }, topics.filter((t) => t.entry.level === level && t.entry.area === area).map(row))))));
}

/* ---------- Teste de nível ---------- */

const testQuestions = () => CONTENT_LIST.flatMap((c) => c.test.map((q) => ({ ...q, level: c.level })));

function renderTestIntro() {
  showPage("Teste de nível",
    h("p", null, `São ${testQuestions().length} perguntas de gramática e vocabulário, metade de A2 e metade de B1. No fim, a app sugere um nível e diz-te o que reforçar.`),
    h("p", null, "É só uma orientação, não uma classificação oficial. O teste não conta para o progresso e, se saíres a meio, recomeça do início."),
    h("button", { type: "button", class: "primary", onclick: () => renderTest(testQuestions(), 0, []) }, "Começar o teste"));
}

function renderTest(questions, index, wrong) {
  const q = questions[index];
  if (!q) return renderTestResult(questions, wrong);
  let answer = null;
  const buttons = shuffle(q.options).map((option) => en("button", {
    type: "button", "aria-pressed": "false",
    onclick: (e) => {
      answer = option;
      for (const b of buttons) b.setAttribute("aria-pressed", String(b === e.currentTarget));
      next.disabled = false;
    }
  }, option));
  const next = h("button", {
    type: "button", class: "primary", disabled: true,
    onclick: () => renderTest(questions, index + 1, answer === q.answers[0] ? wrong : [...wrong, q])
  }, index + 1 < questions.length ? "Seguinte" : "Ver o resultado");
  show(
    trackBar({
      stops: 1, at: index / questions.length, value: index, max: questions.length,
      where: `Pergunta ${index + 1} de ${questions.length}`, label: "Progresso do teste", onexit: renderHome
    }),
    h("main", { class: "step", tabindex: "-1" },
      h("h1", { class: "instruction" }, "Escolhe a opção certa."),
      en("p", { class: "question" }, withGap(q.prompt, h("span", { class: "blank", role: "img", "aria-label": "espaço" }))),
      h("div", { class: "options" }, buttons),
      next));
}

function renderTestResult(questions, wrong) {
  const right = (level) => questions.filter((q) => q.level === level && !wrong.includes(q)).length;
  const total = (level) => questions.filter((q) => q.level === level).length;
  // B1 só com o A2 seguro e pelo menos metade das perguntas de B1
  const suggested = right("A2") >= 8 && right("B1") >= 5 ? "B1" : "A2";
  const ready = hasSessions(suggested);
  const title = (q) => levelData(q.level).topics[q.area].find((t) => t.id === q.topic).title[LANG];

  showPage("Resultado do teste",
    h("section", { class: "stack" },
      h("p", { class: "score" }, "Sugerimos o nível", h("strong", null, suggested)),
      h("p", null, `Acertaste ${right("A2")} de ${total("A2")} perguntas de A2 e ${right("B1")} de ${total("B1")} de B1.`),
      h("p", { class: "muted" }, "É uma orientação, não uma classificação oficial. Podes escolher outro nível.")),
    wrong.length > 0 && h("section", { class: "stack" },
      h("h2", null, "Matérias a reforçar"),
      h("ul", { class: "results" }, wrong.map((q) => h("li", null, h("b", null, title(q)), h("span", { class: "muted" }, q.level))))),
    h("div", { class: "stack" },
      ready
        ? h("button", { type: "button", class: "primary", onclick: () => { state.level = suggested; save(); renderHome(); } }, `Usar o nível ${suggested}`)
        : h("p", null, `O nível ${suggested} ainda não tem sessões. Até lá, podes consolidar o ${state.level}.`),
      !(ready && suggested === state.level) &&
        h("button", { type: "button", class: ready ? "center" : "primary", onclick: renderHome }, `Continuar com o ${state.level}`)));
}

/* ---------- Definições ---------- */

async function saveBackup(report) {
  const copy = { ...state, backupAt: state.finished };
  const date = new Date(today() * DAY).toISOString().slice(0, 10);
  const file = new File([JSON.stringify(copy)], `professor-de-ingles-${date}.json`, { type: "application/json" });
  const done = () => { state.backupAt = state.finished; save(); };

  // No telemóvel, a folha de partilha permite escolher onde guardar
  if (window.matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      done();
      return report("Cópia guardada no sítio que escolheste.");
    } catch (error) {
      if (error.name === "AbortError") return report("Não guardaste a cópia.");
    }
  }
  const url = URL.createObjectURL(file);
  const link = h("a", { href: url, download: file.name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  done();
  report(`Cópia criada: ${file.name}. Procura-a nas transferências.`);
}

function renderSettings() {
  const message = h("p", { role: "status" });
  const report = (text) => { message.textContent = text; };
  const question = h("div");
  const picker = h("input", { type: "file", accept: ".json,application/json", class: "hidden", "aria-label": "Ficheiro da cópia", onchange: choose });

  async function choose() {
    const file = picker.files[0];
    picker.value = "";
    if (!file) return;
    report("");
    question.replaceChildren();
    let restored;
    try {
      restored = parseState(await file.text());
    } catch {
      return report("Este ficheiro não é uma cópia desta app. O teu progresso não mudou.");
    }
    const last = restored.days[restored.days.length - 1];
    question.replaceChildren(h("div", { class: "notice" },
      h("h2", null, "Repor esta cópia?"),
      h("p", null, `Tem ${plural(restored.days.length, "dia", "dias")} de treino${last ? `, o último a ${formatDay(last, { day: "numeric", month: "long", year: "numeric" })}` : ""}. O progresso que está agora neste telemóvel será substituído.`),
      h("button", { type: "button", class: "primary", onclick: () => {
        state = restored;
        storeWarning = "";
        save();
        applySettings();
        renderSettings(); // para as escolhas mostrarem as definições repostas
        const backup = document.querySelector(".backup");
        backup.scrollIntoView();
        backup.querySelector("[role=status]").textContent = storeWarning || "Cópia reposta.";
      } }, "Repor a cópia"),
      h("button", { type: "button", class: "center", onclick: () => { question.replaceChildren(); report("O teu progresso não mudou."); } }, "Cancelar")));
  }

  const set = (name) => (value) => { state.settings[name] = value; save(); applySettings(); };

  const erase = h("div");
  const erased = h("p", { role: "status" });
  const askErase = () => {
    erased.textContent = "";
    erase.replaceChildren(h("div", { class: "notice" },
      h("h2", null, "Apagar todo o progresso?"),
      h("p", null, "Apaga as respostas, o caderno de erros, os dias de treino e a sessão a meio. Só podes recuperá-los se tiveres uma cópia. As definições mantêm-se."),
      h("button", { type: "button", class: "danger", onclick: () => {
        const { level, settings } = state;
        state = { ...emptyState(), level, settings };
        storeWarning = "";
        try { localStorage.removeItem(`${STORE_KEY}-ilegivel`); } catch { /* sem acesso */ }
        save();
        erase.replaceChildren();
        erased.textContent = storeWarning || "Progresso apagado.";
      } }, "Apagar tudo"),
      h("button", { type: "button", class: "center", onclick: () => erase.replaceChildren() }, "Cancelar")));
  };

  showPage("Definições",
    h("section", { class: "stack" },
      h("h2", null, "Língua das explicações"),
      segmented("Língua das explicações", [["pt", "Português"], ["en", "Inglês"]], state.settings.lang, set("lang"))),
    h("section", { class: "stack" },
      h("h2", null, "Tema"),
      segmented("Tema", [["auto", "Automático"], ["light", "Claro"], ["dark", "Escuro"]], state.settings.theme, set("theme"))),
    h("section", { class: "stack backup" },
      h("h2", null, "Cópia do progresso"),
      h("p", null, "O progresso fica só neste telemóvel e o browser pode apagá-lo. Guarda uma cópia de vez em quando. Também serve para passar o progresso para outro telemóvel."),
      h("button", { type: "button", class: "primary", onclick: () => saveBackup(report) }, "Guardar cópia"),
      h("button", { type: "button", class: "center", onclick: () => picker.click() }, "Repor cópia"),
      picker, question, message),
    h("section", { class: "stack" },
      h("h2", null, "Apagar o progresso"),
      h("button", { type: "button", class: "center", onclick: askErase }, "Apagar todo o progresso"),
      erase, erased));
}

renderHome();
Updates.check();
