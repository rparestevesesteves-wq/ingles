// Verifica o conteúdo das sessões. Usar: node tools/check-content.js
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "content");
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".js"))) require(path.join(dir, file));

const errors = [];
const ids = new Set();
const fail = (where, message) => errors.push(`${where}: ${message}`);

// Igual à função normalise() de app.js
const normalise = (text) =>
  text.toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, " ").trim().replace(/[\s.!?]+$/, "");

const hasText = (value) => typeof value === "string" && value.trim() !== "";

function checkId(id, where) {
  if (!hasText(id)) return fail(where, "falta o id");
  if (ids.has(id)) fail(id, "id repetido");
  ids.add(id);
}

function checkBilingual(value, where, field) {
  for (const lang of ["pt", "en"]) {
    if (!value || !hasText(value[lang])) fail(where, `falta ${field}.${lang}`);
    else if ((value[lang].match(/\*/g) || []).length % 2) fail(where, `asterisco por fechar em ${field}.${lang}`);
  }
}

function checkExercise(ex, level, area, topic) {
  const id = ex.id || "(sem id)";
  checkId(ex.id, `${level} ${area}`);
  if (ex.level !== level) fail(id, `nível devia ser ${level}`);
  if (ex.area !== area) fail(id, `área devia ser ${area}`);
  if (ex.topic !== topic) fail(id, `matéria devia ser ${topic}`);
  checkBilingual(ex.explanation, id, "explanation");
  if (ex.hint) checkBilingual(ex.hint, id, "hint");

  if (ex.type === "match") {
    const pairs = ex.pairs || [];
    if (!["pt", "en"].includes(ex.pairsLang)) fail(id, "pairsLang deve ser pt ou en (língua da coluna da direita)");
    if (pairs.length < 3) fail(id, "precisa de pelo menos 3 pares");
    if (new Set(pairs.map((p) => p[0])).size !== pairs.length || new Set(pairs.map((p) => p[1])).size !== pairs.length)
      fail(id, "há elementos repetidos nos pares");
    return;
  }

  const answers = ex.answers || [];
  if (!answers.length || !answers.every(hasText)) return fail(id, "faltam respostas");
  const accepted = answers.map(normalise);
  if (new Set(accepted).size !== accepted.length) fail(id, "respostas aceites repetidas");
  if (ex.type !== "order" && !hasText(ex.prompt)) return fail(id, "falta a pergunta");
  const gaps = ((ex.prompt || "").match(/___/g) || []).length;

  switch (ex.type) {
    case "choice":
      if (!ex.options || ex.options.length < 3 || ex.options.length > 4) return fail(id, "precisa de 3 ou 4 opções");
      if (new Set(ex.options.map(normalise)).size !== ex.options.length) fail(id, "opções repetidas");
      if (answers.length !== 1) fail(id, "deve ter uma só resposta certa");
      if (!ex.options.includes(answers[0])) fail(id, "a resposta não existe nas opções");
      if (gaps > 1) fail(id, "só pode ter um espaço");
      break;
    case "gap":
      if (gaps !== 1) fail(id, "deve ter exatamente um espaço ___");
      break;
    case "order": {
      const key = (words) => words.map(normalise).sort().join("|");
      for (const a of answers)
        if (key(a.split(" ")) !== key(ex.tiles || [])) fail(id, `as palavras não formam "${a}"`);
      break;
    }
    case "fix":
      if (accepted.includes(normalise(ex.prompt))) fail(id, "a frase com erro está na lista de respostas certas");
      break;
    case "translate":
      break;
    default:
      fail(id, `tipo desconhecido: ${ex.type}`);
  }
}

let sessions = 0;
for (const { level, sessions: list, topics, test } of globalThis.CONTENT) {
  for (const area of ["grammar", "vocabulary"]) {
    const known = topics[area].map((t) => t.id);
    if (new Set(known).size !== known.length) fail(level, `matérias repetidas em ${area}`);
    topics[area].forEach((t) => checkBilingual(t.title, `${level} ${t.id}`, "title"));
    for (const s of list) {
      const topic = topics[area].find((t) => t.id === s[area].topic);
      if (!topic) fail(s.id, `a matéria ${s[area].topic} não está na lista do nível`);
      else if (topic.title.pt !== s[area].title.pt || topic.title.en !== s[area].title.en) fail(s.id, `título diferente do da lista: ${s[area].topic}`);
    }
  }
  if (test.length !== 10) fail(level, "o teste de nível precisa de 10 perguntas");
  for (const t of test) {
    checkId(t.id, `${level} teste`);
    if (!topics[t.area] || !topics[t.area].some((x) => x.id === t.topic)) fail(t.id, "matéria desconhecida");
    if (t.prompt.split("___").length !== 2) fail(t.id, "deve ter um espaço ___");
    if (t.options.length < 3 || t.options.length > 4 || new Set(t.options).size !== t.options.length) fail(t.id, "opções erradas");
    if (t.answers.length !== 1 || !t.options.includes(t.answers[0])) fail(t.id, "a resposta não existe nas opções");
  }
  for (const s of list) {
    sessions++;
    checkId(s.id, `${level} sessão`);
    checkBilingual(s.title, s.id, "title");

    const { grammar: g, vocabulary: v } = s;
    if (!g || !v) { fail(s.id, "falta uma das áreas"); continue; }
    for (const part of [g, v]) checkBilingual(part.title, s.id, "title");

    g.lesson.points.forEach((p, i) => checkBilingual(p, s.id, `points[${i}]`));
    const examples = g.lesson.examples;
    if (examples.length < 3 || examples.length > 4) fail(s.id, "a explicação precisa de 3 ou 4 exemplos");
    examples.forEach((e, i) => {
      if (!hasText(e.en) || !hasText(e.pt)) fail(s.id, `exemplo ${i + 1} incompleto`);
      checkBilingual(e.note, s.id, `examples[${i}].note`);
    });
    if (g.exercises.length < 20) fail(s.id, `só tem ${g.exercises.length} exercícios de gramática (mínimo 20)`);
    if (new Set(g.exercises.map((e) => e.type)).size < 4) fail(s.id, "a gramática precisa de 4 tipos de exercício");
    g.exercises.forEach((e) => checkExercise(e, level, "grammar", g.topic));

    if (v.words.length < 10) fail(s.id, `só tem ${v.words.length} palavras (mínimo 10)`);
    for (const w of v.words) {
      checkId(w.id, s.id);
      for (const f of ["en", "pt", "example", "examplePt"]) if (!hasText(w[f])) fail(w.id, `falta ${f}`);
    }
    if (v.exercises.length < 12) fail(s.id, `só tem ${v.exercises.length} exercícios de vocabulário (mínimo 12)`);
    v.exercises.forEach((e) => checkExercise(e, level, "vocabulary", v.topic));
  }
}

if (errors.length) {
  console.error(`${errors.length} problema(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`Conteúdo sem erros. Sessões: ${sessions}. Identificadores: ${ids.size}.`);
