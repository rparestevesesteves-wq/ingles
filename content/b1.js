// Conteúdo do nível B1. Ainda sem sessões: enquanto a lista estiver vazia,
// a app mostra o nível como "em breve".

globalThis.CONTENT = globalThis.CONTENT || [];

globalThis.CONTENT.push({
  level: "B1",
  // Todas as matérias do nível. As que ainda não têm exercícios aparecem como "em breve".
  topics: {
    grammar: [
      { id: "present-perfect-past-simple", title: { pt: "Present perfect e past simple", en: "Present perfect and past simple" } },
      { id: "used-to", title: { pt: "used to", en: "used to" } },
      { id: "was-going-to", title: { pt: "was/were going to", en: "was/were going to" } },
      { id: "might-ought-to", title: { pt: "might e ought to", en: "might and ought to" } },
      { id: "conditionals-0-1", title: { pt: "Condicionais 0 e 1, unless", en: "Zero and first conditionals, unless" } },
      { id: "conditional-2", title: { pt: "Condicional 2", en: "Second conditional" } },
      { id: "as-too-enough", title: { pt: "as...as, too...to, enough to", en: "as...as, too...to, enough to" } },
      { id: "passive-modals", title: { pt: "Passiva, incluindo com modais", en: "The passive, including modals" } },
      { id: "have-something-done", title: { pt: "have/get something done", en: "have/get something done" } },
      { id: "reported-speech", title: { pt: "Discurso indireto", en: "Reported speech" } },
      { id: "indirect-questions", title: { pt: "Perguntas indiretas", en: "Indirect questions" } },
      { id: "verb-object-infinitive", title: { pt: "Verbo + objeto + infinitivo", en: "Verb + object + infinitive" } },
      { id: "two-objects", title: { pt: "Verbos com dois objetos: give, send, show", en: "Verbs with two objects: give, send, show" } },
      { id: "phrasal-verbs", title: { pt: "Phrasal verbs e verbos com preposição", en: "Phrasal and prepositional verbs" } },
      { id: "noun-adjective-prepositions", title: { pt: "Preposições depois de nomes e adjetivos", en: "Prepositions after nouns and adjectives" } },
      { id: "so-nor", title: { pt: "so do I, nor do I", en: "so do I, nor do I" } },
      { id: "reflexive-pronouns", title: { pt: "Pronomes reflexos", en: "Reflexive pronouns" } },
      { id: "connectors", title: { pt: "Ligações: although, while, so that", en: "Connectors: although, while, so that" } }
    ],
    vocabulary: [
      { id: "clothes", title: { pt: "Roupa", en: "Clothes" } },
      { id: "daily-life", title: { pt: "Dia a dia", en: "Daily life" } },
      { id: "entertainment-media", title: { pt: "Entretenimento e media", en: "Entertainment and media" } },
      { id: "food-drink", title: { pt: "Comida e bebida", en: "Food and drink" } },
      { id: "health-exercise", title: { pt: "Saúde e exercício", en: "Health and exercise" } },
      { id: "hobbies", title: { pt: "Passatempos", en: "Hobbies" } },
      { id: "house-home", title: { pt: "Casa", en: "House and home" } },
      { id: "languages", title: { pt: "Línguas", en: "Languages" } },
      { id: "people", title: { pt: "Pessoas", en: "People" } },
      { id: "feelings-opinions", title: { pt: "Sentimentos e opiniões", en: "Feelings and opinions" } },
      { id: "personal-identification", title: { pt: "Identificação pessoal", en: "Personal identification" } },
      { id: "places-buildings", title: { pt: "Lugares e edifícios", en: "Places and buildings" } },
      { id: "services", title: { pt: "Serviços", en: "Services" } },
      { id: "shopping", title: { pt: "Compras", en: "Shopping" } },
      { id: "social-interaction", title: { pt: "Interação social", en: "Social interaction" } },
      { id: "sport", title: { pt: "Desporto", en: "Sport" } },
      { id: "nature", title: { pt: "Natureza", en: "Nature" } },
      { id: "transport", title: { pt: "Transportes", en: "Transport" } },
      { id: "travel-holidays", title: { pt: "Viagens e férias", en: "Travel and holidays" } },
      { id: "weather", title: { pt: "Tempo", en: "Weather" } },
      { id: "education", title: { pt: "Educação", en: "Education" } },
      { id: "environment", title: { pt: "Ambiente", en: "The environment" } },
      { id: "free-time", title: { pt: "Tempos livres", en: "Free time" } },
      { id: "relationships", title: { pt: "Relações com os outros", en: "Relationships" } }
    ]
  },
  // Metade das perguntas do teste de nível. Não contam para o progresso.
  test: [
    {
      id: "test-b1-01", area: "grammar", topic: "present-perfect-past-simple",
      prompt: "I ___ Anna since we were at school.",
      options: ["know", "knew", "am knowing", "have known"],
      answers: ["have known"]
    },
    {
      id: "test-b1-02", area: "grammar", topic: "used-to",
      prompt: "There ___ a cinema here, but it closed ten years ago.",
      options: ["is used to be", "was used to be", "used to be", "use to be"],
      answers: ["used to be"]
    },
    {
      id: "test-b1-03", area: "vocabulary", topic: "environment",
      prompt: "We should ___ these bottles instead of throwing them away.",
      options: ["destroy", "recycle", "waste", "pollute"],
      answers: ["recycle"]
    },
    {
      id: "test-b1-04", area: "grammar", topic: "conditionals-0-1",
      prompt: "You won't pass the exam ___ you study more.",
      options: ["unless", "if", "because", "so"],
      answers: ["unless"]
    },
    {
      id: "test-b1-05", area: "vocabulary", topic: "relationships",
      prompt: "My sister and I don't always agree, but we ___ well.",
      options: ["get up", "get off", "get over", "get on"],
      answers: ["get on"]
    },
    {
      id: "test-b1-06", area: "grammar", topic: "conditional-2",
      prompt: "If I ___ more time, I'd learn to play the piano.",
      options: ["would have", "will have", "had", "have"],
      answers: ["had"]
    },
    {
      id: "test-b1-07", area: "vocabulary", topic: "feelings-opinions",
      prompt: "I was really ___ when I forgot her name in front of everyone.",
      options: ["relaxed", "embarrassed", "embarrassing", "proud"],
      answers: ["embarrassed"]
    },
    {
      id: "test-b1-08", area: "grammar", topic: "reported-speech",
      prompt: "She asked me where ___.",
      options: ["I lived", "did I live", "do I live", "I living"],
      answers: ["I lived"]
    },
    {
      id: "test-b1-09", area: "vocabulary", topic: "education",
      prompt: "He ___ the exam in May, so he has to take it again.",
      options: ["passed", "lost", "studied", "failed"],
      answers: ["failed"]
    },
    {
      id: "test-b1-10", area: "grammar", topic: "passive-modals",
      prompt: "This form must ___ in black ink.",
      options: ["be completing", "completed", "be completed", "complete"],
      answers: ["be completed"]
    }
  ],
  sessions: [
    {
      id: "b1-1",
      title: { pt: "Pessoas e o que já viveste", en: "People and past experiences" },
      grammar: {
        topic: "present-perfect-past-simple",
        title: { pt: "Present perfect e past simple", en: "Present perfect and past simple" },
        lesson: {
          points: [
            {
              pt: "O past simple fala de um momento terminado, dito ou subentendido: *I met her in May*. Usa-o com *yesterday, last year, ago, when I was a child* e com pessoas que já morreram.",
              en: "The past simple is for a finished time, said or understood: *I met her in May*. Use it with *yesterday, last year, ago, when I was a child* and for people who are no longer alive."
            },
            {
              pt: "O present perfect liga o passado ao presente: experiências sem data (*I've met her before*), resultados que importam agora (*I've lost my keys*) e situações que continuam (*I've known her for years*).",
              en: "The present perfect connects the past with now: experiences without a date (*I've met her before*), results that matter now (*I've lost my keys*) and situations that continue (*I've known her for years*)."
            },
            {
              pt: "Numa conversa, começa-se muitas vezes com o present perfect e passa-se ao past simple para dar pormenores: *Have you been to Berlin? Yes, I went in 2021*.",
              en: "In conversation, we often start with the present perfect and change to the past simple for details: *Have you been to Berlin? Yes, I went in 2021*."
            }
          ],
          examples: [
            {
              en: "I've read three of her books.",
              pt: "Li três livros dela.",
              note: { pt: "Até agora, sem dizer quando.", en: "Up to now, without saying when." }
            },
            {
              en: "I read the first one at school.",
              pt: "Li o primeiro na escola.",
              note: { pt: "Um momento terminado.", en: "A finished time." }
            },
            {
              en: "They've been friends since 2010.",
              pt: "São amigos desde 2010.",
              note: { pt: "Continua verdade: em português usamos o presente.", en: "It is still true now." }
            },
            {
              en: "He lived in Goa for a year.",
              pt: "Ele viveu em Goa durante um ano.",
              note: { pt: "Já não vive lá.", en: "He doesn't live there now." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-present-perfect-past-simple-001",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "choice",
            prompt: "I can't open the door. I ___ my keys.",
            options: ["have lost", "lose", "am losing", "have lose"],
            answers: ["have lost"],
            explanation: {
              pt: "O que importa é o resultado agora: a pessoa está sem chaves. Usa-se *have* + particípio: *have lost*.",
              en: "The result now is what matters: the person has no keys. We use *have* + participle: *have lost*."
            }
          },
          {
            id: "b1-present-perfect-past-simple-002",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "gap",
            prompt: "When ___ (you / meet) your best friend?",
            answers: ["did you meet"],
            explanation: {
              pt: "*When* pergunta por um momento do passado, por isso pede o past simple: *did you meet*.",
              en: "*When* asks about a moment in the past, so it needs the past simple: *did you meet*."
            }
          },
          {
            id: "b1-present-perfect-past-simple-003",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "choice",
            prompt: "We ___ to Greece three times so far, and we want to go again.",
            options: ["were", "are going", "have be", "have been"],
            answers: ["have been"],
            explanation: {
              pt: "*So far* significa \"até agora\", por isso usa-se o present perfect.",
              en: "*So far* means up to now, so we use the present perfect."
            }
          },
          {
            id: "b1-present-perfect-past-simple-004",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "fix",
            prompt: "I've finished university in 2018.",
            answers: ["I finished university in 2018."],
            explanation: {
              pt: "*In 2018* é um momento terminado. Com uma data usa-se o past simple.",
              en: "*In 2018* is a finished time. With a date we use the past simple."
            }
          },
          {
            id: "b1-present-perfect-past-simple-005",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "gap",
            prompt: "She ___ (work) here since 2019, and she still loves it.",
            answers: ["has worked", "has been working", "'s worked", "'s been working"],
            explanation: {
              pt: "Começou em 2019 e continua: *has worked*. *Since* indica o início.",
              en: "It started in 2019 and continues: *has worked*. *Since* gives the starting point."
            }
          },
          {
            id: "b1-present-perfect-past-simple-006",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "order",
            tiles: ["have", "you", "spoken", "to", "your", "manager", "today"],
            end: "?",
            answers: ["Have you spoken to your manager today", "Have you today spoken to your manager"],
            explanation: {
              pt: "*Today* ainda não acabou, por isso usa-se o present perfect: *Have you spoken*.",
              en: "*Today* isn't finished, so we use the present perfect: *Have you spoken*."
            }
          },
          {
            id: "b1-present-perfect-past-simple-007",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "choice",
            prompt: "Shakespeare ___ more than thirty plays.",
            options: ["has wrote", "writes", "wrote", "has written"],
            answers: ["wrote"],
            explanation: {
              pt: "Shakespeare já morreu, por isso não pode escrever mais. É um período terminado: past simple.",
              en: "Shakespeare is no longer alive, so the period is finished and we use the past simple."
            }
          },
          {
            id: "b1-present-perfect-past-simple-008",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "gap",
            prompt: "This is the best book I ___ (ever / read).",
            answers: ["have ever read", "'ve ever read", "I've ever read", "I have ever read"],
            explanation: {
              pt: "Depois de um superlativo usa-se o present perfect com *ever*: em toda a vida, até agora.",
              en: "After a superlative we use the present perfect with *ever*: in my life up to now."
            }
          },
          {
            id: "b1-present-perfect-past-simple-009",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "fix",
            prompt: "How long do you know Martin?",
            answers: ["How long have you known Martin?"],
            explanation: {
              pt: "A amizade começou no passado e continua, por isso é *have you known*, e não o presente.",
              en: "The friendship started in the past and continues, so we say *have you known*, not the present."
            }
          },
          {
            id: "b1-present-perfect-past-simple-010",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "choice",
            prompt: "I ___ him since the party last week.",
            options: ["am not seeing", "haven't seen", "didn't see", "don't see"],
            answers: ["haven't seen"],
            explanation: {
              pt: "*Since* vai desse momento até agora, por isso pede o present perfect.",
              en: "*Since* covers the time from then until now, so it needs the present perfect."
            }
          },
          {
            id: "b1-present-perfect-past-simple-011",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "gap",
            prompt: "Nadia ___ (leave) the office ten minutes ago.",
            answers: ["left"],
            explanation: {
              pt: "*Ago* indica sempre um momento terminado: past simple. *Leave* é irregular: *left*.",
              en: "*Ago* always shows a finished time: past simple. *Leave* is irregular: *left*."
            }
          },
          {
            id: "b1-present-perfect-past-simple-012",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "order",
            tiles: ["they", "have", "been", "married", "for", "twenty", "years"],
            end: ".",
            answers: ["They have been married for twenty years"],
            explanation: {
              pt: "Continuam casados: *have been* + *for* + duração.",
              en: "They are still married: *have been* + *for* + length of time."
            }
          },
          {
            id: "b1-present-perfect-past-simple-013",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "translate",
            prompt: "Conheço-a há cinco anos.",
            answers: [
              "I have known her for five years.",
              "I have known her for 5 years.",
              "I've known her for five years.",
              "I've known her for 5 years."
            ],
            explanation: {
              pt: "Em português usamos o presente, mas em inglês é *I have known*, porque começou no passado e continua.",
              en: "It started in the past and continues now, so we use *I have known*, not *I know*."
            }
          },
          {
            id: "b1-present-perfect-past-simple-014",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "choice",
            prompt: "\"Have you ever been to Berlin?\" \"Yes, I ___ there in 2021.\"",
            options: ["went", "have been", "have gone", "go"],
            answers: ["went"],
            explanation: {
              pt: "A pergunta é sobre a experiência, mas a resposta dá a data, por isso muda para o past simple.",
              en: "The question is about experience, but the answer gives a date, so it changes to the past simple."
            }
          },
          {
            id: "b1-present-perfect-past-simple-015",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "gap",
            prompt: "It's only ten o'clock and I ___ (already / drink) three coffees.",
            answers: ["have already drunk", "'ve already drunk", "I've already drunk", "I have already drunk"],
            explanation: {
              pt: "É o que aconteceu até agora: *have* + *already* + particípio *drunk*.",
              en: "It is what has happened up to now: *have* + *already* + the participle *drunk*."
            }
          },
          {
            id: "b1-present-perfect-past-simple-016",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "fix",
            prompt: "Did you ever tried to learn the guitar?",
            answers: ["Have you ever tried to learn the guitar?", "Did you ever try to learn the guitar?"],
            explanation: {
              pt: "Para experiências usa-se *Have you ever* + particípio. Depois de *did*, o verbo nunca leva -ed.",
              en: "For experiences we use *Have you ever* + participle. After *did*, the verb never takes -ed."
            }
          },
          {
            id: "b1-present-perfect-past-simple-017",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "choice",
            prompt: "My grandfather ___ in Angola for ten years before he moved to Lisbon.",
            options: ["has lived", "lives", "has been living", "lived"],
            answers: ["lived"],
            explanation: {
              pt: "Ele já não vive em Angola, por isso é um período terminado: past simple, mesmo com *for*.",
              en: "He doesn't live in Angola now, so the period is finished: past simple, even with *for*."
            }
          },
          {
            id: "b1-present-perfect-past-simple-018",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "gap",
            prompt: "We ___ (not / hear) from Ines since Monday.",
            answers: ["haven't heard", "have not heard"],
            explanation: {
              pt: "*Since Monday* vai até agora: *haven't heard*. O particípio de *hear* é *heard*.",
              en: "*Since Monday* continues until now: *haven't heard*. The participle of *hear* is *heard*."
            }
          },
          {
            id: "b1-present-perfect-past-simple-019",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "order",
            tiles: ["she", "started", "her", "new", "job", "last", "month"],
            end: ".",
            answers: ["She started her new job last month", "Last month she started her new job"],
            explanation: {
              pt: "*Last month* já terminou, por isso é past simple: *started*.",
              en: "*Last month* is finished, so we use the past simple: *started*."
            }
          },
          {
            id: "b1-present-perfect-past-simple-020",
            level: "B1",
            area: "grammar",
            topic: "present-perfect-past-simple",
            type: "translate",
            prompt: "Já viste este filme?",
            answers: [
              "Have you seen this film?",
              "Have you seen this film yet?",
              "Have you seen this film before?",
              "Have you seen this film already?",
              "Have you seen this movie?",
              "Have you seen this movie yet?",
              "Have you seen this movie before?",
              "Have you seen this movie already?",
              "Have you watched this film?",
              "Have you watched this film yet?",
              "Have you watched this film before?",
              "Have you watched this film already?",
              "Have you watched this movie?",
              "Have you watched this movie yet?",
              "Have you watched this movie before?",
              "Have you watched this movie already?",
              "Have you already seen this film?",
              "Have you already seen this film yet?",
              "Have you already seen this film before?",
              "Have you already seen this film already?",
              "Have you already seen this movie?",
              "Have you already seen this movie yet?",
              "Have you already seen this movie before?",
              "Have you already seen this movie already?",
              "Have you already watched this film?",
              "Have you already watched this film yet?",
              "Have you already watched this film before?",
              "Have you already watched this film already?",
              "Have you already watched this movie?",
              "Have you already watched this movie yet?",
              "Have you already watched this movie before?",
              "Have you already watched this movie already?",
              "Have you ever seen this film?",
              "Have you ever seen this film yet?",
              "Have you ever seen this film before?",
              "Have you ever seen this film already?",
              "Have you ever seen this movie?",
              "Have you ever seen this movie yet?",
              "Have you ever seen this movie before?",
              "Have you ever seen this movie already?",
              "Have you ever watched this film?",
              "Have you ever watched this film yet?",
              "Have you ever watched this film before?",
              "Have you ever watched this film already?",
              "Have you ever watched this movie?",
              "Have you ever watched this movie yet?",
              "Have you ever watched this movie before?",
              "Have you ever watched this movie already?"
            ],
            explanation: {
              pt: "Pergunta-se por uma experiência, sem data: *Have you seen*. Também podes acrescentar *yet* ou *already*.",
              en: "We are asking about an experience, without a date: *Have you seen*. You can also add *yet* or *already*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "feelings-opinions",
        title: { pt: "Sentimentos e opiniões", en: "Feelings and opinions" },
        words: [
          {
            id: "b1-word-embarrassed",
            en: "embarrassed",
            pt: "envergonhado",
            example: "I was embarrassed because I forgot his name.",
            examplePt: "Fiquei envergonhado porque me esqueci do nome dele."
          },
          {
            id: "b1-word-disappointed",
            en: "disappointed",
            pt: "desiludido",
            example: "We were disappointed with the hotel.",
            examplePt: "Ficámos desiludidos com o hotel."
          },
          {
            id: "b1-word-proud",
            en: "proud",
            pt: "orgulhoso",
            example: "You should be proud of your work.",
            examplePt: "Devias ter orgulho no teu trabalho."
          },
          {
            id: "b1-word-jealous",
            en: "jealous",
            pt: "ciumento, invejoso",
            example: "He's jealous of his sister's success.",
            examplePt: "Ele tem inveja do sucesso da irmã."
          },
          {
            id: "b1-word-confident",
            en: "confident",
            pt: "confiante",
            example: "She feels confident about the interview.",
            examplePt: "Ela sente-se confiante para a entrevista."
          },
          {
            id: "b1-word-reliable",
            en: "reliable",
            pt: "fiável, com quem se pode contar",
            example: "Our new driver is very reliable.",
            examplePt: "Podemos contar com o nosso novo motorista."
          },
          {
            id: "b1-word-shy",
            en: "shy",
            pt: "tímido",
            example: "I was very shy as a child.",
            examplePt: "Eu era muito tímido em criança."
          },
          {
            id: "b1-word-annoyed",
            en: "annoyed",
            pt: "irritado",
            example: "My boss gets annoyed when we're late.",
            examplePt: "O meu chefe fica irritado quando chegamos atrasados."
          },
          {
            id: "b1-word-cheerful",
            en: "cheerful",
            pt: "alegre",
            example: "Aisha is always cheerful in the morning.",
            examplePt: "A Aisha está sempre alegre de manhã."
          },
          {
            id: "b1-word-sensible",
            en: "sensible",
            pt: "sensato",
            example: "It was sensible to take an umbrella.",
            examplePt: "Foi sensato levar um guarda-chuva."
          }
        ],
        exercises: [
          {
            id: "b1-feelings-opinions-001",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "match",
            pairsLang: "pt",
            pairs: [["proud", "orgulhoso"], ["shy", "tímido"], ["disappointed", "desiludido"], ["cheerful", "alegre"]],
            explanation: {
              pt: "*Disappointed* é \"desiludido\" ou \"desapontado\". Atenção à escrita: um só s e dois p.",
              en: "You feel *disappointed* when something isn't as good as you hoped."
            }
          },
          {
            id: "b1-feelings-opinions-002",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "choice",
            prompt: "Wear a helmet and don't go too fast. Be ___!",
            options: ["jealous", "embarrassed", "sensible", "sensitive"],
            answers: ["sensible"],
            explanation: {
              pt: "*Sensible* é \"sensato\". \"Sensível\" diz-se *sensitive*: é um falso amigo muito comum.",
              en: "*Sensible* means showing good judgement. *Sensitive* means easily hurt or upset."
            }
          },
          {
            id: "b1-feelings-opinions-003",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "gap",
            prompt: "I fell in front of everyone and my face went red. I was so ___.",
            hint: { pt: "Começa por e.", en: "It starts with e." },
            answers: ["embarrassed"],
            explanation: {
              pt: "Ficar envergonhado por algo que aconteceu é *embarrassed*, com dois r e dois s.",
              en: "When you feel uncomfortable in front of others, you are *embarrassed*, with double r and double s."
            }
          },
          {
            id: "b1-feelings-opinions-004",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "choice",
            prompt: "She was ___ because she didn't get the job she wanted.",
            options: ["reliable", "disappointed", "disappointing", "cheerful"],
            answers: ["disappointed"],
            explanation: {
              pt: "Para o que a pessoa sente usa-se -ed: *disappointed*. Com -ing descreve-se a coisa: *a disappointing film*.",
              en: "For a person's feeling we use -ed: *disappointed*. With -ing we describe the thing: *a disappointing film*."
            }
          },
          {
            id: "b1-feelings-opinions-005",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "order",
            tiles: ["my", "parents", "are", "very", "proud", "of", "my", "sister"],
            end: ".",
            answers: ["My parents are very proud of my sister"],
            explanation: {
              pt: "*Proud* usa-se com *of*, e não com *in* ou *with*.",
              en: "We use *of* after *proud*, not *in* or *with*."
            }
          },
          {
            id: "b1-feelings-opinions-006",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "fix",
            prompt: "I was very annoying because the bus was late.",
            answers: ["I was very annoyed because the bus was late."],
            explanation: {
              pt: "Quem sente a irritação está *annoyed*. *Annoying* descreve o que irrita: *The bus was annoying*.",
              en: "The person who has the feeling is *annoyed*. *Annoying* describes the thing that causes it."
            }
          },
          {
            id: "b1-feelings-opinions-007",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "gap",
            prompt: "You can always count on Ben. He's very ___.",
            hint: { pt: "Começa por rel.", en: "It starts with rel." },
            answers: ["reliable"],
            explanation: {
              pt: "Alguém com quem se pode contar é *reliable*. Vem do verbo *rely*: *rely on someone*.",
              en: "Someone you can count on is *reliable*. It comes from the verb *rely*."
            }
          },
          {
            id: "b1-feelings-opinions-008",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["confident", "sure about your own abilities"],
              ["jealous", "unhappy because someone has what you want"],
              ["reliable", "always does what they promise"],
              ["shy", "nervous about talking to new people"]
            ],
            explanation: {
              pt: "*Confident* é \"confiante\". Um confidente, a quem se contam segredos, não é *confident*.",
              en: "*Confident* people believe in themselves. *Shy* people find it hard to talk to others."
            }
          },
          {
            id: "b1-feelings-opinions-009",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "choice",
            prompt: "Don't be shy. You need to be more ___ when you speak in public.",
            options: ["confident", "confidence", "jealous", "embarrassed"],
            answers: ["confident"],
            explanation: {
              pt: "Depois de *be* é preciso o adjetivo, *confident*. *Confidence* é o nome: \"confiança\".",
              en: "After *be* we need the adjective, *confident*. *Confidence* is the noun."
            }
          },
          {
            id: "b1-feelings-opinions-010",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "translate",
            prompt: "Ela tem orgulho no filho.",
            answers: ["She is proud of her son.", "She's proud of her son."],
            explanation: {
              pt: "\"Ter orgulho em\" é *be proud of*: em inglês usa-se *be*, e não *have*.",
              en: "We use *be*, not *have*: *be proud of* someone."
            }
          },
          {
            id: "b1-feelings-opinions-011",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "gap",
            prompt: "My neighbour plays loud music every night, and I'm getting really ___ with him.",
            hint: { pt: "Começa por ann.", en: "It starts with ann." },
            answers: ["annoyed"],
            explanation: {
              pt: "*Get annoyed with* alguém é ficar irritado com essa pessoa.",
              en: "To *get annoyed with* someone is to become a little angry with them."
            }
          },
          {
            id: "b1-feelings-opinions-012",
            level: "B1",
            area: "vocabulary",
            topic: "feelings-opinions",
            type: "choice",
            prompt: "He is ___ of his brother because everyone likes his brother more.",
            options: ["shy", "annoyed", "cheerful", "jealous"],
            answers: ["jealous"],
            explanation: {
              pt: "Sente inveja ou ciúmes: *jealous of*. *Annoyed* usa-se com *with*.",
              en: "He wants what his brother has: *jealous of*. We use *with* after *annoyed*."
            }
          }
        ]
      }
    },
    {
      id: "b1-2",
      title: { pt: "O que acontece se...", en: "What happens if..." },
      grammar: {
        topic: "conditionals-0-1",
        title: { pt: "Condicionais 0 e 1, unless", en: "Zero and first conditionals, unless" },
        lesson: {
          points: [
            {
              pt: "Condicional 0: algo que é sempre verdade. *If* + presente, presente: *If you heat ice, it melts*.",
              en: "Zero conditional: something that is always true. *If* + present, present: *If you heat ice, it melts*."
            },
            {
              pt: "Condicional 1: algo possível no futuro. *If* + presente, *will* + verbo: *If it rains, we'll stay at home*. Em português dizemos \"se chover\", mas em inglês nunca se põe *will* logo depois deste *if*.",
              en: "First conditional: something possible in the future. *If* + present, *will* + verb: *If it rains, we'll stay at home*. We don't use *will* directly after this *if*."
            },
            {
              pt: "*Unless* significa \"a não ser que\" e já é negativo: *unless it rains* = *if it doesn't rain*. Também podes dar uma ordem ou conselho: *If you're cold, close the window*.",
              en: "*Unless* means *if ... not*, so it is already negative: *unless it rains* = *if it doesn't rain*. You can also give an order or advice: *If you're cold, close the window*."
            }
          ],
          examples: [
            {
              en: "If you mix blue and yellow, you get green.",
              pt: "Se misturares azul e amarelo, obténs verde.",
              note: { pt: "É sempre verdade.", en: "It is always true." }
            },
            {
              en: "If I see Omar, I'll tell him.",
              pt: "Se vir o Omar, digo-lhe.",
              note: {
                pt: "Possível no futuro. Não se diz *if I will see*.",
                en: "Possible in the future. We don't say *if I will see*."
              }
            },
            {
              en: "We'll be late unless we run.",
              pt: "Vamos chegar atrasados, a não ser que corramos.",
              note: { pt: "*Unless* = *if we don't*.", en: "*Unless* = *if we don't*." }
            },
            {
              en: "If you're tired, go to bed.",
              pt: "Se estás cansado, vai para a cama.",
              note: { pt: "Um conselho.", en: "Advice." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-conditionals-0-1-001",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "choice",
            prompt: "If you heat ice, it ___.",
            options: ["would melt", "melting", "melts", "melted"],
            answers: ["melts"],
            explanation: {
              pt: "É um facto, sempre verdade. Na condicional 0 os dois verbos ficam no presente.",
              en: "It is a fact that is always true. In the zero conditional, both verbs are in the present."
            }
          },
          {
            id: "b1-conditionals-0-1-002",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "gap",
            prompt: "If it ___ (rain) tomorrow, we'll stay at home.",
            answers: ["rains"],
            explanation: {
              pt: "Depois de *if* usa-se o presente, mesmo falando de amanhã: *rains*, com -s.",
              en: "After *if* we use the present, even when we mean tomorrow: *rains*, with -s."
            }
          },
          {
            id: "b1-conditionals-0-1-003",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "choice",
            prompt: "We won't catch the bus ___ we leave now.",
            options: ["but", "unless", "because", "so"],
            answers: ["unless"],
            explanation: {
              pt: "*Unless* é \"a não ser que\": só apanhamos o autocarro se sairmos já.",
              en: "*Unless* means *if ... not*: we will only catch the bus if we leave now."
            }
          },
          {
            id: "b1-conditionals-0-1-004",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "order",
            tiles: ["if", "you", "press", "this", "button", "the", "door", "opens"],
            end: ".",
            answers: [
              "If you press this button the door opens",
              "The door opens if you press this button",
              "If the door opens you press this button",
              "You press this button if the door opens"
            ],
            explanation: {
              pt: "Acontece sempre: condicional 0, com os dois verbos no presente.",
              en: "It always happens: zero conditional, with both verbs in the present."
            }
          },
          {
            id: "b1-conditionals-0-1-005",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "gap",
            prompt: "If you don't hurry, you ___ (miss) the train.",
            answers: ["will miss", "'ll miss", "you'll miss", "are going to miss", "'re going to miss", "you will miss"],
            explanation: {
              pt: "É uma consequência possível no futuro: *will* + verbo.",
              en: "It is a possible result in the future: *will* + verb."
            }
          },
          {
            id: "b1-conditionals-0-1-006",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "fix",
            prompt: "If I will see Paula, I'll tell her.",
            answers: [
              "If I see Paula, I'll tell her.",
              "If I see Paula, I will tell her.",
              "If I see Paula I'll tell her.",
              "If I see Paula I will tell her."
            ],
            explanation: {
              pt: "Depois de *if* usa-se o presente: *If I see*. O *will* fica só na outra parte.",
              en: "After *if* we use the present: *If I see*. *Will* only goes in the other part."
            }
          },
          {
            id: "b1-conditionals-0-1-007",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "choice",
            prompt: "Plants die if they ___ enough water.",
            options: ["don't get", "won't get", "didn't get", "aren't get"],
            answers: ["don't get"],
            explanation: {
              pt: "É um facto geral, por isso usa-se o presente nas duas partes: *don't get*.",
              en: "It is a general fact, so we use the present in both parts: *don't get*."
            }
          },
          {
            id: "b1-conditionals-0-1-008",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "gap",
            prompt: "I ___ (not / go) out tonight unless I finish this report.",
            answers: ["won't go", "'ll not go", "am not going", "am not going to go", "'m not going", "will not go"],
            explanation: {
              pt: "É um resultado futuro: *won't go*. *Unless I finish* significa \"se não acabar\".",
              en: "It is a future result: *won't go*. *Unless I finish* means *if I don't finish*."
            }
          },
          {
            id: "b1-conditionals-0-1-009",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "choice",
            prompt: "If you ___ hungry, there's some soup in the fridge.",
            options: ["will be", "were", "be", "are"],
            answers: ["are"],
            explanation: {
              pt: "Depois de *if* usa-se o presente: *are*. Em inglês \"ter fome\" é *be hungry*.",
              en: "After *if* we use the present: *are*. We say *be hungry*, not *have hungry*."
            }
          },
          {
            id: "b1-conditionals-0-1-010",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "order",
            tiles: ["what", "will", "you", "do", "if", "you", "fail", "the", "exam"],
            end: "?",
            answers: ["What will you do if you fail the exam"],
            explanation: {
              pt: "A pergunta usa *will* antes de *you*; depois de *if* fica o presente: *fail*.",
              en: "The question has *will* before *you*; after *if* we keep the present: *fail*."
            }
          },
          {
            id: "b1-conditionals-0-1-011",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "translate",
            prompt: "Se chover, fico em casa.",
            answers: [
              "If it rains, I'll stay at home.",
              "If it rains, I'll stay home.",
              "If it rains, I'm staying at home.",
              "If it rains, I'm staying home.",
              "If it rains, I'm going to stay at home.",
              "If it rains, I'm going to stay home.",
              "If it rains, I stay at home.",
              "If it rains, I stay home.",
              "I'll stay at home if it rains.",
              "I'll stay home if it rains.",
              "I'm staying at home if it rains.",
              "I'm staying home if it rains.",
              "I'm going to stay at home if it rains.",
              "I'm going to stay home if it rains.",
              "I stay at home if it rains.",
              "I stay home if it rains.",
              "If it rains, I will stay at home.",
              "If it rains I'll stay at home.",
              "If it rains, I will stay home.",
              "If it rains I'll stay home.",
              "If it rains, I am staying at home.",
              "If it rains I'm staying at home.",
              "If it rains, I am staying home.",
              "If it rains I'm staying home.",
              "If it rains, I am going to stay at home.",
              "If it rains I'm going to stay at home.",
              "If it rains, I am going to stay home.",
              "If it rains I'm going to stay home.",
              "If it rains I stay at home.",
              "If it rains I stay home.",
              "I will stay at home if it rains.",
              "I will stay home if it rains.",
              "I am staying at home if it rains.",
              "I am staying home if it rains.",
              "I am going to stay at home if it rains.",
              "I am going to stay home if it rains.",
              "If it rains I will stay at home.",
              "If it rains I will stay home.",
              "If it rains I am staying at home.",
              "If it rains I am staying home.",
              "If it rains I am going to stay at home.",
              "If it rains I am going to stay home."
            ],
            explanation: {
              pt: "\"Se chover\" é *if it rains*, no presente e com o sujeito *it*. A outra parte leva *will*.",
              en: "We say *if it rains*, in the present and with the subject *it*. The other part takes *will*."
            }
          },
          {
            id: "b1-conditionals-0-1-012",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "gap",
            prompt: "If you ___ (not / water) the plants, they'll die.",
            answers: ["don't water", "do not water"],
            explanation: {
              pt: "Depois de *if*, a negativa fica no presente: *don't water*.",
              en: "After *if*, the negative is in the present: *don't water*."
            }
          },
          {
            id: "b1-conditionals-0-1-013",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "fix",
            prompt: "Unless you don't study, you'll fail.",
            answers: [
              "Unless you study, you'll fail.",
              "If you don't study, you'll fail.",
              "Unless you study, you will fail.",
              "Unless you study you'll fail.",
              "If you do not study, you'll fail.",
              "If you don't study, you will fail.",
              "If you don't study you'll fail.",
              "Unless you study you will fail.",
              "If you do not study, you will fail.",
              "If you do not study you'll fail.",
              "If you don't study you will fail.",
              "If you do not study you will fail."
            ],
            explanation: {
              pt: "*Unless* já é negativo, por isso não se junta *don't*.",
              en: "*Unless* is already negative, so we don't add *don't*."
            }
          },
          {
            id: "b1-conditionals-0-1-014",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "choice",
            prompt: "If you see Marco, ___ him to call me.",
            options: ["you tell", "telling", "tell", "will tell"],
            answers: ["tell"],
            explanation: {
              pt: "É um pedido, por isso usa-se o imperativo: *tell*, sem sujeito.",
              en: "It is a request, so we use the imperative: *tell*, without a subject."
            }
          },
          {
            id: "b1-conditionals-0-1-015",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "gap",
            prompt: "Water ___ (boil) if you heat it to 100 degrees.",
            answers: ["boils", "will boil"],
            explanation: {
              pt: "É um facto científico: condicional 0, com o presente *boils*.",
              en: "It is a scientific fact: zero conditional, with the present *boils*."
            }
          },
          {
            id: "b1-conditionals-0-1-016",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "order",
            tiles: ["call", "me", "if", "you", "need", "any", "help"],
            end: ".",
            answers: ["Call me if you need any help", "If you need any help call me"],
            explanation: {
              pt: "Dá-se uma instrução no imperativo e, depois de *if*, usa-se o presente.",
              en: "We give an instruction with the imperative and use the present after *if*."
            }
          },
          {
            id: "b1-conditionals-0-1-017",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "fix",
            prompt: "If she works hard, she pass the exam.",
            answers: [
              "If she works hard, she will pass the exam.",
              "If she works hard, she passes the exam.",
              "If she works hard, she can pass the exam.",
              "If she works hard, she'll pass the exam.",
              "If she works hard she will pass the exam.",
              "If she works hard she passes the exam.",
              "If she works hard she can pass the exam.",
              "If she works hard she'll pass the exam."
            ],
            explanation: {
              pt: "Falta *will*: a consequência futura é *she will pass*.",
              en: "*Will* is missing: the future result is *she will pass*."
            }
          },
          {
            id: "b1-conditionals-0-1-018",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "choice",
            prompt: "If we don't leave soon, we ___ home before dark.",
            options: ["didn't get", "won't get", "don't got", "wouldn't got"],
            answers: ["won't get"],
            explanation: {
              pt: "É uma consequência futura e negativa: *won't* + verbo na forma base.",
              en: "It is a negative result in the future: *won't* + base verb."
            }
          },
          {
            id: "b1-conditionals-0-1-019",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "translate",
            prompt: "Se precisares de ajuda, liga-me.",
            answers: [
              "If you need help, call me.",
              "If you need help, phone me.",
              "If you need help, ring me.",
              "If you need any help, call me.",
              "If you need any help, phone me.",
              "If you need any help, ring me.",
              "If you need some help, call me.",
              "If you need some help, phone me.",
              "If you need some help, ring me.",
              "Call me if you need help.",
              "Call me if you need any help.",
              "Call me if you need some help.",
              "Phone me if you need help.",
              "Phone me if you need any help.",
              "Phone me if you need some help.",
              "Ring me if you need help.",
              "Ring me if you need any help.",
              "Ring me if you need some help.",
              "If you need help call me.",
              "If you need help phone me.",
              "If you need help ring me.",
              "If you need any help call me.",
              "If you need any help phone me.",
              "If you need any help ring me.",
              "If you need some help call me.",
              "If you need some help phone me.",
              "If you need some help ring me."
            ],
            explanation: {
              pt: "\"Se precisares\" fica no presente: *if you need*. *Need* não leva *of*.",
              en: "After *if* we use the present: *if you need*. *Need* takes no preposition."
            }
          },
          {
            id: "b1-conditionals-0-1-020",
            level: "B1",
            area: "grammar",
            topic: "conditionals-0-1",
            type: "gap",
            prompt: "You can't enter the building unless you ___ (have) a card.",
            answers: ["have"],
            explanation: {
              pt: "Depois de *unless* usa-se o presente e a forma afirmativa: *unless you have*.",
              en: "After *unless* we use the present and a positive verb: *unless you have*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "environment",
        title: { pt: "Ambiente", en: "The environment" },
        words: [
          {
            id: "b1-word-pollution",
            en: "pollution",
            pt: "poluição",
            example: "Air pollution is a problem in many cities.",
            examplePt: "A poluição do ar é um problema em muitas cidades."
          },
          {
            id: "b1-word-recycle",
            en: "recycle",
            pt: "reciclar",
            example: "Do you recycle glass at home?",
            examplePt: "Reciclas vidro em casa?"
          },
          {
            id: "b1-word-rubbish",
            en: "rubbish",
            pt: "lixo",
            example: "Please don't leave rubbish on the beach.",
            examplePt: "Por favor, não deixem lixo na praia."
          },
          {
            id: "b1-word-climate-change",
            en: "climate change",
            pt: "alterações climáticas",
            example: "Climate change affects every country.",
            examplePt: "As alterações climáticas afetam todos os países."
          },
          {
            id: "b1-word-save-energy",
            en: "save energy",
            pt: "poupar energia",
            example: "LED lights help us save energy.",
            examplePt: "As luzes LED ajudam-nos a poupar energia."
          },
          {
            id: "b1-word-throw-away",
            en: "throw away",
            pt: "deitar fora",
            example: "Don't throw away your old phone.",
            examplePt: "Não deites fora o teu telemóvel antigo."
          },
          {
            id: "b1-word-waste",
            en: "waste",
            pt: "desperdiçar",
            example: "We waste too much food.",
            examplePt: "Desperdiçamos demasiada comida."
          },
          {
            id: "b1-word-endangered",
            en: "endangered",
            pt: "em vias de extinção",
            example: "This bird is an endangered species.",
            examplePt: "Esta ave é uma espécie em vias de extinção."
          },
          {
            id: "b1-word-flood",
            en: "flood",
            pt: "inundação, cheia",
            example: "The flood damaged the old bridge.",
            examplePt: "A cheia danificou a ponte antiga."
          },
          {
            id: "b1-word-renewable-energy",
            en: "renewable energy",
            pt: "energia renovável",
            example: "Iceland uses a lot of renewable energy.",
            examplePt: "A Islândia usa muita energia renovável."
          }
        ],
        exercises: [
          {
            id: "b1-environment-001",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "match",
            pairsLang: "pt",
            pairs: [["pollution", "poluição"], ["rubbish", "lixo"], ["flood", "inundação"], ["waste", "desperdiçar"]],
            explanation: {
              pt: "*Rubbish* é a palavra britânica para lixo. Nos Estados Unidos diz-se *trash* ou *garbage*.",
              en: "*Rubbish* is the British word. In the United States, people say *trash* or *garbage*."
            }
          },
          {
            id: "b1-environment-002",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "choice",
            prompt: "Don't ___ that bottle away. You can use it again.",
            options: ["throw", "waste", "spend", "save"],
            answers: ["throw"],
            explanation: {
              pt: "\"Deitar fora\" é *throw away*. O objeto pode ficar no meio: *throw that bottle away*.",
              en: "To put something in the bin is *throw away*. The object can go in the middle: *throw that bottle away*."
            }
          },
          {
            id: "b1-environment-003",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "gap",
            prompt: "Turn off the tap! Don't ___ water.",
            hint: { pt: "Começa por w.", en: "It starts with w." },
            answers: ["waste"],
            explanation: {
              pt: "*Waste* é gastar sem necessidade: *waste water, waste time, waste money*.",
              en: "To *waste* something is to use more than you need: *waste water, waste time, waste money*."
            }
          },
          {
            id: "b1-environment-004",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "choice",
            prompt: "Wind and sun are sources of ___ energy.",
            options: ["endangered", "polluted", "wasted", "renewable"],
            answers: ["renewable"],
            explanation: {
              pt: "O vento e o sol não se esgotam, por isso são energia renovável: *renewable*.",
              en: "Wind and sun never run out, so they are *renewable*."
            }
          },
          {
            id: "b1-environment-005",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "order",
            tiles: ["we", "save", "energy", "when", "we", "turn", "off", "the", "lights"],
            end: ".",
            answers: [
              "We save energy when we turn off the lights",
              "We save energy when we turn the lights off",
              "When we turn off the lights we save energy",
              "When we turn the lights off we save energy",
              "When we save energy we turn off the lights",
              "When we save energy we turn the lights off",
              "We turn off the lights when we save energy",
              "We turn the lights off when we save energy"
            ],
            explanation: {
              pt: "*Save* aqui é poupar. *Turn off* pode separar-se: *turn the lights off*.",
              en: "*Save* here means use less. We can separate *turn off*: *turn the lights off*."
            }
          },
          {
            id: "b1-environment-006",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "fix",
            prompt: "There is too many pollution in big cities.",
            answers: ["There is too much pollution in big cities.", "There's too much pollution in big cities."],
            explanation: {
              pt: "*Pollution* é incontável, por isso usa-se *much*. *Many* é para coisas que se contam.",
              en: "*Pollution* is uncountable, so we use *much*. *Many* is for things we can count."
            }
          },
          {
            id: "b1-environment-007",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "gap",
            prompt: "The black rhino is an ___ species. There are only a few thousand left.",
            hint: { pt: "Começa por end.", en: "It starts with end." },
            answers: ["endangered"],
            explanation: {
              pt: "Uma espécie que pode desaparecer é *endangered*. Vem de *danger*, perigo.",
              en: "A species that may disappear is *endangered*. The word comes from *danger*."
            }
          },
          {
            id: "b1-environment-008",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["flood", "a lot of water covering land that is usually dry"],
              ["climate change", "long-term changes in the world's weather"],
              ["endangered", "at risk of disappearing"],
              ["recycle", "use old materials to make new things"]
            ],
            explanation: {
              pt: "*Climate* é o clima ao longo de anos. *Weather* é o tempo que faz hoje.",
              en: "*Climate* is the usual weather over many years. *Weather* is what it is like today."
            }
          },
          {
            id: "b1-environment-009",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "choice",
            prompt: "After three days of rain, a ___ covered the streets in half a metre of water.",
            options: ["climate", "rubbish", "flood", "pollution"],
            answers: ["flood"],
            explanation: {
              pt: "Muita água a cobrir a terra é uma inundação: *a flood*.",
              en: "When a lot of water covers the land, it is a *flood*."
            }
          },
          {
            id: "b1-environment-010",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "translate",
            prompt: "Reciclamos papel e vidro.",
            answers: ["We recycle paper and glass.", "We recycle glass and paper."],
            explanation: {
              pt: "É um hábito, por isso usa-se o present simple. O sujeito *We* é obrigatório.",
              en: "It is a habit, so we use the present simple. The subject *We* is necessary."
            }
          },
          {
            id: "b1-environment-011",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "gap",
            prompt: "The bins are full, and there is ___ all over the street.",
            hint: { pt: "Começa por r.", en: "It starts with r." },
            answers: ["rubbish"],
            explanation: {
              pt: "O lixo é *rubbish*. É incontável, por isso usa-se *there is*.",
              en: "Things people throw away are *rubbish*. It is uncountable, so we say *there is*."
            }
          },
          {
            id: "b1-environment-012",
            level: "B1",
            area: "vocabulary",
            topic: "environment",
            type: "choice",
            prompt: "We can ___ energy by using less hot water.",
            options: ["throw", "save", "waste", "recycle"],
            answers: ["save"],
            explanation: {
              pt: "Gastar menos é poupar: *save energy*. *Waste* é o contrário.",
              en: "Using less is *saving*: *save energy*. *Waste* is the opposite."
            }
          }
        ]
      }
    },
    {
      id: "b1-3",
      title: { pt: "Situações imaginárias", en: "Imaginary situations" },
      grammar: {
        topic: "conditional-2",
        title: { pt: "Condicional 2", en: "Second conditional" },
        lesson: {
          points: [
            {
              pt: "Usa a condicional 2 para situações imaginárias ou pouco prováveis, agora ou no futuro: *If* + past simple, *would* + verbo: *If I had a car, I'd drive to work*. O verbo está no passado, mas não fala do passado.",
              en: "Use the second conditional for imaginary or unlikely situations, now or in the future: *If* + past simple, *would* + verb: *If I had a car, I'd drive to work*. The verb is past, but the meaning isn't."
            },
            {
              pt: "Para dar conselhos, usa *If I were you, I'd...*, que é o nosso \"se eu fosse a ti\". Com *be*, *were* serve para todas as pessoas: *if he were here*. Na conversa também se ouve *was*.",
              en: "To give advice, use *If I were you, I'd...* With *be*, *were* works for every person: *if he were here*. In conversation you also hear *was*."
            },
            {
              pt: "Compara: *If I pass, I'll celebrate* é uma possibilidade real; *If I won the lottery, I'd travel* é um sonho. Não ponhas *would* logo depois de *if*.",
              en: "Compare: *If I pass, I'll celebrate* is a real possibility; *If I won the lottery, I'd travel* is a dream. Don't use *would* directly after *if*."
            }
          ],
          examples: [
            {
              en: "If I lived near the sea, I'd swim every day.",
              pt: "Se eu vivesse perto do mar, nadava todos os dias.",
              note: { pt: "Não vivo: é imaginário.", en: "I don't live there: it is imaginary." }
            },
            {
              en: "If I were you, I'd say sorry.",
              pt: "Se eu fosse a ti, pedia desculpa.",
              note: { pt: "Um conselho.", en: "Advice." }
            },
            {
              en: "What would you do if you lost your phone?",
              pt: "O que farias se perdesses o telemóvel?",
              note: { pt: "Na pergunta, *would* vem antes de *you*.", en: "In the question, *would* goes before *you*." }
            },
            {
              en: "She wouldn't be happy if she knew.",
              pt: "Ela não ficaria contente se soubesse.",
              note: {
                pt: "A parte com *if* pode vir no fim, sem vírgula.",
                en: "The *if* part can go at the end, without a comma."
              }
            }
          ]
        },
        exercises: [
          {
            id: "b1-conditional-2-001",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "choice",
            prompt: "If I ___ rich, I'd travel all the time.",
            options: ["were", "am", "will be", "would be"],
            answers: ["were"],
            explanation: {
              pt: "A pessoa não é rica: é imaginário. Depois de *if* usa-se o passado, *were*, e nunca *would*.",
              en: "The person isn't rich: it is imaginary. After *if* we use the past, *were*, never *would*."
            }
          },
          {
            id: "b1-conditional-2-002",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "gap",
            prompt: "If we ___ (have) a garden, we'd grow vegetables.",
            answers: ["had"],
            explanation: {
              pt: "*We'd grow* mostra que é imaginário, por isso depois de *if* usa-se o past simple: *had*.",
              en: "*We'd grow* shows it is imaginary, so after *if* we use the past simple: *had*."
            }
          },
          {
            id: "b1-conditional-2-003",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "gap",
            prompt: "What ___ (you / do) if you won the lottery?",
            answers: ["would you do"],
            explanation: {
              pt: "A consequência imaginária leva *would*, que na pergunta vem antes de *you*.",
              en: "The imaginary result takes *would*, which goes before *you* in the question."
            }
          },
          {
            id: "b1-conditional-2-004",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "fix",
            prompt: "If I would have more money, I'd buy a house.",
            answers: [
              "If I had more money, I'd buy a house.",
              "If I had more money, I would buy a house.",
              "If I had more money I'd buy a house.",
              "If I had more money I would buy a house."
            ],
            explanation: {
              pt: "Depois de *if* não se usa *would*. Fica o past simple: *If I had*.",
              en: "We don't use *would* after *if*. We use the past simple: *If I had*."
            }
          },
          {
            id: "b1-conditional-2-005",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "choice",
            prompt: "If I were you, I ___ to the teacher.",
            options: ["will talk", "talk", "talked", "would talk"],
            answers: ["would talk"],
            explanation: {
              pt: "*If I were you* dá um conselho e completa-se com *would* + verbo.",
              en: "*If I were you* gives advice and is followed by *would* + verb."
            }
          },
          {
            id: "b1-conditional-2-006",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "order",
            tiles: ["if", "I", "were", "you", "I", "would", "accept", "the", "job"],
            end: ".",
            answers: ["If I were you I would accept the job", "I would accept the job if I were you"],
            explanation: {
              pt: "*If I were you* é \"se eu fosse a ti\". Usa-se *were*, mesmo com *I*.",
              en: "*If I were you* is for giving advice. We use *were*, even with *I*."
            }
          },
          {
            id: "b1-conditional-2-007",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "gap",
            prompt: "If she ___ (not / live) so far away, we'd see her more often.",
            answers: ["didn't live", "did not live"],
            explanation: {
              pt: "Na realidade ela vive longe. Para imaginar o contrário usa-se *didn't* + verbo.",
              en: "In reality she lives far away. To imagine the opposite we use *didn't* + verb."
            }
          },
          {
            id: "b1-conditional-2-008",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "choice",
            prompt: "He doesn't study, but if he ___, he'd get better marks.",
            options: ["would", "do", "did", "does"],
            answers: ["did"],
            explanation: {
              pt: "*Did* substitui *studied*, para não repetir. É uma situação imaginária, no passado.",
              en: "*Did* replaces *studied*, so we don't repeat it. It is an imaginary situation, in the past form."
            }
          },
          {
            id: "b1-conditional-2-009",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "translate",
            prompt: "Se eu fosse a ti, falava com ela.",
            answers: [
              "If I were you, I would talk to her.",
              "If I were you, I would talk with her.",
              "If I were you, I would speak to her.",
              "If I were you, I would speak with her.",
              "If I was you, I would talk to her.",
              "If I was you, I would talk with her.",
              "If I was you, I would speak to her.",
              "If I was you, I would speak with her.",
              "I would talk to her if I were you.",
              "I would talk to her if I was you.",
              "I would talk with her if I were you.",
              "I would talk with her if I was you.",
              "I would speak to her if I were you.",
              "I would speak to her if I was you.",
              "I would speak with her if I were you.",
              "I would speak with her if I was you.",
              "If I were you, I'd talk to her.",
              "If I were you I would talk to her.",
              "If I were you, I'd talk with her.",
              "If I were you I would talk with her.",
              "If I were you, I'd speak to her.",
              "If I were you I would speak to her.",
              "If I were you, I'd speak with her.",
              "If I were you I would speak with her.",
              "If I was you, I'd talk to her.",
              "If I was you I would talk to her.",
              "If I was you, I'd talk with her.",
              "If I was you I would talk with her.",
              "If I was you, I'd speak to her.",
              "If I was you I would speak to her.",
              "If I was you, I'd speak with her.",
              "If I was you I would speak with her.",
              "I'd talk to her if I were you.",
              "I'd talk to her if I was you.",
              "I'd talk with her if I were you.",
              "I'd talk with her if I was you.",
              "I'd speak to her if I were you.",
              "I'd speak to her if I was you.",
              "I'd speak with her if I were you.",
              "I'd speak with her if I was you.",
              "If I were you I'd talk to her.",
              "If I were you I'd talk with her.",
              "If I were you I'd speak to her.",
              "If I were you I'd speak with her.",
              "If I was you I'd talk to her.",
              "If I was you I'd talk with her.",
              "If I was you I'd speak to her.",
              "If I was you I'd speak with her."
            ],
            explanation: {
              pt: "\"Falava\" aqui é imaginário e traduz-se com *would*: *I would talk to her*.",
              en: "This is advice about an imaginary situation: *I would talk to her*."
            }
          },
          {
            id: "b1-conditional-2-010",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "gap",
            prompt: "I ___ (not / be) happy if I worked at night.",
            answers: ["wouldn't be", "would not be"],
            explanation: {
              pt: "A consequência imaginária é negativa: *wouldn't* + verbo na forma base.",
              en: "The imaginary result is negative: *wouldn't* + base verb."
            }
          },
          {
            id: "b1-conditional-2-011",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "order",
            tiles: ["would", "you", "live", "abroad", "if", "you", "had", "the", "chance"],
            end: "?",
            answers: ["Would you live abroad if you had the chance", "If you had the chance would you live abroad"],
            explanation: {
              pt: "Na pergunta, *would* vem antes de *you*; depois de *if* fica o passado: *had*.",
              en: "In the question, *would* goes before *you*; after *if* we use the past: *had*."
            }
          },
          {
            id: "b1-conditional-2-012",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "fix",
            prompt: "If I knew the answer, I will tell you.",
            answers: [
              "If I knew the answer, I would tell you.",
              "If I knew the answer, I'd tell you.",
              "If I knew the answer I would tell you.",
              "If I knew the answer I'd tell you."
            ],
            explanation: {
              pt: "*Knew* mostra que é imaginário, por isso a outra parte leva *would*, e não *will*.",
              en: "*Knew* shows it is imaginary, so the other part takes *would*, not *will*."
            }
          },
          {
            id: "b1-conditional-2-013",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "choice",
            prompt: "Where ___ if you could live anywhere?",
            options: ["you would live", "would you live", "will you live", "do you live"],
            answers: ["would you live"],
            explanation: {
              pt: "É um sonho: *would*. Na pergunta, *would* vem antes de *you*.",
              en: "It is a dream: *would*. In the question, *would* goes before *you*."
            }
          },
          {
            id: "b1-conditional-2-014",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "gap",
            prompt: "If cars ___ (be) cheaper, more people would buy them.",
            answers: ["were"],
            explanation: {
              pt: "Os carros não são mais baratos, é imaginário. *Cars* é plural: *were*.",
              en: "Cars aren't cheaper, so it is imaginary. *Cars* is plural: *were*."
            }
          },
          {
            id: "b1-conditional-2-015",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "choice",
            prompt: "It's a real possibility: if I ___ the exam in June, I'll go to university.",
            options: ["pass", "passed", "would pass", "will pass"],
            answers: ["pass"],
            explanation: {
              pt: "É uma possibilidade real, com *I'll go*, por isso é a condicional 1: *if* + presente.",
              en: "It is a real possibility, with *I'll go*, so this is the first conditional: *if* + present."
            }
          },
          {
            id: "b1-conditional-2-016",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "order",
            tiles: ["she", "would", "be", "healthier", "if", "she", "slept", "more"],
            end: ".",
            answers: ["She would be healthier if she slept more", "If she slept more she would be healthier"],
            explanation: {
              pt: "Ela dorme pouco. A situação imaginária usa *slept*, e a consequência *would be*.",
              en: "She doesn't sleep much. The imaginary situation uses *slept*, and the result *would be*."
            }
          },
          {
            id: "b1-conditional-2-017",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "fix",
            prompt: "If we was richer, we would buy a boat.",
            answers: [
              "If we were richer, we would buy a boat.",
              "If we were richer, we'd buy a boat.",
              "If we were richer we would buy a boat.",
              "If we were richer we'd buy a boat."
            ],
            explanation: {
              pt: "Com *we* usa-se sempre *were*. *Was* só se ouve com *I, he, she, it*.",
              en: "With *we* we always use *were*. People only use *was* with *I, he, she, it*."
            }
          },
          {
            id: "b1-conditional-2-018",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "gap",
            prompt: "If I spoke Italian, I ___ (apply) for that job in Rome.",
            answers: ["would apply", "'d apply", "I'd apply", "could apply", "I would apply"],
            explanation: {
              pt: "Não falo italiano, por isso é imaginário: *would* + verbo.",
              en: "I don't speak Italian, so it is imaginary: *would* + verb."
            }
          },
          {
            id: "b1-conditional-2-019",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "translate",
            prompt: "O que farias no meu lugar?",
            answers: [
              "What would you do in my place?",
              "What would you do in my position?",
              "What would you do in my shoes?",
              "What would you do in my situation?",
              "What would you do if you were me?",
              "What would you do if you were in my place?",
              "What would you do if you were in my position?",
              "What would you do if you were in my shoes?",
              "What would you do if you was me?",
              "What would you do if you was in my place?",
              "What would you do if you was in my position?",
              "What would you do if you was in my shoes?"
            ],
            explanation: {
              pt: "\"Farias\" é *would you do*. \"No meu lugar\" é *in my place* ou *if you were me*.",
              en: "For an imaginary situation we ask *would you do*. You can say *in my place* or *if you were me*."
            }
          },
          {
            id: "b1-conditional-2-020",
            level: "B1",
            area: "grammar",
            topic: "conditional-2",
            type: "choice",
            prompt: "Ana's in Madrid today. If she ___ here, she'd know what to do.",
            options: ["is", "would be", "has been", "were"],
            answers: ["were"],
            explanation: {
              pt: "Ela está em Madrid, por isso é o contrário da realidade: *were*.",
              en: "She is in Madrid, so this is the opposite of reality: *were*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "education",
        title: { pt: "Educação", en: "Education" },
        words: [
          {
            id: "b1-word-degree",
            en: "degree",
            pt: "licenciatura, curso superior",
            example: "He has a degree in history.",
            examplePt: "Ele tem uma licenciatura em História."
          },
          {
            id: "b1-word-subject",
            en: "subject",
            pt: "disciplina",
            example: "Biology is her favourite subject.",
            examplePt: "Biologia é a disciplina preferida dela."
          },
          {
            id: "b1-word-mark",
            en: "mark",
            pt: "nota (na escola)",
            example: "I got a good mark in English.",
            examplePt: "Tive boa nota a Inglês."
          },
          {
            id: "b1-word-take-an-exam",
            en: "take an exam",
            pt: "fazer um exame",
            example: "We take the exam in July.",
            examplePt: "Fazemos o exame em julho."
          },
          {
            id: "b1-word-pass-an-exam",
            en: "pass an exam",
            pt: "passar num exame",
            example: "Did you pass your driving exam?",
            examplePt: "Passaste no exame de condução?"
          },
          {
            id: "b1-word-fail-an-exam",
            en: "fail an exam",
            pt: "chumbar num exame",
            example: "Many students fail this exam.",
            examplePt: "Muitos alunos chumbam neste exame."
          },
          {
            id: "b1-word-attend",
            en: "attend",
            pt: "frequentar, assistir a",
            example: "Forty people attended the class.",
            examplePt: "Quarenta pessoas assistiram à aula."
          },
          {
            id: "b1-word-revise",
            en: "revise",
            pt: "estudar, rever a matéria",
            example: "I revise with my friends at the library.",
            examplePt: "Estudo com os meus amigos na biblioteca."
          },
          {
            id: "b1-word-scholarship",
            en: "scholarship",
            pt: "bolsa de estudo",
            example: "She won a scholarship to study in Canada.",
            examplePt: "Ela ganhou uma bolsa para estudar no Canadá."
          },
          {
            id: "b1-word-term",
            en: "term",
            pt: "período (escolar)",
            example: "The summer term starts after Easter.",
            examplePt: "O terceiro período começa depois da Páscoa."
          }
        ],
        exercises: [
          {
            id: "b1-education-001",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "match",
            pairsLang: "pt",
            pairs: [["subject", "disciplina"], ["mark", "nota"], ["degree", "licenciatura"], ["scholarship", "bolsa de estudo"]],
            explanation: {
              pt: "*Mark* é a nota de um teste. *Note* é um apontamento: *take notes*.",
              en: "A *mark* shows how well you did. A *note* is something you write down: *take notes*."
            }
          },
          {
            id: "b1-education-002",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "choice",
            prompt: "I'm nervous because I'm ___ an exam tomorrow.",
            options: ["writing up", "attending to", "taking", "making"],
            answers: ["taking"],
            explanation: {
              pt: "\"Fazer um exame\" é *take an exam*. Nunca se diz *make an exam*.",
              en: "The correct verb is *take*: *take an exam*. We never say *make an exam*."
            }
          },
          {
            id: "b1-education-003",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "gap",
            prompt: "She studied hard and ___ the exam with the best result in the class.",
            hint: { pt: "Começa por p.", en: "It starts with p." },
            answers: ["passed"],
            explanation: {
              pt: "*Pass* é passar, ser aprovado. Não significa apenas fazer o exame.",
              en: "To *pass* an exam is to get a good enough result."
            }
          },
          {
            id: "b1-education-004",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "choice",
            prompt: "Students must ___ at least 80% of the classes.",
            options: ["go", "attend", "assist", "take part"],
            answers: ["attend"],
            explanation: {
              pt: "Assistir a aulas é *attend*, sem preposição. *Assist* é um falso amigo: significa \"ajudar\".",
              en: "To be present at a class is *attend*, without a preposition. *Assist* means help."
            }
          },
          {
            id: "b1-education-005",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "order",
            tiles: ["what", "was", "your", "favourite", "subject", "at", "school"],
            end: "?",
            answers: ["What was your favourite subject at school"],
            explanation: {
              pt: "*Subject* é uma disciplina. Diz-se *at school*, sem artigo.",
              en: "A *subject* is something you study. We say *at school*, without an article."
            }
          },
          {
            id: "b1-education-006",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "fix",
            prompt: "I have to make an exam tomorrow.",
            answers: [
              "I have to take an exam tomorrow.",
              "I have to do an exam tomorrow.",
              "I have to sit an exam tomorrow.",
              "I have an exam tomorrow."
            ],
            explanation: {
              pt: "Com *exam* usa-se *take*, *do* ou, no inglês britânico, *sit*. *Make* serve para criar algo.",
              en: "With *exam* we use *take*, *do* or, in British English, *sit*. We use *make* for creating things."
            }
          },
          {
            id: "b1-education-007",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "gap",
            prompt: "Maths was my worst ___ at school.",
            hint: { pt: "Começa por s.", en: "It starts with s." },
            answers: ["subject"],
            explanation: {
              pt: "Matemática é uma disciplina: *subject*. *Discipline* fala mais de regras e comportamento.",
              en: "Maths is a school *subject*."
            }
          },
          {
            id: "b1-education-008",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["revise", "study again before an exam"],
              ["term", "one of the parts of the school year"],
              ["fail an exam", "not get a good enough result"],
              ["scholarship", "money that helps you pay for your studies"]
            ],
            explanation: {
              pt: "*Revise* é estudar a matéria já dada. Nos Estados Unidos diz-se *review*.",
              en: "In Britain, students *revise* before exams. In the United States, they *review*."
            }
          },
          {
            id: "b1-education-009",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "choice",
            prompt: "He got a very good ___ in the history test.",
            options: ["mark", "degree", "subject", "term"],
            answers: ["mark"],
            explanation: {
              pt: "O resultado de um teste é *a mark*. Nos Estados Unidos diz-se *grade*.",
              en: "The result of a test is a *mark*. In the United States, people say *grade*."
            }
          },
          {
            id: "b1-education-010",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "translate",
            prompt: "Chumbei no exame.",
            answers: [
              "I failed the exam.",
              "I failed the test.",
              "I failed my exam.",
              "I failed my test.",
              "I've failed the exam.",
              "I've failed the test.",
              "I've failed my exam.",
              "I've failed my test.",
              "I have failed the exam.",
              "I have failed the test.",
              "I have failed my exam.",
              "I have failed my test."
            ],
            explanation: {
              pt: "\"Chumbar\" é *fail*, sem preposição: *fail the exam*.",
              en: "The opposite of *pass* is *fail*. It takes no preposition: *fail the exam*."
            }
          },
          {
            id: "b1-education-011",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "gap",
            prompt: "She has a ___ in biology from the University of Porto.",
            hint: { pt: "Começa por de.", en: "It starts with de." },
            answers: ["degree"],
            explanation: {
              pt: "Um curso superior concluído é *a degree*.",
              en: "You get a *degree* when you finish a university course."
            }
          },
          {
            id: "b1-education-012",
            level: "B1",
            area: "vocabulary",
            topic: "education",
            type: "choice",
            prompt: "I can't come to the cinema. I need to ___ for tomorrow's test.",
            options: ["attend", "pass", "fail", "revise"],
            answers: ["revise"],
            explanation: { pt: "Estudar a matéria antes de um teste é *revise*.", en: "To study again before a test is *revise*." }
          }
        ]
      }
    },
    {
      id: "b1-4",
      title: { pt: "Como e quando foi feito", en: "How and when it was made" },
      grammar: {
        topic: "passive-modals",
        title: { pt: "Passiva, incluindo com modais", en: "The passive, including modals" },
        lesson: {
          points: [
            {
              pt: "Usa a passiva quando interessa mais o que acontece do que quem o faz: *be* + particípio passado. O tempo está no verbo *be*: *The rooms are cleaned every day*, *The bridge was built in 1890*.",
              en: "Use the passive when the action matters more than the person who does it: *be* + past participle. The verb *be* shows the time: *The rooms are cleaned every day*, *The bridge was built in 1890*."
            },
            {
              pt: "Se quiseres dizer quem fez, usa *by*: *It was designed by a Danish architect*.",
              en: "To say who did it, use *by*: *It was designed by a Danish architect*."
            },
            {
              pt: "Com *can, must, should* e outros modais, usa o modal + *be* + particípio: *Tickets can be bought online*. *Be* nunca muda nesta estrutura.",
              en: "With *can, must, should* and other modals, use modal + *be* + participle: *Tickets can be bought online*. *Be* never changes in this structure."
            }
          ],
          examples: [
            {
              en: "Coffee is grown in Brazil.",
              pt: "O café é cultivado no Brasil.",
              note: { pt: "Um facto geral: *is* + particípio.", en: "A general fact: *is* + participle." }
            },
            {
              en: "The church was built in 1720.",
              pt: "A igreja foi construída em 1720.",
              note: { pt: "No passado: *was* + particípio.", en: "In the past: *was* + participle." }
            },
            {
              en: "This song was written by a student.",
              pt: "Esta canção foi escrita por um estudante.",
              note: { pt: "\"Por\" é *by*.", en: "*By* shows who did it." }
            },
            {
              en: "Phones must be switched off.",
              pt: "Os telemóveis têm de ser desligados.",
              note: { pt: "Modal + *be* + particípio.", en: "Modal + *be* + participle." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-passive-modals-001",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "choice",
            prompt: "This castle ___ in the 12th century.",
            options: ["is built", "was build", "was built", "built"],
            answers: ["was built"],
            explanation: {
              pt: "O castelo não construiu nada: foi construído. No passado usa-se *was* + particípio *built*.",
              en: "The castle didn't build anything. In the past we use *was* + the participle *built*."
            }
          },
          {
            id: "b1-passive-modals-002",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "gap",
            prompt: "The rooms ___ (clean) every morning.",
            answers: ["are cleaned"],
            explanation: {
              pt: "Alguém limpa os quartos todos os dias: passiva no presente, *are cleaned*.",
              en: "Someone cleans the rooms every day: present passive, *are cleaned*."
            }
          },
          {
            id: "b1-passive-modals-003",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "choice",
            prompt: "Tickets can ___ online.",
            options: ["been bought", "be bought", "bought", "be buy"],
            answers: ["be bought"],
            explanation: {
              pt: "Depois de um modal usa-se *be* + particípio: *can be bought*.",
              en: "After a modal we use *be* + participle: *can be bought*."
            }
          },
          {
            id: "b1-passive-modals-004",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "order",
            tiles: ["the", "museum", "was", "opened", "by", "the", "queen", "in", "1977"],
            end: ".",
            answers: [
              "The museum was opened by the queen in 1977",
              "In 1977 the museum was opened by the queen",
              "The museum was opened in 1977 by the queen"
            ],
            explanation: {
              pt: "*Was opened* é a passiva no passado, e *by* mostra quem o fez.",
              en: "*Was opened* is the past passive, and *by* shows who did it."
            }
          },
          {
            id: "b1-passive-modals-005",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "gap",
            prompt: "The Harry Potter books ___ (write) by J.K. Rowling.",
            answers: ["were written"],
            explanation: {
              pt: "*Books* é plural e já aconteceu: *were* + particípio *written*.",
              en: "*Books* is plural and the action is in the past: *were* + the participle *written*."
            }
          },
          {
            id: "b1-passive-modals-006",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "fix",
            prompt: "English is speak all over the world.",
            answers: ["English is spoken all over the world."],
            explanation: {
              pt: "Na passiva usa-se o particípio: *speak, spoke, spoken*.",
              en: "The passive needs the participle: *speak, spoke, spoken*."
            }
          },
          {
            id: "b1-passive-modals-007",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "choice",
            prompt: "Mobile phones must ___ off during the show.",
            options: ["be switched", "switch", "be switching", "been switched"],
            answers: ["be switched"],
            explanation: {
              pt: "Os telemóveis não se desligam sozinhos: *must* + *be* + particípio.",
              en: "Phones don't do this themselves: *must* + *be* + participle."
            }
          },
          {
            id: "b1-passive-modals-008",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "gap",
            prompt: "This bridge ___ (design) by a famous architect in 1950.",
            answers: ["was designed"],
            explanation: {
              pt: "*In 1950* é passado e *by* mostra quem o fez: *was designed*.",
              en: "*In 1950* is in the past, and *by* shows who did it: *was designed*."
            }
          },
          {
            id: "b1-passive-modals-009",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "fix",
            prompt: "The windows was broken last night.",
            answers: ["The windows were broken last night."],
            explanation: {
              pt: "*The windows* é plural, por isso o verbo *be* tem de ser *were*.",
              en: "*The windows* is plural, so the verb *be* must be *were*."
            }
          },
          {
            id: "b1-passive-modals-010",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "order",
            tiles: ["dogs", "must", "be", "kept", "outside", "the", "building"],
            end: ".",
            answers: ["Dogs must be kept outside the building"],
            explanation: {
              pt: "Modal + *be* + particípio: *must be kept*. *Kept* vem de *keep*.",
              en: "Modal + *be* + participle: *must be kept*. *Kept* comes from *keep*."
            }
          },
          {
            id: "b1-passive-modals-011",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "translate",
            prompt: "Este livro foi escrito por uma professora.",
            answers: [
              "This book was written by a teacher.",
              "This book was written by a female teacher.",
              "This book was written by a woman teacher."
            ],
            explanation: {
              pt: "\"Foi escrito\" é *was written*, e \"por\" é *by*. *Teacher* serve para homem e mulher.",
              en: "The past passive is *was written*, and we use *by* for the writer."
            }
          },
          {
            id: "b1-passive-modals-012",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "gap",
            prompt: "Breakfast ___ (serve) from 7 to 10 every day.",
            answers: ["is served"],
            explanation: {
              pt: "É um horário habitual, por isso usa-se a passiva no presente: *is served*.",
              en: "It is a regular timetable, so we use the present passive: *is served*."
            }
          },
          {
            id: "b1-passive-modals-013",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "choice",
            prompt: "The old cinema ___ by a fire last year.",
            options: ["destroyed", "is destroyed", "has destroyed", "was destroyed"],
            answers: ["was destroyed"],
            explanation: {
              pt: "O cinema sofreu a ação, no ano passado: *was destroyed by*.",
              en: "The fire did it, not the cinema, and it was last year: *was destroyed by*."
            }
          },
          {
            id: "b1-passive-modals-014",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "gap",
            prompt: "The form should ___ (complete) in capital letters.",
            answers: ["be completed"],
            explanation: {
              pt: "Depois de *should* usa-se *be* + particípio: *be completed*.",
              en: "After *should* we use *be* + participle: *be completed*."
            }
          },
          {
            id: "b1-passive-modals-015",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "order",
            tiles: ["where", "was", "this", "photo", "taken"],
            end: "?",
            answers: ["Where was this photo taken"],
            explanation: {
              pt: "Na pergunta, *was* vem antes do sujeito e o particípio *taken* fica no fim.",
              en: "In the question, *was* goes before the subject and the participle *taken* goes at the end."
            }
          },
          {
            id: "b1-passive-modals-016",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "fix",
            prompt: "The letters are delivered for a robot.",
            answers: ["The letters are delivered by a robot."],
            explanation: {
              pt: "Quem faz a ação introduz-se com *by*. *For* diria a quem se destinam.",
              en: "We introduce who does the action with *by*. *For* would say who receives them."
            }
          },
          {
            id: "b1-passive-modals-017",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "choice",
            prompt: "Portuguese ___ in Brazil.",
            options: ["is speaking", "spoken", "is spoken", "speaks"],
            answers: ["is spoken"],
            explanation: {
              pt: "Uma língua não fala: é falada. *Is* + particípio *spoken*.",
              en: "A language doesn't speak: people speak it. *Is* + the participle *spoken*."
            }
          },
          {
            id: "b1-passive-modals-018",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "gap",
            prompt: "The keys can ___ (leave) at reception.",
            answers: ["be left"],
            explanation: {
              pt: "Depois de *can* usa-se *be* + particípio. *Leave* é irregular: *left*.",
              en: "After *can* we use *be* + participle. *Leave* is irregular: *left*."
            }
          },
          {
            id: "b1-passive-modals-019",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "translate",
            prompt: "As portas são fechadas às dez.",
            answers: [
              "The doors are closed at ten.",
              "The doors are closed at 10.",
              "The doors are closed at ten o'clock.",
              "The doors are closed at 10 o'clock.",
              "The doors are shut at ten.",
              "The doors are shut at 10.",
              "The doors are shut at ten o'clock.",
              "The doors are shut at 10 o'clock."
            ],
            explanation: {
              pt: "\"São fechadas\" é a passiva no presente: *are closed*. Com as horas usa-se *at*.",
              en: "The present passive is *are closed*. We use *at* with clock times."
            }
          },
          {
            id: "b1-passive-modals-020",
            level: "B1",
            area: "grammar",
            topic: "passive-modals",
            type: "choice",
            prompt: "Who was this song ___ by?",
            options: ["writing", "written", "wrote", "write"],
            answers: ["written"],
            explanation: {
              pt: "Na passiva usa-se o particípio, *written*. Na pergunta, *by* costuma ficar no fim.",
              en: "The passive needs the participle, *written*. In questions, *by* usually goes at the end."
            }
          }
        ]
      },
      vocabulary: {
        topic: "places-buildings",
        title: { pt: "Lugares e edifícios", en: "Places and buildings" },
        words: [
          {
            id: "b1-word-town-hall",
            en: "town hall",
            pt: "câmara municipal",
            example: "The town hall is closed on Mondays.",
            examplePt: "A câmara municipal fecha à segunda-feira."
          },
          {
            id: "b1-word-factory",
            en: "factory",
            pt: "fábrica",
            example: "This factory makes bicycles.",
            examplePt: "Esta fábrica faz bicicletas."
          },
          {
            id: "b1-word-library",
            en: "library",
            pt: "biblioteca",
            example: "You can borrow films from the library.",
            examplePt: "Podes requisitar filmes na biblioteca."
          },
          {
            id: "b1-word-bookshop",
            en: "bookshop",
            pt: "livraria",
            example: "I bought this map in a bookshop.",
            examplePt: "Comprei este mapa numa livraria."
          },
          {
            id: "b1-word-car-park",
            en: "car park",
            pt: "parque de estacionamento",
            example: "The car park is behind the hotel.",
            examplePt: "O parque de estacionamento fica atrás do hotel."
          },
          {
            id: "b1-word-entrance",
            en: "entrance",
            pt: "entrada (de um edifício)",
            example: "I'll wait for you at the entrance.",
            examplePt: "Espero por ti à entrada."
          },
          {
            id: "b1-word-ground-floor",
            en: "ground floor",
            pt: "rés do chão",
            example: "Our flat is on the ground floor.",
            examplePt: "O nosso apartamento fica no rés do chão."
          },
          {
            id: "b1-word-square",
            en: "square",
            pt: "praça",
            example: "There's a market in the square.",
            examplePt: "Há um mercado na praça."
          },
          {
            id: "b1-word-bridge",
            en: "bridge",
            pt: "ponte",
            example: "We walked across the bridge.",
            examplePt: "Atravessámos a ponte a pé."
          },
          {
            id: "b1-word-tower",
            en: "tower",
            pt: "torre",
            example: "The tower has 300 steps.",
            examplePt: "A torre tem 300 degraus."
          }
        ],
        exercises: [
          {
            id: "b1-places-buildings-001",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "match",
            pairsLang: "pt",
            pairs: [["library", "biblioteca"], ["bookshop", "livraria"], ["factory", "fábrica"], ["square", "praça"]],
            explanation: {
              pt: "*Library* é um falso amigo: é a biblioteca, onde se requisitam livros. Na *bookshop* compram-se.",
              en: "You borrow books from a *library* and buy them in a *bookshop*."
            }
          },
          {
            id: "b1-places-buildings-002",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "choice",
            prompt: "I borrowed this novel from the ___.",
            options: ["library", "bookshop", "factory", "town hall"],
            answers: ["library"],
            explanation: {
              pt: "*Borrow* é pedir emprestado, por isso é a biblioteca: *library*.",
              en: "You *borrow* books from a *library*. In a *bookshop* you buy them."
            }
          },
          {
            id: "b1-places-buildings-003",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "gap",
            prompt: "You can leave your car in the ___ behind the supermarket.",
            hint: { pt: "São duas palavras: c... p...", en: "Two words: c... p..." },
            answers: ["car park", "parking lot", "carpark"],
            explanation: {
              pt: "O parque de estacionamento é *car park*. *Parking* sozinho não é o nome do lugar.",
              en: "The place where you leave your car is a *car park*. In the United States, it is a *parking lot*."
            }
          },
          {
            id: "b1-places-buildings-004",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "choice",
            prompt: "The main ___ is closed, so please go in through the side door.",
            options: ["enter", "floor", "square", "entrance"],
            answers: ["entrance"],
            explanation: {
              pt: "*Entrance* é o nome: a entrada. *Enter* é o verbo.",
              en: "*Entrance* is the noun. *Enter* is the verb."
            }
          },
          {
            id: "b1-places-buildings-005",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "order",
            tiles: ["the", "lift", "stops", "on", "the", "ground", "floor"],
            end: ".",
            answers: ["The lift stops on the ground floor"],
            explanation: {
              pt: "*Lift* é o elevador. Com andares usa-se *on*: *on the ground floor*.",
              en: "In Britain, people use the *lift*. With floors we use *on*: *on the ground floor*."
            }
          },
          {
            id: "b1-places-buildings-006",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "fix",
            prompt: "The library is in the first floor.",
            answers: ["The library is on the first floor."],
            explanation: {
              pt: "Com andares usa-se *on*. No inglês britânico, *first floor* é o primeiro andar, acima do rés do chão.",
              en: "We use *on* with floors. In British English, the *first floor* is above the ground floor."
            }
          },
          {
            id: "b1-places-buildings-007",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "gap",
            prompt: "We crossed the ___ to get to the other side of the river.",
            hint: { pt: "Começa por b.", en: "It starts with b." },
            answers: ["bridge"],
            explanation: { pt: "Atravessa-se um rio por uma ponte: *bridge*.", en: "You cross a river on a *bridge*." }
          },
          {
            id: "b1-places-buildings-008",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["town hall", "the building where the local government works"],
              ["entrance", "the door or gate where you go in"],
              ["ground floor", "the level of a building at street level"],
              ["tower", "a tall, narrow building"]
            ],
            explanation: {
              pt: "No inglês americano, o rés do chão é *first floor*. No britânico é *ground floor*.",
              en: "In American English, the level at the street is the *first floor*. In British English, it is the *ground floor*."
            }
          },
          {
            id: "b1-places-buildings-009",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "choice",
            prompt: "My uncle works in a ___ that makes shoes.",
            options: ["library", "square", "factory", "fabric"],
            answers: ["factory"],
            explanation: {
              pt: "*Factory* é a fábrica. *Fabric* é um falso amigo: significa \"tecido\".",
              en: "Things are made in a *factory*. *Fabric* is the material for clothes."
            }
          },
          {
            id: "b1-places-buildings-010",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "translate",
            prompt: "Há uma livraria na praça.",
            answers: [
              "There is a bookshop in the square.",
              "There is a bookshop on the square.",
              "There is a bookshop at the square.",
              "There is a bookstore in the square.",
              "There is a bookstore on the square.",
              "There is a bookstore at the square.",
              "There is a book shop in the square.",
              "There is a book shop on the square.",
              "There is a book shop at the square.",
              "There's a bookshop in the square.",
              "There's a bookshop on the square.",
              "There's a bookshop at the square.",
              "There's a bookstore in the square.",
              "There's a bookstore on the square.",
              "There's a bookstore at the square.",
              "There's a book shop in the square.",
              "There's a book shop on the square.",
              "There's a book shop at the square."
            ],
            explanation: {
              pt: "\"Há\" é *There is*. Livraria é *bookshop*, e não *library*.",
              en: "We say *There is*. You buy books in a *bookshop*, not a *library*."
            }
          },
          {
            id: "b1-places-buildings-011",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "gap",
            prompt: "From the top of the ___ you can see the whole city.",
            hint: { pt: "É uma só palavra e começa por t.", en: "One word, starting with t." },
            answers: ["tower"],
            explanation: { pt: "Um edifício alto e estreito é uma torre: *tower*.", en: "A tall, narrow building is a *tower*." }
          },
          {
            id: "b1-places-buildings-012",
            level: "B1",
            area: "vocabulary",
            topic: "places-buildings",
            type: "choice",
            prompt: "You don't need the stairs. The café is on the ___ floor, next to the main door.",
            options: ["down", "ground", "first", "top"],
            answers: ["ground"],
            explanation: {
              pt: "Ao nível da rua é o rés do chão: *ground floor*.",
              en: "The level at the street is the *ground floor*."
            }
          }
        ]
      }
    },
    {
      id: "b1-5",
      title: { pt: "Contar o que alguém disse", en: "Saying what someone said" },
      grammar: {
        topic: "reported-speech",
        title: { pt: "Discurso indireto", en: "Reported speech" },
        lesson: {
          points: [
            {
              pt: "Para contar o que alguém disse, o verbo costuma recuar um tempo: *am / is* passa a *was*, *live* a *lived*, *will* a *would*, *can* a *could* e *have done* a *had done*. Muda também a pessoa: *\"I'm ill\"*, *He said he was ill*.",
              en: "To report what someone said, the verb usually moves one step back: *am / is* becomes *was*, *live* becomes *lived*, *will* becomes *would*, *can* becomes *could* and *have done* becomes *had done*. The person changes too: *\"I'm ill\"*, *He said he was ill*."
            },
            {
              pt: "*Say* e *tell* são \"dizer\", mas *tell* precisa de uma pessoa: *She told me she was ill*, *She said she was ill*. Nunca *She said me*.",
              en: "*Tell* needs a person after it, but *say* doesn't: *She told me she was ill*, *She said she was ill*. Never *She said me*."
            },
            {
              pt: "Nas perguntas, a ordem é a de uma frase normal, sem *do*: *He asked where I lived*. Se a resposta for sim ou não, usa *if*. Para ordens e pedidos, usa *tell* ou *ask* + pessoa + *(not) to*: *She told me not to worry*.",
              en: "Reported questions have normal word order, without *do*: *He asked where I lived*. For yes or no questions, use *if*. For orders and requests, use *tell* or *ask* + person + *(not) to*: *She told me not to worry*."
            }
          ],
          examples: [
            {
              en: "Ivan said he couldn't sleep.",
              pt: "O Ivan disse que não conseguia dormir.",
              note: { pt: "*Can't* passa a *couldn't*.", en: "*Can't* becomes *couldn't*." }
            },
            {
              en: "The doctor told me I was fine.",
              pt: "A médica disse-me que eu estava bem.",
              note: { pt: "*Tell* + pessoa.", en: "*Tell* + person." }
            },
            {
              en: "She asked me if I smoked.",
              pt: "Ela perguntou-me se eu fumava.",
              note: { pt: "Pergunta de sim ou não: *if*.", en: "A yes or no question: *if*." }
            },
            {
              en: "He told us to wait outside.",
              pt: "Ele disse-nos para esperar lá fora.",
              note: { pt: "Uma ordem: *to* + verbo.", en: "An order: *to* + verb." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-reported-speech-001",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "choice",
            prompt: "\"I'm hungry.\" He said he ___ hungry.",
            options: ["was", "be", "were", "am"],
            answers: ["was"],
            explanation: {
              pt: "*I'm* passa a *he was*: o verbo recua do presente para o passado.",
              en: "*I'm* becomes *he was*: the verb moves from the present to the past."
            }
          },
          {
            id: "b1-reported-speech-002",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "gap",
            prompt: "\"I live in Cork.\" When I met her, she said she ___ (live) in Cork.",
            answers: ["lived", "was living"],
            explanation: {
              pt: "O presente *live* passa a *lived* quando contamos o que ela disse.",
              en: "The present *live* becomes *lived* when we report what she said."
            }
          },
          {
            id: "b1-reported-speech-003",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "choice",
            prompt: "My doctor ___ me to drink more water.",
            options: ["said", "spoke", "explained", "told"],
            answers: ["told"],
            explanation: {
              pt: "Antes de uma pessoa (*me*) usa-se *told*. *Said* não pode levar *me* diretamente.",
              en: "Before a person (*me*) we use *told*. We can't put *me* directly after *said*."
            }
          },
          {
            id: "b1-reported-speech-004",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "fix",
            prompt: "She said me that she was ill.",
            answers: [
              "She told me that she was ill.",
              "She told me she was ill.",
              "She said that she was ill.",
              "She said she was ill.",
              "She said to me that she was ill.",
              "She said to me she was ill."
            ],
            explanation: {
              pt: "*Say* não leva a pessoa diretamente. Usa *told me* ou só *said*.",
              en: "We don't put a person directly after *say*. Use *told me* or just *said*."
            }
          },
          {
            id: "b1-reported-speech-005",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "order",
            tiles: ["he", "asked", "me", "where", "I", "lived"],
            end: ".",
            answers: ["He asked me where I lived"],
            explanation: {
              pt: "Numa pergunta indireta a ordem é a normal, sem *did*: *where I lived*.",
              en: "A reported question has normal word order, without *did*: *where I lived*."
            }
          },
          {
            id: "b1-reported-speech-006",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "gap",
            prompt: "\"I'll call you.\" Tom said he ___ (call) me.",
            answers: ["would call", "'d call", "he'd call", "was going to call", "he would call"],
            explanation: { pt: "*Will* passa a *would* no discurso indireto.", en: "*Will* becomes *would* in reported speech." }
          },
          {
            id: "b1-reported-speech-007",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "choice",
            prompt: "\"Can you swim?\" She asked me if I ___ swim.",
            options: ["am", "had", "could", "was"],
            answers: ["could"],
            explanation: { pt: "*Can* passa a *could* no discurso indireto.", en: "*Can* becomes *could* in reported speech." }
          },
          {
            id: "b1-reported-speech-008",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "gap",
            prompt: "\"I can't come.\" Eva said she ___ (not / can) come.",
            answers: ["couldn't", "wasn't able to", "could not", "was not able to"],
            explanation: {
              pt: "*Can't* passa a *couldn't* quando contamos o que ela disse.",
              en: "*Can't* becomes *couldn't* when we report what she said."
            }
          },
          {
            id: "b1-reported-speech-009",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "order",
            tiles: ["the", "teacher", "told", "us", "not", "to", "talk"],
            end: ".",
            answers: ["The teacher told us not to talk", "The teacher told us to not talk"],
            explanation: {
              pt: "Uma ordem negativa é *not to* + verbo. *Not* vem normalmente antes de *to*.",
              en: "A negative order is *not to* + verb. *Not* normally goes before *to*."
            }
          },
          {
            id: "b1-reported-speech-010",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "fix",
            prompt: "He asked me where did I work.",
            answers: ["He asked me where I worked."],
            explanation: {
              pt: "Já não é uma pergunta direta, por isso não leva *did*: *where I worked*.",
              en: "It isn't a direct question now, so we don't use *did*: *where I worked*."
            }
          },
          {
            id: "b1-reported-speech-011",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "translate",
            prompt: "Ele disse que estava cansado.",
            answers: ["He said that he was tired.", "He said he was tired."],
            explanation: {
              pt: "*Said* não precisa de pessoa a seguir. *That* é opcional.",
              en: "We don't need a person after *said*. *That* is optional."
            }
          },
          {
            id: "b1-reported-speech-012",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "choice",
            prompt: "\"Don't run!\" The nurse told the boy ___.",
            options: ["not running", "not to run", "to don't run", "don't run"],
            answers: ["not to run"],
            explanation: {
              pt: "Uma ordem negativa conta-se com *not to* + verbo.",
              en: "We report a negative order with *not to* + verb."
            }
          },
          {
            id: "b1-reported-speech-013",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "gap",
            prompt: "\"Where is the gym?\" She asked me where the gym ___ (be).",
            answers: ["was"],
            explanation: {
              pt: "*Is* passa a *was*, e o verbo fica depois do sujeito: *where the gym was*.",
              en: "*Is* becomes *was*, and the verb goes after the subject: *where the gym was*."
            }
          },
          {
            id: "b1-reported-speech-014",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "choice",
            prompt: "\"Do you like yoga?\" He asked me ___ yoga.",
            options: ["if I liked", "did I like", "if did I like", "that I liked"],
            answers: ["if I liked"],
            explanation: {
              pt: "Uma pergunta de sim ou não leva *if* e a ordem normal, sem *did*.",
              en: "A yes or no question takes *if* and normal word order, without *did*."
            }
          },
          {
            id: "b1-reported-speech-015",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "gap",
            prompt: "\"Please sit down.\" The dentist asked me ___ (sit) down.",
            answers: ["to sit"],
            explanation: {
              pt: "Um pedido conta-se com *ask* + pessoa + *to* + verbo.",
              en: "We report a request with *ask* + person + *to* + verb."
            }
          },
          {
            id: "b1-reported-speech-016",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "order",
            tiles: ["she", "said", "that", "she", "felt", "much", "better"],
            end: ".",
            answers: ["She said that she felt much better"],
            explanation: {
              pt: "*Feel* passa a *felt*. *Said that* não leva pessoa.",
              en: "*Feel* becomes *felt*. We don't need a person after *said*."
            }
          },
          {
            id: "b1-reported-speech-017",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "fix",
            prompt: "They told that they were busy.",
            answers: [
              "They said that they were busy.",
              "They said they were busy.",
              "They told me that they were busy.",
              "They told me they were busy.",
              "They told us that they were busy.",
              "They told us they were busy.",
              "They told him that they were busy.",
              "They told him they were busy.",
              "They told her that they were busy.",
              "They told her they were busy.",
              "They told them that they were busy.",
              "They told them they were busy.",
              "They told you that they were busy.",
              "They told you they were busy."
            ],
            explanation: {
              pt: "*Tell* precisa de uma pessoa. Sem ela, usa-se *said*.",
              en: "*Tell* needs a person. Without one, we use *said*."
            }
          },
          {
            id: "b1-reported-speech-018",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "choice",
            prompt: "\"I've lost my phone.\" Leo said he ___ his phone.",
            options: ["was losing", "would lose", "have lost", "had lost"],
            answers: ["had lost"],
            explanation: { pt: "*Have lost* recua para *had lost*.", en: "*Have lost* moves back to *had lost*." }
          },
          {
            id: "b1-reported-speech-019",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "translate",
            prompt: "Ela pediu-me para esperar.",
            answers: ["She asked me to wait."],
            explanation: {
              pt: "\"Pedir para\" é *ask* + pessoa + *to* + verbo. Não se usa *for*.",
              en: "We say *ask* + person + *to* + verb. We don't use *for* here."
            }
          },
          {
            id: "b1-reported-speech-020",
            level: "B1",
            area: "grammar",
            topic: "reported-speech",
            type: "gap",
            prompt: "\"Are you OK?\" He asked me if I ___ (be) OK.",
            answers: ["was", "were"],
            explanation: {
              pt: "*Are you* passa a *if I was*: muda a pessoa e o tempo.",
              en: "*Are you* becomes *if I was*: the person and the tense change."
            }
          }
        ]
      },
      vocabulary: {
        topic: "health-exercise",
        title: { pt: "Saúde e exercício", en: "Health and exercise" },
        words: [
          {
            id: "b1-word-appointment",
            en: "appointment",
            pt: "consulta, marcação",
            example: "My appointment is at half past nine.",
            examplePt: "A minha consulta é às nove e meia."
          },
          {
            id: "b1-word-prescription",
            en: "prescription",
            pt: "receita médica",
            example: "You need a prescription for these tablets.",
            examplePt: "Precisas de receita para estes comprimidos."
          },
          {
            id: "b1-word-headache",
            en: "headache",
            pt: "dor de cabeça",
            example: "Loud music gives me a headache.",
            examplePt: "A música alta dá-me dor de cabeça."
          },
          {
            id: "b1-word-sore-throat",
            en: "sore throat",
            pt: "dor de garganta",
            example: "Hot tea is good for a sore throat.",
            examplePt: "O chá quente faz bem à dor de garganta."
          },
          {
            id: "b1-word-have-a-temperature",
            en: "have a temperature",
            pt: "ter febre",
            example: "Stay in bed if you have a temperature.",
            examplePt: "Fica na cama se tiveres febre."
          },
          {
            id: "b1-word-get-fit",
            en: "get fit",
            pt: "ficar em forma",
            example: "I'm cycling to work to get fit.",
            examplePt: "Vou de bicicleta para o trabalho para ficar em forma."
          },
          {
            id: "b1-word-injury",
            en: "injury",
            pt: "lesão, ferimento",
            example: "The player has a knee injury.",
            examplePt: "O jogador tem uma lesão no joelho."
          },
          {
            id: "b1-word-medicine",
            en: "medicine",
            pt: "medicamento",
            example: "Keep medicine away from children.",
            examplePt: "Guarda os medicamentos longe das crianças."
          },
          {
            id: "b1-word-hurt",
            en: "hurt",
            pt: "doer",
            example: "My back hurts today.",
            examplePt: "Doem-me as costas hoje."
          },
          {
            id: "b1-word-get-better",
            en: "get better",
            pt: "melhorar",
            example: "Drink water and you'll get better soon.",
            examplePt: "Bebe água e vais melhorar depressa."
          }
        ],
        exercises: [
          {
            id: "b1-health-exercise-001",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "match",
            pairsLang: "pt",
            pairs: [
              ["appointment", "consulta"],
              ["prescription", "receita médica"],
              ["injury", "lesão"],
              ["headache", "dor de cabeça"]
            ],
            explanation: {
              pt: "*Injury* é um falso amigo: é uma lesão física, e não uma injúria. Um insulto é *insult*.",
              en: "An *injury* is damage to your body. A doctor writes a *prescription* so you can get medicine."
            }
          },
          {
            id: "b1-health-exercise-002",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "choice",
            prompt: "The doctor gave me a ___ for some antibiotics.",
            options: ["receipt", "headache", "prescription", "recipe"],
            answers: ["prescription"],
            explanation: {
              pt: "A receita médica é *prescription*. *Recipe* é de cozinha e *receipt* é um talão.",
              en: "A doctor gives you a *prescription*. A *recipe* is for cooking and a *receipt* is from a shop."
            }
          },
          {
            id: "b1-health-exercise-003",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "gap",
            prompt: "My knee ___ when I run. I should see a doctor.",
            hint: { pt: "Começa por h.", en: "It starts with h." },
            answers: ["hurts"],
            explanation: {
              pt: "*Hurt* é doer. *My knee* corresponde a *it*, por isso leva -s.",
              en: "We use *hurt* for pain. *My knee* is the same as *it*, so the verb takes -s."
            }
          },
          {
            id: "b1-health-exercise-004",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "choice",
            prompt: "I've made ___ with the dentist for four o'clock.",
            options: ["a reunion", "an appointment", "a consult", "a marking"],
            answers: ["an appointment"],
            explanation: {
              pt: "Uma consulta marcada é *an appointment*. *Reunion* é um reencontro de pessoas.",
              en: "A fixed time to see a dentist is *an appointment*. A *reunion* is when people meet again after a long time."
            }
          },
          {
            id: "b1-health-exercise-005",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "order",
            tiles: ["you", "should", "take", "this", "medicine", "twice", "a", "day"],
            end: ".",
            answers: ["You should take this medicine twice a day", "Twice a day you should take this medicine"],
            explanation: {
              pt: "Com medicamentos usa-se *take*. *Twice a day* é duas vezes por dia.",
              en: "We *take* medicine. *Twice a day* means two times every day."
            }
          },
          {
            id: "b1-health-exercise-006",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "fix",
            prompt: "My legs hurts after the race.",
            answers: ["My legs hurt after the race.", "My leg hurts after the race."],
            explanation: {
              pt: "*My legs* é plural, por isso o verbo não leva -s: *hurt*.",
              en: "*My legs* is plural, so the verb has no -s: *hurt*."
            }
          },
          {
            id: "b1-health-exercise-007",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "gap",
            prompt: "I can't speak very well today. I have a sore ___.",
            hint: { pt: "Começa por t.", en: "It starts with t." },
            answers: ["throat"],
            explanation: {
              pt: "Dor de garganta é *a sore throat*. *Sore* significa \"dorido\".",
              en: "When it hurts to speak, you have a *sore throat*."
            }
          },
          {
            id: "b1-health-exercise-008",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["get fit", "become strong and healthy"],
              ["get better", "become healthy again after an illness"],
              ["have a temperature", "be hotter than normal because you are ill"],
              ["injury", "damage to part of your body"]
            ],
            explanation: {
              pt: "*Get* + adjetivo mostra mudança: *get fit, get better, get tired*.",
              en: "*Get* + adjective shows a change: *get fit, get better, get tired*."
            }
          },
          {
            id: "b1-health-exercise-009",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "choice",
            prompt: "The player missed three matches because of an ___.",
            options: ["injury", "ill", "unhealthy", "injured"],
            answers: ["injury"],
            explanation: {
              pt: "Depois de *an* é preciso um nome: *injury*. *Injured* e *ill* são adjetivos.",
              en: "After *an* we need a noun: *injury*. *Injured* and *ill* are adjectives."
            }
          },
          {
            id: "b1-health-exercise-010",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "translate",
            prompt: "Tenho dor de cabeça.",
            answers: ["I have a headache.", "I've got a headache.", "I have got a headache."],
            explanation: {
              pt: "\"Dor de cabeça\" é uma só palavra, *headache*, e leva o artigo *a*.",
              en: "*Headache* is one word, and it takes the article *a*."
            }
          },
          {
            id: "b1-health-exercise-011",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "gap",
            prompt: "She started running because she wanted to get ___.",
            hint: { pt: "São três letras e começa por f.", en: "Three letters, starting with f." },
            answers: ["fit"],
            explanation: {
              pt: "*Get fit* é ficar em forma. *Fit* também se usa para roupa que serve.",
              en: "To *get fit* is to become strong and healthy through exercise."
            }
          },
          {
            id: "b1-health-exercise-012",
            level: "B1",
            area: "vocabulary",
            topic: "health-exercise",
            type: "choice",
            prompt: "You feel very hot. Do you have a ___?",
            options: ["hot", "sore", "medicine", "temperature"],
            answers: ["temperature"],
            explanation: {
              pt: "Ter febre é *have a temperature*. *Fever* também existe, para febres mais altas.",
              en: "When you are ill and your body is too hot, you *have a temperature*."
            }
          }
        ]
      }
    },
    {
      id: "b1-6",
      headline: undefined,
      title: { pt: "O que mudou na tua vida", en: "How your life has changed" },
      grammar: {
        topic: "used-to",
        title: { pt: "used to", en: "used to" },
        lesson: {
          points: [
            {
              pt: "*Used to* + verbo fala de hábitos ou situações do passado que já não acontecem: *I used to play tennis*. É o nosso \"eu jogava\" ou \"costumava jogar\". A forma é igual para todas as pessoas.",
              en: "*Used to* + verb is for past habits or situations that aren't true now: *I used to play tennis*. The form is the same for every person."
            },
            {
              pt: "Com *did*, perde o d: *Did you use to live here? She didn't use to like fish*.",
              en: "With *did*, it loses the d: *Did you use to live here? She didn't use to like fish*."
            },
            {
              pt: "Não serve para o presente: para isso, usa *usually*. Também não serve para algo que aconteceu uma só vez. E *be used to* + -ing é outra coisa: \"estar habituado a\".",
              en: "Don't use it for the present: use *usually*. Don't use it for something that happened once. And *be used to* + -ing is different: it means something is normal for you."
            }
          ],
          examples: [
            {
              en: "We used to live in a village.",
              pt: "Nós vivíamos numa aldeia.",
              note: { pt: "Já não vivemos lá.", en: "We don't live there now." }
            },
            {
              en: "He didn't use to drink coffee.",
              pt: "Ele não costumava beber café.",
              note: { pt: "Agora bebe. *Use*, sem d.", en: "He drinks it now. *Use*, without d." }
            },
            {
              en: "I usually walk to school.",
              pt: "Costumo ir a pé para a escola.",
              note: { pt: "Hábito atual: *usually*.", en: "A present habit: *usually*." }
            },
            {
              en: "She's used to working at night.",
              pt: "Ela está habituada a trabalhar à noite.",
              note: { pt: "*Be used to* + -ing.", en: "*Be used to* + -ing." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-used-to-001",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "choice",
            prompt: "I ___ play the piano, but I stopped.",
            options: ["used to", "use to", "was used to", "am used to"],
            answers: ["used to"],
            explanation: {
              pt: "É um hábito do passado que acabou: *used to* + verbo, com d.",
              en: "It is a past habit that ended: *used to* + verb, with d."
            }
          },
          {
            id: "b1-used-to-002",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "gap",
            prompt: "There ___ (be) a park here, but now it's a car park.",
            hint: { pt: "Usa used to.", en: "Use used to." },
            answers: ["used to be", "was"],
            explanation: { pt: "Era assim e deixou de ser: *used to be*.", en: "It was true before, but not now: *used to be*." }
          },
          {
            id: "b1-used-to-003",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "fix",
            prompt: "Did you used to live here?",
            answers: ["Did you use to live here?"],
            explanation: {
              pt: "O passado já está em *did*, por isso *use* perde o d.",
              en: "The past is already in *did*, so *use* loses the d."
            }
          },
          {
            id: "b1-used-to-004",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "order",
            tiles: ["my", "grandparents", "used", "to", "have", "a", "farm"],
            end: ".",
            answers: ["My grandparents used to have a farm"],
            explanation: {
              pt: "*Used to* também serve para situações, e não só para hábitos: *used to have*.",
              en: "*Used to* also works for situations, not only habits: *used to have*."
            }
          },
          {
            id: "b1-used-to-005",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "choice",
            prompt: "She didn't ___ like vegetables, but now she loves them.",
            options: ["used to", "using to", "uses to", "use to"],
            answers: ["use to"],
            explanation: { pt: "Depois de *didn't*, escreve-se *use to*, sem d.", en: "After *didn't* we write *use to*, without d." }
          },
          {
            id: "b1-used-to-006",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "translate",
            prompt: "Eu costumava jogar ténis.",
            answers: ["I used to play tennis."],
            explanation: {
              pt: "\"Costumava\" fala de um hábito passado: *used to* + *play*.",
              en: "For a past habit we say *used to* + *play*."
            }
          },
          {
            id: "b1-used-to-007",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "choice",
            prompt: "Nowadays I ___ get up at seven.",
            options: ["use to", "am used to", "usually", "used to"],
            answers: ["usually"],
            explanation: {
              pt: "*Nowadays* é \"hoje em dia\". Para hábitos do presente usa-se *usually*.",
              en: "*Nowadays* means now. For present habits we use *usually*."
            }
          },
          {
            id: "b1-used-to-008",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "gap",
            prompt: "What games ___ (you / play) when you were a child?",
            hint: { pt: "Usa used to.", en: "Use used to." },
            answers: ["did you use to play", "did you play"],
            explanation: {
              pt: "Na pergunta: *did* + pessoa + *use to* + verbo.",
              en: "In the question: *did* + person + *use to* + verb."
            }
          },
          {
            id: "b1-used-to-009",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "fix",
            prompt: "I use to go to bed early, but now I go to bed late.",
            answers: [
              "I used to go to bed early, but now I go to bed late.",
              "I used to go to bed early but now I go to bed late."
            ],
            explanation: {
              pt: "Fala do passado, em contraste com *now*, por isso leva d: *used to*.",
              en: "It is about the past, in contrast with *now*, so it needs the d: *used to*."
            }
          },
          {
            id: "b1-used-to-010",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "order",
            tiles: ["we", "didn't", "use", "to", "have", "a", "car"],
            end: ".",
            answers: ["We didn't use to have a car"],
            explanation: {
              pt: "Na negativa é *didn't use to*, sem d em *use*.",
              en: "The negative is *didn't use to*, without d in *use*."
            }
          },
          {
            id: "b1-used-to-011",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "choice",
            prompt: "We ___ to Madrid in May 2015.",
            options: ["were used to go", "went", "used to go", "use to go"],
            answers: ["went"],
            explanation: {
              pt: "Foi uma só vez, numa data. *Used to* é só para o que se repetia ou durava.",
              en: "It happened once, on a date. *Used to* is only for repeated actions or long situations."
            }
          },
          {
            id: "b1-used-to-012",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "gap",
            prompt: "He ___ (not / smile) much, but now he's very cheerful.",
            hint: { pt: "Usa used to.", en: "Use used to." },
            answers: ["didn't use to smile", "didn't smile", "did not use to smile", "did not smile"],
            explanation: {
              pt: "Mudou: antes não sorria, agora sorri. *Didn't use to* + verbo.",
              en: "He has changed: *didn't use to* + verb."
            }
          },
          {
            id: "b1-used-to-013",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "choice",
            prompt: "I'm from Norway, so I ___ cold weather. It's normal for me.",
            options: ["am used to", "used to", "use to", "was use to"],
            answers: ["am used to"],
            explanation: {
              pt: "\"Estar habituado a\" é *be used to*. Pode vir seguido de um nome.",
              en: "When something is normal for you, you *are used to* it. A noun can follow."
            }
          },
          {
            id: "b1-used-to-014",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "fix",
            prompt: "My dad used to working at night, but he changed jobs.",
            answers: [
              "My dad used to work at night, but he changed jobs.",
              "My dad was used to working at night, but he changed jobs.",
              "My dad used to work at night but he changed jobs.",
              "My dad was used to working at night but he changed jobs."
            ],
            explanation: {
              pt: "Num hábito passado, *used to* leva o verbo na forma base: *work*. O -ing só vem depois de *be used to*.",
              en: "For a past habit, *used to* takes the base verb: *work*. We only use -ing after *be used to*."
            }
          },
          {
            id: "b1-used-to-015",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "translate",
            prompt: "Havia um cinema aqui.",
            answers: [
              "There used to be a cinema here.",
              "There used to be a movie theater here.",
              "There used to be a movie theatre here.",
              "There was a cinema here.",
              "There was a movie theater here.",
              "There was a movie theatre here."
            ],
            explanation: {
              pt: "\"Havia\", algo que já não existe, é *there used to be*. *There was* também está certo.",
              en: "For something that isn't there now we say *there used to be*. *There was* is also correct."
            }
          },
          {
            id: "b1-used-to-016",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "order",
            tiles: ["did", "your", "parents", "use", "to", "read", "to", "you"],
            end: "?",
            answers: ["Did your parents use to read to you"],
            explanation: {
              pt: "*Did* + pessoa + *use to* + verbo. O segundo *to* pertence a *read to someone*.",
              en: "*Did* + person + *use to* + verb. The second *to* belongs to *read to someone*."
            }
          },
          {
            id: "b1-used-to-017",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "gap",
            prompt: "After a year in London, she is used to ___ (drive) on the left.",
            answers: ["driving"],
            explanation: {
              pt: "*Is used to* significa \"está habituada a\" e leva o verbo em -ing.",
              en: "*Is used to* means it is normal for her now, and it takes an -ing verb."
            }
          },
          {
            id: "b1-used-to-018",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "choice",
            prompt: "My uncle ___ in this factory for ten years before he retired.",
            options: ["used to working", "use to work", "is working", "worked"],
            answers: ["worked"],
            explanation: {
              pt: "Diz-se quanto tempo durou (*for ten years*), por isso usa-se o past simple.",
              en: "The sentence says how long it lasted (*for ten years*), so we use the past simple."
            }
          },
          {
            id: "b1-used-to-019",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "fix",
            prompt: "People didn't used to travel by plane so often.",
            answers: ["People didn't use to travel by plane so often.", "People did not use to travel by plane so often."],
            explanation: { pt: "Depois de *didn't*, *use* não leva d.", en: "After *didn't*, *use* has no d." }
          },
          {
            id: "b1-used-to-020",
            level: "B1",
            area: "grammar",
            topic: "used-to",
            type: "gap",
            prompt: "This building ___ (belong) to my family, but they sold it.",
            hint: { pt: "Usa used to.", en: "Use used to." },
            answers: ["used to belong", "belonged"],
            explanation: {
              pt: "Era da família e já não é: *used to belong*.",
              en: "It was theirs, but it isn't now: *used to belong*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "free-time",
        title: { pt: "Tempos livres", en: "Free time" },
        words: [
          {
            id: "b1-word-hang-out",
            en: "hang out",
            pt: "passar tempo, conviver",
            example: "We hang out at the beach in summer.",
            examplePt: "No verão, passamos tempo juntos na praia."
          },
          {
            id: "b1-word-join",
            en: "join",
            pt: "inscrever-se em, juntar-se a",
            example: "I joined a chess club.",
            examplePt: "Inscrevi-me num clube de xadrez."
          },
          {
            id: "b1-word-take-up",
            en: "take up",
            pt: "começar (um passatempo)",
            example: "My mum took up yoga last year.",
            examplePt: "A minha mãe começou a fazer ioga no ano passado."
          },
          {
            id: "b1-word-give-up",
            en: "give up",
            pt: "desistir de, deixar de",
            example: "Don't give up now!",
            examplePt: "Não desistas agora!"
          },
          {
            id: "b1-word-go-camping",
            en: "go camping",
            pt: "acampar",
            example: "They go camping every August.",
            examplePt: "Eles vão acampar todos os agostos."
          },
          {
            id: "b1-word-board-game",
            en: "board game",
            pt: "jogo de tabuleiro",
            example: "This board game takes two hours.",
            examplePt: "Este jogo de tabuleiro demora duas horas."
          },
          {
            id: "b1-word-volunteer",
            en: "volunteer",
            pt: "fazer voluntariado",
            example: "Nuno volunteers at the hospital.",
            examplePt: "O Nuno faz voluntariado no hospital."
          },
          {
            id: "b1-word-collect",
            en: "collect",
            pt: "colecionar",
            example: "Do you collect anything?",
            examplePt: "Colecionas alguma coisa?"
          },
          {
            id: "b1-word-be-keen-on",
            en: "be keen on",
            pt: "gostar muito de",
            example: "I'm not very keen on football.",
            examplePt: "Não gosto muito de futebol."
          },
          {
            id: "b1-word-outdoors",
            en: "outdoors",
            pt: "ao ar livre",
            example: "We had lunch outdoors.",
            examplePt: "Almoçámos ao ar livre."
          }
        ],
        exercises: [
          {
            id: "b1-free-time-001",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "match",
            pairsLang: "pt",
            pairs: [
              ["collect", "colecionar"],
              ["board game", "jogo de tabuleiro"],
              ["outdoors", "ao ar livre"],
              ["give up", "desistir"]
            ],
            explanation: {
              pt: "*Outdoors* termina em -s, mas não é plural. O contrário é *indoors*.",
              en: "*Outdoors* ends in -s, but it isn't plural. The opposite is *indoors*."
            }
          },
          {
            id: "b1-free-time-002",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "choice",
            prompt: "I'd like to ___ a running club.",
            options: ["go", "take", "join", "enter in"],
            answers: ["join"],
            explanation: {
              pt: "Tornar-se membro de um clube é *join*, sem preposição.",
              en: "To become a member of a club is *join*, without a preposition."
            }
          },
          {
            id: "b1-free-time-003",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "gap",
            prompt: "On Saturdays, I like to ___ out with my friends at the park.",
            hint: { pt: "Começa por ha.", en: "It starts with ha." },
            answers: ["hang"],
            explanation: {
              pt: "*Hang out* é passar tempo com amigos, de forma descontraída.",
              en: "To *hang out* is to spend relaxed time with friends."
            }
          },
          {
            id: "b1-free-time-004",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "choice",
            prompt: "She has ___ up photography. She bought her first camera last week.",
            options: ["hung", "taken", "given", "got"],
            answers: ["taken"],
            explanation: {
              pt: "Começar um passatempo é *take up*. *Give up* é o contrário: deixar.",
              en: "To start a hobby is *take up*. *Give up* is the opposite."
            }
          },
          {
            id: "b1-free-time-005",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "order",
            tiles: ["my", "cousin", "is", "very", "keen", "on", "old", "films"],
            end: ".",
            answers: ["My cousin is very keen on old films"],
            explanation: {
              pt: "*Be keen on* é gostar muito de algo. Usa-se sempre com *on*.",
              en: "To *be keen on* something is to like it a lot. We always use *on*."
            }
          },
          {
            id: "b1-free-time-006",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "fix",
            prompt: "He gave up to play football last year.",
            answers: ["He gave up playing football last year.", "He gave up football last year."],
            explanation: {
              pt: "Depois de *give up*, o verbo vai para -ing: *gave up playing*.",
              en: "After *give up*, the verb takes -ing: *gave up playing*."
            }
          },
          {
            id: "b1-free-time-007",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "gap",
            prompt: "He ___ old coins. He has more than 200.",
            hint: { pt: "Começa por c.", en: "It starts with c." },
            answers: ["collects"],
            explanation: {
              pt: "Colecionar é *collect*. Com *he*, leva -s.",
              en: "To keep many things of the same kind is to *collect* them. With *he*, it takes -s."
            }
          },
          {
            id: "b1-free-time-008",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["take up", "start a new hobby"],
              ["volunteer", "work without being paid"],
              ["hang out", "spend relaxed time with friends"],
              ["be keen on", "like something a lot"]
            ],
            explanation: {
              pt: "*Volunteer* pode ser verbo ou nome: *I volunteer, I'm a volunteer*.",
              en: "*Volunteer* can be a verb or a noun: *I volunteer, I'm a volunteer*."
            }
          },
          {
            id: "b1-free-time-009",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "choice",
            prompt: "On Sundays, I ___ at an animal shelter. I don't get paid.",
            options: ["volunteer", "employ", "collect", "earn"],
            answers: ["volunteer"],
            explanation: {
              pt: "Trabalhar sem receber é fazer voluntariado: *volunteer*.",
              en: "To work without being paid is to *volunteer*."
            }
          },
          {
            id: "b1-free-time-010",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "translate",
            prompt: "Vamos acampar este fim de semana.",
            answers: [
              "We're going camping this weekend.",
              "We're going to go camping this weekend.",
              "Let's go camping this weekend.",
              "We're going to camp this weekend.",
              "We are going camping this weekend.",
              "We are going to go camping this weekend.",
              "We are going to camp this weekend."
            ],
            explanation: {
              pt: "\"Acampar\" é *go camping*. Pode ser um plano (*We're going*) ou uma sugestão (*Let's go*).",
              en: "The usual phrase is *go camping*. It can be a plan (*We're going*) or a suggestion (*Let's go*)."
            }
          },
          {
            id: "b1-free-time-011",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "gap",
            prompt: "I prefer to do sport ___, in the fresh air.",
            hint: { pt: "Começa por out.", en: "It starts with out." },
            answers: ["outdoors", "outside"],
            explanation: {
              pt: "\"Ao ar livre\" é *outdoors*. *Outside* também está certo.",
              en: "In the fresh air means *outdoors*. *Outside* is also correct."
            }
          },
          {
            id: "b1-free-time-012",
            level: "B1",
            area: "vocabulary",
            topic: "free-time",
            type: "choice",
            prompt: "Don't ___ up! You're learning fast.",
            options: ["take", "hang", "join", "give"],
            answers: ["give"],
            explanation: {
              pt: "\"Desistir\" é *give up*. *Don't give up!* é uma frase muito comum para animar alguém.",
              en: "To stop trying is *give up*. *Don't give up!* is a common way to encourage someone."
            }
          }
        ]
      }
    },
    {
      id: "b1-7",
      headline: undefined,
      title: { pt: "Verbos com partícula", en: "Verbs with particles" },
      grammar: {
        topic: "phrasal-verbs",
        title: { pt: "Phrasal verbs e verbos com preposição", en: "Phrasal and prepositional verbs" },
        lesson: {
          points: [
            {
              pt: "Num phrasal verb, uma palavra pequena muda o sentido do verbo: *look* é \"olhar\", *look after* é \"tomar conta de\" e *look for* é \"procurar\". Aprende-os como uma só expressão.",
              en: "In a phrasal verb, a small word changes the meaning of the verb: *look after* means take care of, and *look for* means try to find. Learn them as one expression."
            },
            {
              pt: "Muitos podem separar-se: *turn off the light* ou *turn the light off*. Com *it, him, them*, a palavra vai sempre para o meio: *turn it off*, nunca *turn off it*.",
              en: "Many can be separated: *turn off the light* or *turn the light off*. With *it, him, them*, the word always goes in the middle: *turn it off*, never *turn off it*."
            },
            {
              pt: "Outros nunca se separam: *look after her*. E há verbos com uma preposição fixa, muitas vezes diferente da portuguesa: *wait for, listen to, depend on*.",
              en: "Others never separate: *look after her*. And some verbs always take the same preposition: *wait for, listen to, depend on*."
            }
          ],
          examples: [
            {
              en: "Can you turn the TV off?",
              pt: "Podes desligar a televisão?",
              note: { pt: "Também se diz *turn off the TV*.", en: "We also say *turn off the TV*." }
            },
            {
              en: "Your phone is ringing. Pick it up!",
              pt: "O teu telemóvel está a tocar. Atende!",
              note: { pt: "*It* fica no meio.", en: "*It* goes in the middle." }
            },
            {
              en: "He looks after his nephews.",
              pt: "Ele toma conta dos sobrinhos.",
              note: { pt: "*Look after* não se separa.", en: "*Look after* doesn't separate." }
            },
            {
              en: "We're waiting for the bus.",
              pt: "Estamos à espera do autocarro.",
              note: { pt: "*Wait* leva *for*.", en: "*Wait* takes *for*." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-phrasal-verbs-001",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "choice",
            prompt: "I can't find my glasses. Can you help me look ___ them?",
            options: ["at", "up", "for", "after"],
            answers: ["for"],
            explanation: {
              pt: "\"Procurar\" é *look for*. *Look after* é tomar conta de alguém.",
              en: "To try to find something is *look for*. *Look after* means take care of."
            }
          },
          {
            id: "b1-phrasal-verbs-002",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "gap",
            prompt: "Please turn ___ the light when you leave the room. We need to save energy.",
            answers: ["off", "out"],
            explanation: {
              pt: "\"Desligar\" é *turn off*. \"Ligar\" é *turn on*.",
              en: "To stop a light or machine is *turn off*. The opposite is *turn on*."
            }
          },
          {
            id: "b1-phrasal-verbs-003",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "choice",
            prompt: "The music is too loud. Please ___.",
            options: ["turn it to down", "turn it down", "turn down it", "down turn it"],
            answers: ["turn it down"],
            explanation: {
              pt: "Com *it*, a palavra vai para o meio: *turn it down*, baixar o som.",
              en: "With *it*, the word goes in the middle: *turn it down*, make it quieter."
            }
          },
          {
            id: "b1-phrasal-verbs-004",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "order",
            tiles: ["she", "looks", "after", "her", "little", "brother"],
            end: ".",
            answers: ["She looks after her little brother"],
            explanation: {
              pt: "*Look after* é tomar conta de. As duas palavras ficam sempre juntas.",
              en: "*Look after* means take care of. The two words always stay together."
            }
          },
          {
            id: "b1-phrasal-verbs-005",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "fix",
            prompt: "Wait me, please!",
            answers: ["Wait for me, please!", "Wait for me please!"],
            explanation: {
              pt: "Em português esperamos \"por\" alguém ou \"alguém\"; em inglês é sempre *wait for*.",
              en: "Before a person or thing, we always say *wait for*."
            }
          },
          {
            id: "b1-phrasal-verbs-006",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "gap",
            prompt: "It's cold outside. Put ___ your coat.",
            answers: ["on"],
            explanation: {
              pt: "Vestir ou calçar algo é *put on*. Tirar é *take off*.",
              en: "To start wearing something is *put on*. The opposite is *take off*."
            }
          },
          {
            id: "b1-phrasal-verbs-007",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "choice",
            prompt: "We've run ___ of milk. I'll buy some.",
            options: ["out", "off", "away", "up"],
            answers: ["out"],
            explanation: {
              pt: "*Run out of* é ficar sem algo, por se ter acabado.",
              en: "To *run out of* something is to have none left."
            }
          },
          {
            id: "b1-phrasal-verbs-008",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "fix",
            prompt: "My plans depend of the weather.",
            answers: ["My plans depend on the weather."],
            explanation: {
              pt: "\"Depender de\" é *depend on*. Nunca se usa *of*.",
              en: "The correct preposition is *on*: *depend on*. We never use *of*."
            }
          },
          {
            id: "b1-phrasal-verbs-009",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "order",
            tiles: ["can", "you", "pick", "me", "up", "at", "the", "station"],
            end: "?",
            answers: ["Can you pick me up at the station"],
            explanation: {
              pt: "*Pick up* é ir buscar alguém. O pronome *me* fica no meio.",
              en: "To *pick someone up* is to collect them. The pronoun *me* goes in the middle."
            }
          },
          {
            id: "b1-phrasal-verbs-010",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "translate",
            prompt: "Estou à procura das minhas chaves.",
            answers: [
              "I'm looking for my keys.",
              "I'm searching for my keys.",
              "I am looking for my keys.",
              "I am searching for my keys."
            ],
            explanation: {
              pt: "\"Estar à procura de\" é *be looking for*. *Search* também existe, mas é mais formal.",
              en: "To try to find something is *look for*. *Search for* is more formal."
            }
          },
          {
            id: "b1-phrasal-verbs-011",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "choice",
            prompt: "I'm looking forward to ___ you next week.",
            options: ["see", "saw", "be seeing", "seeing"],
            answers: ["seeing"],
            explanation: {
              pt: "Em *look forward to*, o *to* é uma preposição, por isso segue-se -ing.",
              en: "In *look forward to*, the *to* is a preposition, so we use -ing after it."
            }
          },
          {
            id: "b1-phrasal-verbs-012",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "gap",
            prompt: "I'm going to give ___ smoking. It's bad for me.",
            answers: ["up"],
            explanation: {
              pt: "Deixar de fazer algo é *give up* + verbo em -ing.",
              en: "To stop doing something is *give up* + -ing."
            }
          },
          {
            id: "b1-phrasal-verbs-013",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "choice",
            prompt: "\"Where are my shoes?\" \"In the wardrobe. I ___.\"",
            options: ["away put them", "put them to away", "put them away", "put away them"],
            answers: ["put them away"],
            explanation: {
              pt: "*Put away* é arrumar no lugar. Com *them*, a palavra vai para o meio.",
              en: "To *put away* is to put something in its place. *Them* goes in the middle."
            }
          },
          {
            id: "b1-phrasal-verbs-014",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "fix",
            prompt: "I always listen music on the bus.",
            answers: ["I always listen to music on the bus."],
            explanation: {
              pt: "*Listen* precisa de *to* antes daquilo que se ouve: *listen to music*.",
              en: "*Listen* needs *to* before the thing you hear: *listen to music*."
            }
          },
          {
            id: "b1-phrasal-verbs-015",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "gap",
            prompt: "Please fill ___ this form with your name and address.",
            answers: ["in", "out"],
            explanation: {
              pt: "Preencher um formulário é *fill in* ou, sobretudo nos Estados Unidos, *fill out*.",
              en: "To complete a form is *fill in* or, especially in the United States, *fill out*."
            }
          },
          {
            id: "b1-phrasal-verbs-016",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "order",
            tiles: ["he", "took", "off", "his", "coat", "and", "sat", "down"],
            end: ".",
            answers: [
              "He took off his coat and sat down",
              "He took his coat off and sat down",
              "He sat down and took off his coat",
              "He sat down and took his coat off"
            ],
            explanation: {
              pt: "*Take off* é tirar roupa ou calçado. Pode separar-se: *took his coat off*.",
              en: "To *take off* clothes or shoes is to remove them. You can separate it: *took his coat off*."
            }
          },
          {
            id: "b1-phrasal-verbs-017",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "choice",
            prompt: "How did you find ___ about the party?",
            options: ["for", "out", "up", "on"],
            answers: ["out"],
            explanation: {
              pt: "*Find out* é descobrir ou ficar a saber uma informação.",
              en: "To *find out* is to get information you didn't have."
            }
          },
          {
            id: "b1-phrasal-verbs-018",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "translate",
            prompt: "Ele toma conta da avó.",
            answers: [
              "He looks after his grandmother.",
              "He looks after his grandma.",
              "He looks after his gran.",
              "He looks after his granny.",
              "He is looking after his grandmother.",
              "He is looking after his grandma.",
              "He is looking after his gran.",
              "He is looking after his granny.",
              "He takes care of his grandmother.",
              "He takes care of his grandma.",
              "He takes care of his gran.",
              "He takes care of his granny.",
              "He is taking care of his grandmother.",
              "He is taking care of his grandma.",
              "He is taking care of his gran.",
              "He is taking care of his granny.",
              "He's looking after his grandmother.",
              "He's looking after his grandma.",
              "He's looking after his gran.",
              "He's looking after his granny.",
              "He's taking care of his grandmother.",
              "He's taking care of his grandma.",
              "He's taking care of his gran.",
              "He's taking care of his granny."
            ],
            explanation: {
              pt: "\"Tomar conta de\" é *look after* ou *take care of*. É preciso *his*, a avó dele.",
              en: "We say *look after* or *take care of*. We need *his* before *grandmother*."
            }
          },
          {
            id: "b1-phrasal-verbs-019",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "gap",
            prompt: "I borrowed this book from Ana. I need to give it ___ to her.",
            answers: ["back"],
            explanation: {
              pt: "Devolver é *give back*. Com *it*, fica *give it back*.",
              en: "To return something is *give back*. With *it*, we say *give it back*."
            }
          },
          {
            id: "b1-phrasal-verbs-020",
            level: "B1",
            area: "grammar",
            topic: "phrasal-verbs",
            type: "fix",
            prompt: "I'll look up it in the dictionary.",
            answers: ["I'll look it up in the dictionary.", "I will look it up in the dictionary."],
            explanation: {
              pt: "*Look up* é procurar uma informação. O *it* tem de ficar no meio: *look it up*.",
              en: "To *look up* a word is to find information about it. *It* must go in the middle: *look it up*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "relationships",
        title: { pt: "Relações com os outros", en: "Relationships" },
        words: [
          {
            id: "b1-word-get-on-with",
            en: "get on with",
            pt: "dar-se bem com",
            example: "Do you get on with your cousins?",
            examplePt: "Dás-te bem com os teus primos?"
          },
          {
            id: "b1-word-fall-out",
            en: "fall out",
            pt: "zangar-se, cortar relações",
            example: "They fell out over money.",
            examplePt: "Zangaram-se por causa de dinheiro."
          },
          {
            id: "b1-word-make-up",
            en: "make up",
            pt: "fazer as pazes",
            example: "Let's make up and be friends.",
            examplePt: "Vamos fazer as pazes e ser amigos."
          },
          {
            id: "b1-word-break-up",
            en: "break up",
            pt: "acabar (um namoro)",
            example: "Marta and Rui broke up in June.",
            examplePt: "A Marta e o Rui acabaram em junho."
          },
          {
            id: "b1-word-trust",
            en: "trust",
            pt: "confiar em",
            example: "I trust my best friend.",
            examplePt: "Confio no meu melhor amigo."
          },
          {
            id: "b1-word-argue",
            en: "argue",
            pt: "discutir (zangado)",
            example: "My brothers argue about everything.",
            examplePt: "Os meus irmãos discutem por tudo."
          },
          {
            id: "b1-word-have-in-common",
            en: "have in common",
            pt: "ter em comum",
            example: "What do you two have in common?",
            examplePt: "O que é que vocês os dois têm em comum?"
          },
          {
            id: "b1-word-get-married",
            en: "get married",
            pt: "casar-se",
            example: "They're getting married in spring.",
            examplePt: "Vão casar-se na primavera."
          },
          {
            id: "b1-word-close-friend",
            en: "close friend",
            pt: "amigo íntimo, grande amigo",
            example: "I only have two close friends.",
            examplePt: "Só tenho dois grandes amigos."
          },
          {
            id: "b1-word-introduce",
            en: "introduce",
            pt: "apresentar (pessoas)",
            example: "She introduced me to her parents.",
            examplePt: "Ela apresentou-me aos pais."
          }
        ],
        exercises: [
          {
            id: "b1-relationships-001",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "match",
            pairsLang: "pt",
            pairs: [["trust", "confiar em"], ["argue", "discutir"], ["get married", "casar-se"], ["introduce", "apresentar"]],
            explanation: { pt: "*Trust* não leva preposição: *I trust you*.", en: "*Trust* takes no preposition: *I trust you*." }
          },
          {
            id: "b1-relationships-002",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "choice",
            prompt: "My parents got ___ in 1995.",
            options: ["married", "marry", "marriage", "wedding"],
            answers: ["married"],
            explanation: {
              pt: "\"Casar-se\" é *get married*. *Wedding* é a festa e *marriage* é o casamento, a vida em comum.",
              en: "The phrase is *get married*. The *wedding* is the ceremony, and the *marriage* is the life together."
            }
          },
          {
            id: "b1-relationships-003",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "gap",
            prompt: "We're both quiet and we both love hiking. We have a lot in ___.",
            hint: { pt: "Começa por c.", en: "It starts with c." },
            answers: ["common"],
            explanation: {
              pt: "\"Em comum\" é *in common*: *have a lot in common*.",
              en: "When you like the same things, you have a lot *in common*."
            }
          },
          {
            id: "b1-relationships-004",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "choice",
            prompt: "I ___ with my brother yesterday. We both shouted.",
            options: ["discussed", "told", "said", "argued"],
            answers: ["argued"],
            explanation: {
              pt: "Discutir, zangado, é *argue with*. *Discuss* é falar calmamente sobre um assunto.",
              en: "When people shout, they *argue*. To *discuss* is to talk calmly about something."
            }
          },
          {
            id: "b1-relationships-005",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "order",
            tiles: ["I", "get", "on", "well", "with", "my", "sister"],
            end: ".",
            answers: ["I get on well with my sister"],
            explanation: {
              pt: "*Get on with* é dar-se bem com alguém. *Well* vem antes de *with*.",
              en: "To *get on with* someone is to have a good relationship. *Well* goes before *with*."
            }
          },
          {
            id: "b1-relationships-006",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "fix",
            prompt: "She is married with a Spanish man.",
            answers: ["She is married to a Spanish man.", "She's married to a Spanish man."],
            explanation: {
              pt: "\"Casada com\" é *married to*, e não *with*.",
              en: "The correct preposition is *to*: *married to* someone."
            }
          },
          {
            id: "b1-relationships-007",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "gap",
            prompt: "They had an argument on Monday, but they ___ up the next day and are friends again.",
            hint: { pt: "Começa por m.", en: "It starts with m." },
            answers: ["made"],
            explanation: {
              pt: "Fazer as pazes é *make up*. No passado, *made up*.",
              en: "To become friends again is *make up*. The past is *made up*."
            }
          },
          {
            id: "b1-relationships-008",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["fall out", "stop being friends after an argument"],
              ["break up", "end a romantic relationship"],
              ["close friend", "a person you know and like very well"],
              ["trust", "believe that someone is honest"]
            ],
            explanation: {
              pt: "*Fall out* usa-se com amigos ou família. *Break up* é para casais.",
              en: "Friends or family *fall out*. Couples *break up*."
            }
          },
          {
            id: "b1-relationships-009",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "choice",
            prompt: "Let me ___ you to my wife. Clara, this is Tom.",
            options: ["know", "meet", "introduce", "present"],
            answers: ["introduce"],
            explanation: {
              pt: "Apresentar uma pessoa a outra é *introduce*. *Present* é mostrar um trabalho ou um programa.",
              en: "To help two people meet is *introduce*. You *present* your work or a show."
            }
          },
          {
            id: "b1-relationships-010",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "translate",
            prompt: "Dou-me bem com os meus colegas.",
            answers: [
              "I get on well with my colleagues.",
              "I get on with my colleagues.",
              "I get on well with my classmates.",
              "I get on with my classmates.",
              "I get on well with my workmates.",
              "I get on with my workmates.",
              "I get on well with my co-workers.",
              "I get on with my co-workers.",
              "I get on well with my coworkers.",
              "I get on with my coworkers.",
              "I get along well with my colleagues.",
              "I get along with my colleagues.",
              "I get along well with my classmates.",
              "I get along with my classmates.",
              "I get along well with my workmates.",
              "I get along with my workmates.",
              "I get along well with my co-workers.",
              "I get along with my co-workers.",
              "I get along well with my coworkers.",
              "I get along with my coworkers."
            ],
            explanation: {
              pt: "\"Dar-se bem com\" é *get on well with*. Colegas de trabalho são *colleagues*; de turma, *classmates*.",
              en: "The phrase is *get on well with*. People at work are *colleagues*; at school, *classmates*."
            }
          },
          {
            id: "b1-relationships-011",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "gap",
            prompt: "I can tell her all my secrets because I ___ her.",
            hint: { pt: "Começa por t.", en: "It starts with t." },
            answers: ["trust"],
            explanation: {
              pt: "Confiar em alguém é *trust*, sem preposição.",
              en: "When you believe someone is honest, you *trust* them."
            }
          },
          {
            id: "b1-relationships-012",
            level: "B1",
            area: "vocabulary",
            topic: "relationships",
            type: "choice",
            prompt: "Sara and Leo aren't together now. They ___ up last month.",
            options: ["got", "broke", "made", "grew"],
            answers: ["broke"],
            explanation: {
              pt: "Acabar um namoro é *break up*. No passado, *broke up*.",
              en: "To end a romantic relationship is *break up*. The past is *broke up*."
            }
          }
        ]
      }
    },
    {
      id: "b1-8",
      headline: undefined,
      title: { pt: "Igual, demais ou suficiente", en: "The same, too much or enough" },
      grammar: {
        topic: "as-too-enough",
        title: { pt: "as...as, too...to, enough to", en: "as...as, too...to, enough to" },
        lesson: {
          points: [
            {
              pt: "*As* + adjetivo + *as* diz que duas coisas são iguais: *as tall as me*. *Not as ... as* é o nosso \"não é tão ... como\": *It isn't as cold as yesterday*. O adjetivo não muda.",
              en: "*As* + adjective + *as* says two things are equal: *as tall as me*. *Not as ... as* says one is less: *It isn't as cold as yesterday*. The adjective doesn't change."
            },
            {
              pt: "*Too* é \"demasiado\" e vem antes do adjetivo: *too small*. Com nomes, usa *too much* ou *too many*: *too much noise, too many cars*. Podes juntar *to* + verbo: *too tired to cook*.",
              en: "*Too* means more than is good, and goes before the adjective: *too small*. With nouns, use *too much* or *too many*: *too much noise, too many cars*. You can add *to* + verb: *too tired to cook*."
            },
            {
              pt: "*Enough* é \"suficiente\". Vem depois do adjetivo, mas antes do nome: *old enough*, *enough money*. *Not old enough to drive* = ainda não tem idade para conduzir.",
              en: "*Enough* means as much as you need. It goes after an adjective but before a noun: *old enough*, *enough money*. You can add *to* + verb: *not old enough to drive*."
            }
          ],
          examples: [
            {
              en: "My bag is as heavy as yours.",
              pt: "A minha mala é tão pesada como a tua.",
              note: { pt: "São iguais.", en: "They are equal." }
            },
            {
              en: "This sofa is too big for the room.",
              pt: "Este sofá é demasiado grande para a sala.",
              note: { pt: "*Too* + adjetivo.", en: "*Too* + adjective." }
            },
            {
              en: "He isn't fast enough to win.",
              pt: "Ele não é suficientemente rápido para ganhar.",
              note: { pt: "Adjetivo + *enough*.", en: "Adjective + *enough*." }
            },
            {
              en: "Are there enough chairs?",
              pt: "Há cadeiras suficientes?",
              note: { pt: "*Enough* + nome.", en: "*Enough* + noun." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-as-too-enough-001",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "choice",
            prompt: "Leo is as ___ as his father.",
            options: ["tall", "taller", "tallest", "more tall"],
            answers: ["tall"],
            explanation: {
              pt: "Entre *as* e *as*, o adjetivo fica na forma simples: *tall*.",
              en: "Between *as* and *as*, the adjective stays in its simple form: *tall*."
            }
          },
          {
            id: "b1-as-too-enough-002",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "gap",
            prompt: "This coat isn't ___ (warm) as my old one.",
            answers: ["as warm", "so warm"],
            explanation: {
              pt: "\"Não é tão quente como\" é *isn't as warm as*.",
              en: "To say one is less warm, we use *isn't as warm as*."
            }
          },
          {
            id: "b1-as-too-enough-003",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "order",
            tiles: ["the", "film", "wasn't", "as", "good", "as", "the", "book"],
            end: ".",
            answers: ["The film wasn't as good as the book", "The book wasn't as good as the film"],
            explanation: {
              pt: "*Not as good as* diz que um é pior do que o outro. *Good* não muda.",
              en: "*Not as good as* says one is worse than the other. *Good* doesn't change."
            }
          },
          {
            id: "b1-as-too-enough-004",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "choice",
            prompt: "I'm ___ tired to go out tonight.",
            options: ["enough", "very", "so", "too"],
            answers: ["too"],
            explanation: {
              pt: "*Too* + adjetivo + *to* + verbo: o cansaço é tanto que não saio.",
              en: "*Too* + adjective + *to* + verb: I am so tired that I won't go out."
            }
          },
          {
            id: "b1-as-too-enough-005",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "fix",
            prompt: "She isn't enough old to drive.",
            answers: ["She isn't old enough to drive.", "She is not old enough to drive.", "She's not old enough to drive."],
            explanation: {
              pt: "*Enough* vem depois do adjetivo: *old enough*.",
              en: "*Enough* goes after the adjective: *old enough*."
            }
          },
          {
            id: "b1-as-too-enough-006",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "gap",
            prompt: "There isn't ___ milk for everyone. We need to buy more.",
            hint: { pt: "Escolhe entre too e enough.", en: "Choose too or enough." },
            answers: ["enough"],
            explanation: {
              pt: "Falta leite: *not enough*. Antes de um nome, *enough* vem primeiro.",
              en: "We need more milk: *not enough*. *Enough* goes before a noun."
            }
          },
          {
            id: "b1-as-too-enough-007",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "translate",
            prompt: "O café está demasiado quente para beber.",
            answers: ["The coffee is too hot to drink."],
            explanation: {
              pt: "\"Demasiado quente para\" é *too hot to* + verbo.",
              en: "We use *too* + adjective + *to* + verb: *too hot to drink*."
            }
          },
          {
            id: "b1-as-too-enough-008",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "choice",
            prompt: "The shelf is too high ___.",
            options: ["that I reach", "to me reach", "for me to reach", "for me reach"],
            answers: ["for me to reach"],
            explanation: {
              pt: "Para dizer \"para mim\", põe-se *for me* antes de *to* + verbo.",
              en: "To say who has the problem, we put *for me* before *to* + verb."
            }
          },
          {
            id: "b1-as-too-enough-009",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "fix",
            prompt: "This exercise is as difficult than the last one.",
            answers: ["This exercise is as difficult as the last one.", "This exercise is more difficult than the last one."],
            explanation: {
              pt: "*As* combina com *as*, e *more* combina com *than*. Não se misturam.",
              en: "*As* goes with *as*, and *more* goes with *than*. We don't mix them."
            }
          },
          {
            id: "b1-as-too-enough-010",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "order",
            tiles: ["he", "isn't", "strong", "enough", "to", "lift", "this", "box"],
            end: ".",
            answers: ["He isn't strong enough to lift this box"],
            explanation: { pt: "Adjetivo + *enough* + *to* + verbo.", en: "Adjective + *enough* + *to* + verb." }
          },
          {
            id: "b1-as-too-enough-011",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "choice",
            prompt: "Do we have ___ to buy the tickets?",
            options: ["enough of money", "enough money", "money enough", "too money"],
            answers: ["enough money"],
            explanation: {
              pt: "Com um nome, *enough* vem antes: *enough money*.",
              en: "With a noun, *enough* goes first: *enough money*."
            }
          },
          {
            id: "b1-as-too-enough-012",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "gap",
            prompt: "I'll take this bag. It isn't ___ (expensive) as that one.",
            answers: ["as expensive", "so expensive"],
            explanation: {
              pt: "*Not as expensive as* significa \"mais barato do que\".",
              en: "*Not as expensive as* means cheaper than."
            }
          },
          {
            id: "b1-as-too-enough-013",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "fix",
            prompt: "The soup is too much salty.",
            answers: ["The soup is too salty.", "The soup is much too salty."],
            explanation: {
              pt: "Antes de um adjetivo usa-se só *too*. *Too much* é para nomes: *too much salt*.",
              en: "Before an adjective we only use *too*. *Too much* is for nouns: *too much salt*."
            }
          },
          {
            id: "b1-as-too-enough-014",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "choice",
            prompt: "Both phones cost €300. The new one is ___ the old one.",
            options: ["as expensive as", "more expensive than", "not as expensive as", "less expensive than"],
            answers: ["as expensive as"],
            explanation: { pt: "Custam o mesmo, por isso usa-se *as ... as*.", en: "They cost the same, so we use *as ... as*." }
          },
          {
            id: "b1-as-too-enough-015",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "gap",
            prompt: "You're driving ___ fast! Slow down!",
            hint: { pt: "Escolhe entre too e enough.", en: "Choose too or enough." },
            answers: ["too"],
            explanation: { pt: "Mais depressa do que devias: *too fast*.", en: "Faster than is safe: *too fast*." }
          },
          {
            id: "b1-as-too-enough-016",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "order",
            tiles: ["the", "water", "is", "too", "cold", "to", "swim", "in"],
            end: ".",
            answers: ["The water is too cold to swim in", "To swim in the water is too cold"],
            explanation: {
              pt: "*Too cold to swim in*: a preposição *in* fica no fim.",
              en: "*Too cold to swim in*: the preposition *in* stays at the end."
            }
          },
          {
            id: "b1-as-too-enough-017",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "translate",
            prompt: "Ela não é tão alta como eu.",
            answers: [
              "She isn't as tall as me.",
              "She isn't as tall as I am.",
              "She isn't as tall as I.",
              "She isn't so tall as me.",
              "She isn't so tall as I am.",
              "She isn't so tall as I.",
              "She is not as tall as me.",
              "She is not as tall as I am.",
              "She is not as tall as I.",
              "She is not so tall as me.",
              "She is not so tall as I am.",
              "She is not so tall as I.",
              "She's not as tall as me.",
              "She's not as tall as I am.",
              "She's not as tall as I.",
              "She's not so tall as me.",
              "She's not so tall as I am.",
              "She's not so tall as I."
            ],
            explanation: {
              pt: "\"Não tão ... como\" é *not as ... as*. No dia a dia diz-se *as me*.",
              en: "We use *not as ... as*. In everyday English we say *as me*."
            }
          },
          {
            id: "b1-as-too-enough-018",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "choice",
            prompt: "There are too ___ people in this lift.",
            options: ["much", "enough", "more", "many"],
            answers: ["many"],
            explanation: { pt: "*People* é plural, por isso usa-se *too many*.", en: "*People* is plural, so we use *too many*." }
          },
          {
            id: "b1-as-too-enough-019",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "gap",
            prompt: "Is the room big ___ for ten people?",
            hint: { pt: "Escolhe entre too e enough.", en: "Choose too or enough." },
            answers: ["enough"],
            explanation: {
              pt: "Depois do adjetivo usa-se *enough*: \"suficientemente grande\".",
              en: "After an adjective we use *enough*: *big enough*."
            }
          },
          {
            id: "b1-as-too-enough-020",
            level: "B1",
            area: "grammar",
            topic: "as-too-enough",
            type: "fix",
            prompt: "I don't have time enough to finish.",
            answers: ["I don't have enough time to finish.", "I do not have enough time to finish."],
            explanation: {
              pt: "Com um nome, *enough* vem antes: *enough time*.",
              en: "With a noun, *enough* goes before it: *enough time*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "clothes",
        title: { pt: "Roupa", en: "Clothes" },
        words: [
          {
            id: "b1-word-sleeve",
            en: "sleeve",
            pt: "manga (de roupa)",
            example: "This shirt has short sleeves.",
            examplePt: "Esta camisa tem mangas curtas."
          },
          {
            id: "b1-word-pocket",
            en: "pocket",
            pt: "bolso",
            example: "Check your pockets for the keys.",
            examplePt: "Vê se tens as chaves nos bolsos."
          },
          {
            id: "b1-word-button",
            en: "button",
            pt: "botão",
            example: "I lost a button from my coat.",
            examplePt: "Perdi um botão do casaco."
          },
          {
            id: "b1-word-tight",
            en: "tight",
            pt: "apertado, justo",
            example: "My new boots are a bit tight.",
            examplePt: "As minhas botas novas estão um pouco apertadas."
          },
          {
            id: "b1-word-loose",
            en: "loose",
            pt: "largo, folgado",
            example: "In summer I wear loose clothes.",
            examplePt: "No verão uso roupa larga."
          },
          {
            id: "b1-word-fit",
            en: "fit",
            pt: "servir (no tamanho)",
            example: "Does the jacket fit you?",
            examplePt: "O casaco serve-te?"
          },
          {
            id: "b1-word-suit",
            en: "suit",
            pt: "ficar bem a",
            example: "Short hair suits her.",
            examplePt: "O cabelo curto fica-lhe bem."
          },
          {
            id: "b1-word-old-fashioned",
            en: "old-fashioned",
            pt: "antiquado",
            example: "He wears old-fashioned hats.",
            examplePt: "Ele usa chapéus antiquados."
          },
          {
            id: "b1-word-second-hand",
            en: "second-hand",
            pt: "em segunda mão",
            example: "I found this dress in a second-hand shop.",
            examplePt: "Encontrei este vestido numa loja de segunda mão."
          },
          {
            id: "b1-word-cotton",
            en: "cotton",
            pt: "algodão",
            example: "Cotton is better than plastic in hot weather.",
            examplePt: "O algodão é melhor do que o plástico quando está calor."
          }
        ],
        exercises: [
          {
            id: "b1-clothes-001",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "match",
            pairsLang: "pt",
            pairs: [["sleeve", "manga"], ["pocket", "bolso"], ["tight", "apertado"], ["cotton", "algodão"]],
            explanation: {
              pt: "*Sleeve* é a manga da roupa. O fruto é *mango*.",
              en: "A *sleeve* covers your arm. A *pocket* is for keys or money."
            }
          },
          {
            id: "b1-clothes-002",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "choice",
            prompt: "These jeans are too ___. I can't close the button.",
            options: ["old-fashioned", "second-hand", "tight", "loose"],
            answers: ["tight"],
            explanation: {
              pt: "Se não fecham, estão apertadas: *tight*. O contrário é *loose*.",
              en: "If you can't close them, they are *tight*. The opposite is *loose*."
            }
          },
          {
            id: "b1-clothes-003",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "gap",
            prompt: "It's cold, so put your hands in your coat ___.",
            hint: { pt: "Começa por p.", en: "It starts with p." },
            answers: ["pockets", "pocket"],
            explanation: {
              pt: "Os bolsos são *pockets*. *Purse* e *bag* são outra coisa.",
              en: "The parts of a coat where you put your hands are *pockets*."
            }
          },
          {
            id: "b1-clothes-004",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "choice",
            prompt: "These shoes don't ___. I need a bigger size.",
            options: ["enter", "fit", "suit", "match"],
            answers: ["fit"],
            explanation: {
              pt: "Servir no tamanho é *fit*. *Suit* é ficar bem a alguém.",
              en: "To be the right size is *fit*. To look good on someone is *suit*."
            }
          },
          {
            id: "b1-clothes-005",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "order",
            tiles: ["that", "colour", "really", "suits", "you"],
            end: ".",
            answers: ["That colour really suits you"],
            explanation: {
              pt: "*Suit* leva a pessoa a seguir, sem preposição: *suits you*.",
              en: "*Suit* is followed by the person, without a preposition: *suits you*."
            }
          },
          {
            id: "b1-clothes-006",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "fix",
            prompt: "I bought a T-shirt of cotton.",
            answers: [
              "I bought a cotton T-shirt.",
              "I bought a cotton tshirt.",
              "I bought a cotton T shirt.",
              "I bought a T-shirt made of cotton.",
              "I bought a T-shirt made from cotton."
            ],
            explanation: {
              pt: "O material vem antes do nome, como um adjetivo: *a cotton T-shirt*.",
              en: "The material goes before the noun, like an adjective: *a cotton T-shirt*."
            }
          },
          {
            id: "b1-clothes-007",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "gap",
            prompt: "The shirt was too big for me, and the ___ covered my hands.",
            hint: { pt: "Começa por s.", en: "It starts with s." },
            answers: ["sleeves"],
            explanation: {
              pt: "As mangas são *sleeves*. Uma t-shirt tem *short sleeves*.",
              en: "*Sleeves* cover your arms. A T-shirt has *short sleeves*."
            }
          },
          {
            id: "b1-clothes-008",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["second-hand", "not new, owned by someone before"],
              ["old-fashioned", "not modern"],
              ["loose", "not tight"],
              ["suit", "look good on someone"]
            ],
            explanation: {
              pt: "*Suit* também é um nome: um fato.",
              en: "*Suit* is also a noun: a jacket and trousers that go together."
            }
          },
          {
            id: "b1-clothes-009",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "choice",
            prompt: "I've lost weight, and now my trousers are too ___.",
            options: ["loose", "lose", "tight", "lost"],
            answers: ["loose"],
            explanation: {
              pt: "\"Largo\" é *loose*, com dois o. *Lose*, com um o, é o verbo \"perder\".",
              en: "The opposite of tight is *loose*, with double o. *Lose*, with one o, is a verb."
            }
          },
          {
            id: "b1-clothes-010",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "translate",
            prompt: "Este vestido fica-te bem.",
            answers: [
              "This dress suits you well.",
              "This dress suits you.",
              "This dress looks good on you.",
              "This dress looks nice on you.",
              "This dress looks great on you.",
              "You look good in this dress.",
              "You look nice in this dress.",
              "You look great in this dress."
            ],
            explanation: {
              pt: "\"Ficar bem a alguém\" é *suit*: *This dress suits you*.",
              en: "To look good on someone is *suit*: *This dress suits you*."
            }
          },
          {
            id: "b1-clothes-011",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "gap",
            prompt: "I buy second-___ clothes because they're cheaper.",
            hint: { pt: "Começa por h.", en: "It starts with h." },
            answers: ["hand"],
            explanation: {
              pt: "Em segunda mão é *second-hand*, tal como em português.",
              en: "Clothes that belonged to someone before are *second-hand*."
            }
          },
          {
            id: "b1-clothes-012",
            level: "B1",
            area: "vocabulary",
            topic: "clothes",
            type: "choice",
            prompt: "My grandmother thinks women shouldn't wear jeans. She's a bit ___.",
            options: ["second-hand", "loose", "tight", "old-fashioned"],
            answers: ["old-fashioned"],
            explanation: {
              pt: "Ter ideias antigas é ser *old-fashioned*. Serve para pessoas, ideias e roupa.",
              en: "Someone with ideas from the past is *old-fashioned*. We use it for people, ideas and clothes."
            }
          }
        ]
      }
    },
    {
      id: "b1-9",
      headline: undefined,
      title: { pt: "Perguntar com educação", en: "Asking politely" },
      grammar: {
        topic: "indirect-questions",
        title: { pt: "Perguntas indiretas", en: "Indirect questions" },
        lesson: {
          points: [
            {
              pt: "Para perguntar com mais educação, começa com *Could you tell me...?*, *Do you know...?* ou *I'd like to know...* A parte seguinte tem a ordem de uma frase normal: *Could you tell me where the station is?*",
              en: "To ask more politely, start with *Could you tell me...?*, *Do you know...?* or *I'd like to know...* The next part has normal word order: *Could you tell me where the station is?*"
            },
            {
              pt: "Nessa parte não se usa *do, does* nem *did*: *What time does it open?* passa a *Do you know what time it opens?*",
              en: "In that part we don't use *do, does* or *did*: *What time does it open?* becomes *Do you know what time it opens?*"
            },
            {
              pt: "Se a resposta for sim ou não, usa *if* ou *whether*: *Do you know if there's a bank near here?*",
              en: "If the answer is yes or no, use *if* or *whether*: *Do you know if there's a bank near here?*"
            }
          ],
          examples: [
            {
              en: "Could you tell me what time it is?",
              pt: "Pode dizer-me que horas são?",
              note: { pt: "*It is*, e não *is it*.", en: "*It is*, not *is it*." }
            },
            {
              en: "Do you know where he lives?",
              pt: "Sabes onde ele vive?",
              note: { pt: "Sem *does*, e o verbo leva -s.", en: "No *does*, and the verb takes -s." }
            },
            {
              en: "I don't know why they left.",
              pt: "Não sei porque é que eles se foram embora.",
              note: { pt: "Também depois de *I don't know*.", en: "Also after *I don't know*." }
            },
            {
              en: "Can you tell me if this bus goes to Leeds?",
              pt: "Pode dizer-me se este autocarro vai para Leeds?",
              note: { pt: "Sim ou não: *if*.", en: "Yes or no: *if*." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-indirect-questions-001",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "choice",
            prompt: "Could you tell me where ___?",
            options: ["does the station is", "the station", "the station is", "is the station"],
            answers: ["the station is"],
            explanation: {
              pt: "Depois de *Could you tell me*, a ordem é a normal: primeiro o sujeito, depois o verbo.",
              en: "After *Could you tell me*, the order is normal: subject first, then verb."
            }
          },
          {
            id: "b1-indirect-questions-002",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "gap",
            prompt: "Do you know what time ___ (the museum / open)?",
            answers: ["the museum opens"],
            explanation: {
              pt: "Sem *does*, o -s volta para o verbo: *the museum opens*.",
              en: "Without *does*, the -s goes back to the verb: *the museum opens*."
            }
          },
          {
            id: "b1-indirect-questions-003",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "fix",
            prompt: "Can you tell me where is the bathroom?",
            answers: ["Can you tell me where the bathroom is?"],
            explanation: {
              pt: "Numa pergunta indireta, o verbo vem depois do sujeito: *where the bathroom is*.",
              en: "In an indirect question, the verb goes after the subject: *where the bathroom is*."
            }
          },
          {
            id: "b1-indirect-questions-004",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "choice",
            prompt: "Do you know ___ there's a bank near here?",
            options: ["which", "if", "do", "what"],
            answers: ["if"],
            explanation: {
              pt: "A resposta seria sim ou não, por isso usa-se *if*.",
              en: "The answer would be yes or no, so we use *if*."
            }
          },
          {
            id: "b1-indirect-questions-005",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "order",
            tiles: ["I'd", "like", "to", "know", "how", "much", "it", "costs"],
            end: ".",
            answers: ["I'd like to know how much it costs"],
            explanation: {
              pt: "Depois de *I'd like to know*, usa-se a ordem normal, sem *does*: *how much it costs*.",
              en: "After *I'd like to know* we use normal order, without *does*: *how much it costs*."
            }
          },
          {
            id: "b1-indirect-questions-006",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "gap",
            prompt: "I don't know where ___ (she / live).",
            answers: ["she lives"],
            explanation: {
              pt: "Depois de *I don't know where*, a ordem é a normal: *she lives*, com -s.",
              en: "After *I don't know where*, the order is normal: *she lives*, with -s."
            }
          },
          {
            id: "b1-indirect-questions-007",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "fix",
            prompt: "Do you know what time does the train leave?",
            answers: ["Do you know what time the train leaves?"],
            explanation: {
              pt: "Já há *Do* no início. Na segunda parte não se usa *does*: *the train leaves*.",
              en: "There is already *Do* at the start. We don't use *does* in the second part: *the train leaves*."
            }
          },
          {
            id: "b1-indirect-questions-008",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "translate",
            prompt: "Sabes onde ela está?",
            answers: ["Do you know where she is?"],
            explanation: {
              pt: "A ordem é a normal: *where she is*, com o verbo no fim.",
              en: "The order is normal: *where she is*, with the verb at the end."
            }
          },
          {
            id: "b1-indirect-questions-009",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "choice",
            prompt: "Could you tell me how ___ to the airport?",
            options: ["I can get", "can I get", "do I get", "I getting"],
            answers: ["I can get"],
            explanation: {
              pt: "Numa pergunta indireta, *I* vem antes de *can*.",
              en: "In an indirect question, *I* goes before *can*."
            }
          },
          {
            id: "b1-indirect-questions-010",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "order",
            tiles: ["can", "you", "tell", "me", "what", "this", "word", "means"],
            end: "?",
            answers: ["Can you tell me what this word means"],
            explanation: {
              pt: "Sem *does*: *what this word means*. O verbo fica no fim.",
              en: "Without *does*: *what this word means*. The verb goes at the end."
            }
          },
          {
            id: "b1-indirect-questions-011",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "gap",
            prompt: "I wonder why ___ (he / be) so quiet today.",
            answers: ["he is", "he's", "he's being"],
            explanation: {
              pt: "*I wonder* é \"pergunto-me\". Segue-se a ordem normal: *he is*.",
              en: "*I wonder* means I'd like to know. Normal order follows: *he is*."
            }
          },
          {
            id: "b1-indirect-questions-012",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "choice",
            prompt: "I can't remember where ___ my keys.",
            options: ["did I put", "I did put", "put I", "I put"],
            answers: ["I put"],
            explanation: {
              pt: "Depois de *I can't remember where* não se usa *did*: *I put*. O passado de *put* é igual.",
              en: "After *I can't remember where* we don't use *did*: *I put*. The past of *put* is the same."
            }
          },
          {
            id: "b1-indirect-questions-013",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "fix",
            prompt: "I'd like to know do you have any rooms.",
            answers: [
              "I'd like to know if you have any rooms.",
              "I'd like to know whether you have any rooms.",
              "I would like to know if you have any rooms.",
              "I would like to know whether you have any rooms."
            ],
            explanation: {
              pt: "Para ligar uma pergunta de sim ou não usa-se *if*, sem *do*.",
              en: "To connect a yes or no question we use *if*, without *do*."
            }
          },
          {
            id: "b1-indirect-questions-014",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "gap",
            prompt: "Could you tell me when ___ (the next bus / leave)?",
            answers: ["the next bus leaves", "the next bus is leaving", "the next bus will leave"],
            explanation: {
              pt: "Sujeito primeiro e verbo com -s: *the next bus leaves*.",
              en: "Subject first, and the verb with -s: *the next bus leaves*."
            }
          },
          {
            id: "b1-indirect-questions-015",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "choice",
            prompt: "Make this question polite: \"Where does he work?\" \"Do you know ___?\"",
            options: ["where he work", "where works he", "where he works", "where does he work"],
            answers: ["where he works"],
            explanation: {
              pt: "*Does* desaparece e o -s passa para o verbo: *where he works*.",
              en: "*Does* disappears and the -s moves to the verb: *where he works*."
            }
          },
          {
            id: "b1-indirect-questions-016",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "order",
            tiles: ["do", "you", "know", "if", "the", "shop", "is", "open", "today"],
            end: "?",
            answers: ["Do you know if the shop is open today", "Do you know if today the shop is open"],
            explanation: {
              pt: "Pergunta de sim ou não: *if* + ordem normal, *the shop is open*.",
              en: "A yes or no question: *if* + normal order, *the shop is open*."
            }
          },
          {
            id: "b1-indirect-questions-017",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "translate",
            prompt: "Pode dizer-me quanto custa?",
            answers: [
              "Can you please tell me how much it costs?",
              "Can you tell me how much it costs?",
              "Can you please tell me how much it is?",
              "Can you tell me how much it is?",
              "Can you please tell me how much this costs?",
              "Can you tell me how much this costs?",
              "Can you please tell me how much this is?",
              "Can you tell me how much this is?",
              "Could you please tell me how much it costs?",
              "Could you tell me how much it costs?",
              "Could you please tell me how much it is?",
              "Could you tell me how much it is?",
              "Could you please tell me how much this costs?",
              "Could you tell me how much this costs?",
              "Could you please tell me how much this is?",
              "Could you tell me how much this is?"
            ],
            explanation: {
              pt: "Depois de *Could you tell me*, a ordem certa é *how much it costs*, sem *does*.",
              en: "After *Could you tell me*, the correct order is *how much it costs*, without *does*."
            }
          },
          {
            id: "b1-indirect-questions-018",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "choice",
            prompt: "Do you remember who ___ at the party?",
            options: ["met we", "we met", "did we meet", "we meet did"],
            answers: ["we met"],
            explanation: {
              pt: "Na pergunta indireta não se usa *did*: *who we met*.",
              en: "We don't use *did* in an indirect question: *who we met*."
            }
          },
          {
            id: "b1-indirect-questions-019",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "gap",
            prompt: "I'm not sure how ___ (the machine / work).",
            answers: ["the machine works"],
            explanation: {
              pt: "Depois de *I'm not sure how* usa-se a ordem normal: *the machine works*.",
              en: "After *I'm not sure how* we use normal order: *the machine works*."
            }
          },
          {
            id: "b1-indirect-questions-020",
            level: "B1",
            area: "grammar",
            topic: "indirect-questions",
            type: "fix",
            prompt: "Do you know if is there a chemist near here?",
            answers: ["Do you know if there is a chemist near here?", "Do you know if there's a chemist near here?"],
            explanation: {
              pt: "Depois de *if*, a ordem é a normal: *there is*, e não *is there*.",
              en: "After *if*, the order is normal: *there is*, not *is there*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "travel-holidays",
        title: { pt: "Viagens e férias", en: "Travel and holidays" },
        words: [
          {
            id: "b1-word-accommodation",
            en: "accommodation",
            pt: "alojamento",
            example: "The price includes accommodation.",
            examplePt: "O preço inclui o alojamento."
          },
          {
            id: "b1-word-delay",
            en: "delay",
            pt: "atraso",
            example: "Sorry about the delay.",
            examplePt: "Desculpem o atraso."
          },
          {
            id: "b1-word-departure",
            en: "departure",
            pt: "partida",
            example: "Check the departure time.",
            examplePt: "Confirma a hora de partida."
          },
          {
            id: "b1-word-platform",
            en: "platform",
            pt: "plataforma, cais",
            example: "The train is waiting at platform 2.",
            examplePt: "O comboio está à espera na plataforma 2."
          },
          {
            id: "b1-word-customs",
            en: "customs",
            pt: "alfândega",
            example: "It took an hour to go through customs.",
            examplePt: "Demorámos uma hora a passar a alfândega."
          },
          {
            id: "b1-word-set-off",
            en: "set off",
            pt: "pôr-se a caminho",
            example: "We set off at dawn.",
            examplePt: "Pusemo-nos a caminho ao amanhecer."
          },
          {
            id: "b1-word-single-ticket",
            en: "single ticket",
            pt: "bilhete só de ida",
            example: "A single ticket to Bath, please.",
            examplePt: "Um bilhete só de ida para Bath, por favor."
          },
          {
            id: "b1-word-return-ticket",
            en: "return ticket",
            pt: "bilhete de ida e volta",
            example: "A return ticket is cheaper than two singles.",
            examplePt: "Um bilhete de ida e volta é mais barato do que dois de ida."
          },
          {
            id: "b1-word-fare",
            en: "fare",
            pt: "preço do bilhete, tarifa",
            example: "Children pay half fare.",
            examplePt: "As crianças pagam meio bilhete."
          },
          {
            id: "b1-word-crowded",
            en: "crowded",
            pt: "cheio de gente",
            example: "The market was really crowded.",
            examplePt: "O mercado estava mesmo cheio de gente."
          }
        ],
        exercises: [
          {
            id: "b1-travel-holidays-001",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "match",
            pairsLang: "pt",
            pairs: [["delay", "atraso"], ["platform", "plataforma"], ["customs", "alfândega"], ["departure", "partida"]],
            explanation: {
              pt: "*Customs*, sempre com -s, é a alfândega. *Costumes* são trajes ou disfarces.",
              en: "*Customs*, always with -s, is where officers check your bags. *Costumes* are special clothes."
            }
          },
          {
            id: "b1-travel-holidays-002",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "choice",
            prompt: "The 9:15 to York leaves from ___ 4.",
            options: ["platform", "customs", "departure", "fare"],
            answers: ["platform"],
            explanation: { pt: "O comboio sai de uma plataforma: *platform*.", en: "A train leaves from a *platform*." }
          },
          {
            id: "b1-travel-holidays-003",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "gap",
            prompt: "I'm going today and coming back tomorrow, so I'd like a ___ ticket, please.",
            hint: { pt: "Começa por r.", en: "It starts with r." },
            answers: ["return", "round-trip", "round trip"],
            explanation: {
              pt: "Ida e volta é *return ticket*. Nos Estados Unidos diz-se *round-trip ticket*.",
              en: "To go and come back you need a *return ticket*. In the United States, it is a *round-trip ticket*."
            }
          },
          {
            id: "b1-travel-holidays-004",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "choice",
            prompt: "We need to ___ off early, before the traffic gets bad.",
            options: ["put", "turn", "fall", "set"],
            answers: ["set"],
            explanation: { pt: "Começar uma viagem é *set off*.", en: "To start a journey is *set off*." }
          },
          {
            id: "b1-travel-holidays-005",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "order",
            tiles: ["the", "beach", "is", "very", "crowded", "in", "August"],
            end: ".",
            answers: ["The beach is very crowded in August", "In August the beach is very crowded"],
            explanation: {
              pt: "*Crowded* é \"cheio de gente\". Vem de *crowd*, multidão.",
              en: "*Crowded* means full of people. It comes from *crowd*."
            }
          },
          {
            id: "b1-travel-holidays-006",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "fix",
            prompt: "We need to find an accommodation.",
            answers: ["We need to find some accommodation.", "We need to find accommodation."],
            explanation: {
              pt: "*Accommodation* não se conta no inglês britânico, por isso não leva *an*.",
              en: "In British English, *accommodation* is uncountable, so it doesn't take *an*."
            }
          },
          {
            id: "b1-travel-holidays-007",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "gap",
            prompt: "There's a two-hour ___ because of the snow. The plane will leave at five, not three.",
            hint: { pt: "Começa por d.", en: "It starts with d." },
            answers: ["delay"],
            explanation: {
              pt: "Um atraso é *a delay*. O avião atrasado está *delayed*.",
              en: "When something leaves late, there is a *delay*. The plane is *delayed*."
            }
          },
          {
            id: "b1-travel-holidays-008",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["fare", "the money you pay for a journey"],
              ["crowded", "full of people"],
              ["set off", "start a journey"],
              ["single ticket", "a ticket to go somewhere but not come back"]
            ],
            explanation: {
              pt: "*Fare* é só para transportes. O preço de uma entrada é *fee* ou *price*.",
              en: "We use *fare* only for transport. To enter a museum, you pay an entrance *fee*."
            }
          },
          {
            id: "b1-travel-holidays-009",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "choice",
            prompt: "Bus ___ went up again. A ticket now costs €3.",
            options: ["platforms", "customs", "fares", "salaries"],
            answers: ["fares"],
            explanation: {
              pt: "O preço de um bilhete de transporte é *fare*.",
              en: "The price of a journey by bus, train or taxi is the *fare*."
            }
          },
          {
            id: "b1-travel-holidays-010",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "translate",
            prompt: "O voo está atrasado.",
            answers: ["The flight is delayed.", "The flight is late.", "The flight has been delayed."],
            explanation: {
              pt: "\"Atrasado\" é *delayed* ou *late*. *Behind* não se usa aqui.",
              en: "When a flight leaves after the right time, it is *delayed* or *late*."
            }
          },
          {
            id: "b1-travel-holidays-011",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "gap",
            prompt: "At ___, an officer asked me to open my suitcase.",
            hint: { pt: "Começa por c.", en: "It starts with c." },
            answers: ["customs"],
            explanation: {
              pt: "A alfândega é *customs*, sempre com -s e sem artigo.",
              en: "The place where officers check bags is *customs*, always with -s and no article."
            }
          },
          {
            id: "b1-travel-holidays-012",
            level: "B1",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "choice",
            prompt: "The screen shows arrivals on the left and ___ on the right.",
            options: ["parts", "departures", "delays", "exits"],
            answers: ["departures"],
            explanation: {
              pt: "O contrário de *arrivals* é *departures*: as partidas.",
              en: "The opposite of *arrivals* is *departures*."
            }
          }
        ]
      }
    },
    {
      id: "b1-10",
      headline: undefined,
      title: { pt: "Descrever pessoas e reações", en: "Describing people and reactions" },
      grammar: {
        topic: "noun-adjective-prepositions",
        title: { pt: "Preposições depois de nomes e adjetivos", en: "Prepositions after nouns and adjectives" },
        lesson: {
          points: [
            {
              pt: "Muitos adjetivos levam sempre a mesma preposição, que nem sempre é igual à portuguesa: *good at, afraid of, interested in, famous for, worried about, different from, similar to, responsible for*.",
              en: "Many adjectives always take the same preposition: *good at, afraid of, interested in, famous for, worried about, different from, similar to, responsible for*."
            },
            {
              pt: "Com os nomes acontece o mesmo: *advice on, a reason for, a problem with, an increase in, the difference between*.",
              en: "The same happens with nouns: *advice on, a reason for, a problem with, an increase in, the difference between*."
            },
            {
              pt: "Se a seguir vier um verbo, usa -ing: *I'm tired of waiting*. O melhor é aprender a palavra e a preposição juntas.",
              en: "If a verb follows, use -ing: *I'm tired of waiting*. It is best to learn the word and its preposition together."
            }
          ],
          examples: [
            {
              en: "She's good at languages.",
              pt: "Ela é boa a línguas.",
              note: { pt: "*At*, e não *in*.", en: "*At*, not *in*." }
            },
            {
              en: "This town is famous for its cheese.",
              pt: "Esta vila é famosa pelo queijo.",
              note: { pt: "*For* + o motivo.", en: "*For* + the reason." }
            },
            {
              en: "Do you have any advice on learning vocabulary?",
              pt: "Tens algum conselho para aprender vocabulário?",
              note: { pt: "*Advice on* + -ing.", en: "*Advice on* + -ing." }
            },
            {
              en: "I'm worried about my cat.",
              pt: "Estou preocupado com o meu gato.",
              note: { pt: "*About*, e não *with*.", en: "*About*, not *with*." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-noun-adjective-prepositions-001",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "choice",
            prompt: "My little brother is afraid ___ dogs.",
            options: ["of", "from", "with", "by"],
            answers: ["of"],
            explanation: { pt: "\"Ter medo de\" é *be afraid of*.", en: "The adjective *afraid* takes *of*." }
          },
          {
            id: "b1-noun-adjective-prepositions-002",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "gap",
            prompt: "She's really good ___ maths. She always gets top marks.",
            answers: ["at"],
            explanation: {
              pt: "Ser bom numa atividade ou disciplina é *good at*.",
              en: "To have a skill is to be *good at* something."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-003",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "choice",
            prompt: "Can you give me some advice ___ buying a car?",
            options: ["of", "to", "at", "on"],
            answers: ["on"],
            explanation: {
              pt: "\"Conselhos sobre\" é *advice on* ou *advice about*, seguido de -ing.",
              en: "We say *advice on* or *advice about*, followed by -ing."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-004",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "fix",
            prompt: "Porto is famous by its bridges.",
            answers: ["Porto is famous for its bridges."],
            explanation: { pt: "\"Famoso por\" é *famous for*.", en: "The adjective *famous* takes *for*." }
          },
          {
            id: "b1-noun-adjective-prepositions-005",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "order",
            tiles: ["what", "is", "the", "difference", "between", "these", "two", "phones"],
            end: "?",
            answers: ["What is the difference between these two phones"],
            explanation: {
              pt: "Entre duas coisas usa-se *the difference between*.",
              en: "With two things we say *the difference between*."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-006",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "gap",
            prompt: "I'm worried ___ my exam tomorrow.",
            answers: ["about"],
            explanation: {
              pt: "\"Preocupado com\" é *worried about*, e não *with*.",
              en: "The adjective *worried* takes *about*, not *with*."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-007",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "choice",
            prompt: "This photo is very similar ___ mine.",
            options: ["of", "at", "to", "with"],
            answers: ["to"],
            explanation: { pt: "\"Semelhante a\" é *similar to*.", en: "The adjective *similar* takes *to*." }
          },
          {
            id: "b1-noun-adjective-prepositions-008",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "fix",
            prompt: "She is responsible of the marketing team.",
            answers: ["She is responsible for the marketing team.", "She's responsible for the marketing team."],
            explanation: { pt: "\"Responsável por\" é *responsible for*.", en: "The adjective *responsible* takes *for*." }
          },
          {
            id: "b1-noun-adjective-prepositions-009",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "translate",
            prompt: "Ele tem medo de voar.",
            answers: [
              "He is afraid of flying.",
              "He is scared of flying.",
              "He is frightened of flying.",
              "He is afraid to fly.",
              "He is scared to fly.",
              "He's afraid of flying.",
              "He's scared of flying.",
              "He's frightened of flying.",
              "He's afraid to fly.",
              "He's scared to fly."
            ],
            explanation: {
              pt: "Em inglês usa-se *be*: *He is afraid*. Depois de *of*, o verbo vai para -ing.",
              en: "We use *be*: *He is afraid*. After *of*, the verb takes -ing."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-010",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "choice",
            prompt: "There's a problem ___ my computer.",
            options: ["for", "with", "of", "at"],
            answers: ["with"],
            explanation: { pt: "\"Um problema com\" é *a problem with*.", en: "The noun *problem* takes *with*." }
          },
          {
            id: "b1-noun-adjective-prepositions-011",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "gap",
            prompt: "What was the reason ___ the delay?",
            answers: ["for"],
            explanation: { pt: "\"O motivo de\" é *the reason for*, e não *of*.", en: "The noun *reason* takes *for*, not *of*." }
          },
          {
            id: "b1-noun-adjective-prepositions-012",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "order",
            tiles: ["are", "you", "interested", "in", "working", "abroad"],
            end: "?",
            answers: ["Are you interested in working abroad"],
            explanation: { pt: "*Interested in* + -ing: *in working*.", en: "*Interested in* + -ing: *in working*." }
          },
          {
            id: "b1-noun-adjective-prepositions-013",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "fix",
            prompt: "My sister is very different of me.",
            answers: ["My sister is very different from me.", "My sister is very different to me."],
            explanation: {
              pt: "\"Diferente de\" é *different from*. Os britânicos também dizem *different to*.",
              en: "We say *different from*. British people also say *different to*."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-014",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "choice",
            prompt: "I'm tired of ___ the same food every day.",
            options: ["eating", "eat", "to eat", "ate"],
            answers: ["eating"],
            explanation: {
              pt: "*Of* é uma preposição, por isso o verbo vai para -ing.",
              en: "*Of* is a preposition, so the verb takes -ing."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-015",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "gap",
            prompt: "Thank you for being so kind ___ me.",
            answers: ["to", "towards", "toward"],
            explanation: {
              pt: "Ser amável com alguém é *kind to*, e não *with*.",
              en: "The adjective *kind* takes *to* before a person."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-016",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "choice",
            prompt: "There has been an increase ___ prices this year.",
            options: ["on", "at", "with", "in"],
            answers: ["in"],
            explanation: {
              pt: "\"Um aumento de\" é *an increase in*. O mesmo com *a decrease in*.",
              en: "The noun *increase* takes *in*. The same goes for *a decrease in*."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-017",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "translate",
            prompt: "Estou farto de esperar.",
            answers: [
              "I'm tired of waiting.",
              "I'm sick of waiting.",
              "I'm fed up with waiting.",
              "I'm fed up of waiting.",
              "I am tired of waiting.",
              "I am sick of waiting.",
              "I am fed up with waiting.",
              "I am fed up of waiting."
            ],
            explanation: {
              pt: "\"Farto de\" pode ser *tired of* ou *fed up with*, sempre com -ing a seguir.",
              en: "We can say *tired of* or *fed up with*, always followed by -ing."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-018",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "gap",
            prompt: "We're very pleased ___ our new flat. It's perfect.",
            answers: ["with", "about"],
            explanation: {
              pt: "\"Contente com\" uma coisa é *pleased with*.",
              en: "The adjective *pleased* takes *with* before a thing."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-019",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "fix",
            prompt: "It was very nice from you to help me.",
            answers: ["It was very nice of you to help me."],
            explanation: {
              pt: "\"Foi simpático da tua parte\" é *It was nice of you*.",
              en: "To describe someone's action we say *It was nice of you*."
            }
          },
          {
            id: "b1-noun-adjective-prepositions-020",
            level: "B1",
            area: "grammar",
            topic: "noun-adjective-prepositions",
            type: "order",
            tiles: ["he", "has", "a", "lot", "of", "experience", "in", "teaching", "children"],
            end: ".",
            answers: ["He has a lot of experience in teaching children"],
            explanation: {
              pt: "*Experience in* + -ing: experiência a fazer algo.",
              en: "*Experience in* + -ing says what kind of work you have done."
            }
          }
        ]
      },
      vocabulary: {
        topic: "people",
        title: { pt: "Pessoas", en: "People" },
        words: [
          {
            id: "b1-word-stubborn",
            en: "stubborn",
            pt: "teimoso",
            example: "My little sister is really stubborn.",
            examplePt: "A minha irmã mais nova é mesmo teimosa."
          },
          {
            id: "b1-word-easy-going",
            en: "easy-going",
            pt: "descontraído",
            example: "Our coach is easy-going.",
            examplePt: "O nosso treinador é descontraído."
          },
          {
            id: "b1-word-selfish",
            en: "selfish",
            pt: "egoísta",
            example: "It was selfish to eat all the cake.",
            examplePt: "Foi egoísta comer o bolo todo."
          },
          {
            id: "b1-word-honest",
            en: "honest",
            pt: "honesto, sincero",
            example: "To be honest, I don't like it.",
            examplePt: "Para ser sincero, não gosto."
          },
          {
            id: "b1-word-patient",
            en: "patient",
            pt: "paciente",
            example: "Thank you for being patient.",
            examplePt: "Obrigado por ser paciente."
          },
          {
            id: "b1-word-generous",
            en: "generous",
            pt: "generoso",
            example: "What a generous present!",
            examplePt: "Que presente tão generoso!"
          },
          {
            id: "b1-word-bossy",
            en: "bossy",
            pt: "mandão",
            example: "My older brother can be bossy.",
            examplePt: "O meu irmão mais velho às vezes é mandão."
          },
          {
            id: "b1-word-talkative",
            en: "talkative",
            pt: "falador",
            example: "She gets talkative after coffee.",
            examplePt: "Ela fica faladora depois do café."
          },
          {
            id: "b1-word-teenager",
            en: "teenager",
            pt: "adolescente",
            example: "Many teenagers go to that club.",
            examplePt: "Muitos adolescentes vão àquele clube."
          },
          {
            id: "b1-word-middle-aged",
            en: "middle-aged",
            pt: "de meia-idade",
            example: "A middle-aged man opened the door.",
            examplePt: "Um homem de meia-idade abriu a porta."
          }
        ],
        exercises: [
          {
            id: "b1-people-001",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "match",
            pairsLang: "pt",
            pairs: [["stubborn", "teimoso"], ["selfish", "egoísta"], ["patient", "paciente"], ["teenager", "adolescente"]],
            explanation: {
              pt: "*Selfish* vem de *self*, o próprio. *Teenager* vem de *thirteen* a *nineteen*, dos 13 aos 19.",
              en: "*Selfish* comes from *self*. A *teenager* is from *thirteen* to *nineteen* years old."
            }
          },
          {
            id: "b1-people-002",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "choice",
            prompt: "He never changes his mind, even when he's wrong. He's so ___.",
            options: ["patient", "easy-going", "stubborn", "generous"],
            answers: ["stubborn"],
            explanation: { pt: "Quem nunca muda de ideias é *stubborn*.", en: "Someone who never changes their mind is *stubborn*." }
          },
          {
            id: "b1-people-003",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "gap",
            prompt: "She always tells the truth. She's very ___.",
            hint: { pt: "Começa por h.", en: "It starts with h." },
            answers: ["honest"],
            explanation: {
              pt: "Quem diz a verdade é *honest*. O h não se pronuncia: *an honest person*.",
              en: "Someone who tells the truth is *honest*. The h is silent: *an honest person*."
            }
          },
          {
            id: "b1-people-004",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "choice",
            prompt: "Don't be so ___! Share the chocolate with your brother.",
            options: ["talkative", "selfish", "generous", "honest"],
            answers: ["selfish"],
            explanation: {
              pt: "Quem não partilha é *selfish*. O contrário é *generous*.",
              en: "Someone who doesn't share is *selfish*. The opposite is *generous*."
            }
          },
          {
            id: "b1-people-005",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "order",
            tiles: ["my", "boss", "is", "friendly", "but", "a", "bit", "bossy"],
            end: ".",
            answers: ["My boss is friendly but a bit bossy", "My boss is a bit bossy but friendly"],
            explanation: {
              pt: "*Bossy* vem de *boss*, chefe: alguém que gosta de mandar. *A bit* suaviza a crítica.",
              en: "*Bossy* comes from *boss*: someone who likes giving orders. *A bit* makes it softer."
            }
          },
          {
            id: "b1-people-006",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "fix",
            prompt: "My neighbour is a person very talkative.",
            answers: [
              "My neighbour is a very talkative person.",
              "My neighbour is very talkative.",
              "My neighbor is a very talkative person.",
              "My neighbor is very talkative."
            ],
            explanation: {
              pt: "O adjetivo vem antes do nome: *a very talkative person*.",
              en: "The adjective goes before the noun: *a very talkative person*."
            }
          },
          {
            id: "b1-people-007",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "gap",
            prompt: "He pays for everyone's dinner and gives lots of presents. He's really ___.",
            hint: { pt: "Começa por g.", en: "It starts with g." },
            answers: ["generous"],
            explanation: { pt: "Quem gosta de dar é *generous*.", en: "Someone who likes giving is *generous*." }
          },
          {
            id: "b1-people-008",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["easy-going", "relaxed and not easily worried"],
              ["bossy", "always telling other people what to do"],
              ["middle-aged", "between about 45 and 65 years old"],
              ["talkative", "speaking a lot"]
            ],
            explanation: {
              pt: "*Easy-going* e *middle-aged* escrevem-se com hífen.",
              en: "We write *easy-going* and *middle-aged* with a hyphen."
            }
          },
          {
            id: "b1-people-009",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "choice",
            prompt: "You need to be ___ when you teach small children.",
            options: ["patient", "patience", "bossy", "selfish"],
            answers: ["patient"],
            explanation: {
              pt: "Depois de *be* é preciso o adjetivo: *patient*. *Patience* é o nome: \"paciência\".",
              en: "After *be* we need the adjective: *patient*. *Patience* is the noun."
            }
          },
          {
            id: "b1-people-010",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "translate",
            prompt: "O meu pai é muito teimoso.",
            answers: [
              "My father is very stubborn.",
              "My father is really stubborn.",
              "My father is so stubborn.",
              "My dad is very stubborn.",
              "My dad is really stubborn.",
              "My dad is so stubborn."
            ],
            explanation: {
              pt: "\"Teimoso\" é *stubborn*, com dois b.",
              en: "Someone who never changes their mind is *stubborn*, with double b."
            }
          },
          {
            id: "b1-people-011",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "gap",
            prompt: "My son is sixteen, so I have a ___ at home.",
            hint: { pt: "Começa por t.", en: "It starts with t." },
            answers: ["teenager", "teen"],
            explanation: {
              pt: "Dos 13 aos 19 anos é-se *teenager*. A forma curta é *teen*.",
              en: "From 13 to 19 you are a *teenager*. The short form is *teen*."
            }
          },
          {
            id: "b1-people-012",
            level: "B1",
            area: "vocabulary",
            topic: "people",
            type: "choice",
            prompt: "Nothing worries her. She's very ___.",
            options: ["stubborn", "selfish", "nervous", "easy-going"],
            answers: ["easy-going"],
            explanation: { pt: "Quem leva tudo com calma é *easy-going*.", en: "Someone who is always relaxed is *easy-going*." }
          }
        ]
      }
    },
    {
      id: "b1-11",
      headline: undefined,
      title: { pt: "Ligar ideias", en: "Connecting ideas" },
      grammar: {
        topic: "connectors",
        title: { pt: "Ligações: although, while, so that", en: "Connectors: although, while, so that" },
        lesson: {
          points: [
            {
              pt: "Contraste: *although* é \"embora\" e nunca se junta com *but*: *Although it was late, we stayed*. *While* e *whereas* comparam duas situações: *I like tea, whereas he likes coffee*.",
              en: "Contrast: *although* introduces something surprising and never goes with *but*: *Although it was late, we stayed*. *While* and *whereas* compare two situations: *I like tea, whereas he likes coffee*."
            },
            {
              pt: "Tempo: *until* (\"até\") e *as soon as* (\"assim que\") levam o presente, mesmo falando do futuro: *I'll wait until you finish*. Objetivo: *in order to* + verbo, ou *so that* + sujeito + verbo.",
              en: "Time: *until* and *as soon as* take the present, even for the future: *I'll wait until you finish*. Purpose: *in order to* + verb, or *so that* + subject + verb."
            },
            {
              pt: "Consequência: *so* + adjetivo + *that*, e *such* + nome + *that*: *It was so cold that we left. It was such a cold day that we left*.",
              en: "Result: *so* + adjective + *that*, and *such* + noun + *that*: *It was so cold that we left. It was such a cold day that we left*."
            }
          ],
          examples: [
            {
              en: "Although I was tired, I went out.",
              pt: "Embora estivesse cansado, saí.",
              note: { pt: "Sem *but*.", en: "Without *but*." }
            },
            {
              en: "Call me as soon as you land.",
              pt: "Liga-me assim que aterrares.",
              note: { pt: "Presente, e não *will*.", en: "Present, not *will*." }
            },
            {
              en: "Speak louder so that I can hear you.",
              pt: "Fala mais alto para eu te ouvir.",
              note: { pt: "*So that* + sujeito + verbo.", en: "*So that* + subject + verb." }
            },
            {
              en: "It was such a long film that I fell asleep.",
              pt: "O filme era tão comprido que adormeci.",
              note: { pt: "*Such a* + adjetivo + nome.", en: "*Such a* + adjective + noun." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-connectors-001",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "choice",
            prompt: "___ it was raining, we went for a walk.",
            options: ["So that", "Until", "Although", "Despite"],
            answers: ["Although"],
            explanation: {
              pt: "Há um contraste: chovia, mas saímos. *Despite* não pode vir antes de sujeito e verbo.",
              en: "There is a contrast: it rained, but we went out. *Despite* can't go before a subject and verb."
            }
          },
          {
            id: "b1-connectors-002",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "fix",
            prompt: "Although he was ill, but he went to work.",
            answers: [
              "Although he was ill, he went to work.",
              "He was ill, but he went to work.",
              "Although he was ill he went to work.",
              "He was ill but he went to work."
            ],
            explanation: {
              pt: "*Although* já mostra o contraste, por isso não se junta *but*.",
              en: "*Although* already shows the contrast, so we don't add *but*."
            }
          },
          {
            id: "b1-connectors-003",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "gap",
            prompt: "I'll call you as soon ___ I arrive.",
            answers: ["as"],
            explanation: {
              pt: "\"Assim que\" é *as soon as*. Segue-se o presente: *I arrive*.",
              en: "The full expression is *as soon as*. The present follows: *I arrive*."
            }
          },
          {
            id: "b1-connectors-004",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "choice",
            prompt: "The film was ___ boring that I fell asleep.",
            options: ["very", "so", "such", "too"],
            answers: ["so"],
            explanation: {
              pt: "Antes de um adjetivo sozinho usa-se *so ... that*.",
              en: "Before an adjective alone we use *so ... that*."
            }
          },
          {
            id: "b1-connectors-005",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "choice",
            prompt: "It was ___ a good concert that nobody wanted to leave.",
            options: ["such", "so", "very", "too"],
            answers: ["such"],
            explanation: {
              pt: "Há um nome, *concert*, por isso usa-se *such a ... that*.",
              en: "There is a noun, *concert*, so we use *such a ... that*."
            }
          },
          {
            id: "b1-connectors-006",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "order",
            tiles: ["wait", "here", "until", "I", "come", "back"],
            end: ".",
            answers: ["Wait here until I come back", "Until I come back wait here"],
            explanation: {
              pt: "Depois de *until* usa-se o presente, mesmo falando do futuro.",
              en: "After *until* we use the present, even when we mean the future."
            }
          },
          {
            id: "b1-connectors-007",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "gap",
            prompt: "She saved money so ___ she could travel.",
            answers: ["that"],
            explanation: {
              pt: "*So that* é \"para que\" e leva sujeito e verbo.",
              en: "*So that* gives a purpose and is followed by a subject and verb."
            }
          },
          {
            id: "b1-connectors-008",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "translate",
            prompt: "Espera até eu chegar.",
            answers: [
              "Wait until I arrive.",
              "Wait until I get there.",
              "Wait until I get here.",
              "Wait until I come.",
              "Wait till I arrive.",
              "Wait till I get there.",
              "Wait till I get here.",
              "Wait till I come."
            ],
            explanation: {
              pt: "\"Até eu chegar\" é *until I arrive*, no presente. *Until* escreve-se com um só l.",
              en: "After *until* we use the present: *until I arrive*. *Until* has only one l."
            }
          },
          {
            id: "b1-connectors-009",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "choice",
            prompt: "I'll wait until you ___.",
            options: ["will finish", "finished", "finishing", "finish"],
            answers: ["finish"],
            explanation: {
              pt: "Depois de *until* não se usa *will*: fica o presente.",
              en: "After *until* we don't use *will*: we use the present."
            }
          },
          {
            id: "b1-connectors-010",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "fix",
            prompt: "I went to London for improve my English.",
            answers: [
              "I went to London to improve my English.",
              "I went to London in order to improve my English.",
              "I went to London so as to improve my English."
            ],
            explanation: {
              pt: "Para dizer o objetivo usa-se *to* ou *in order to* + verbo, e não *for*.",
              en: "To give a purpose we use *to* or *in order to* + verb, not *for*."
            }
          },
          {
            id: "b1-connectors-011",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "order",
            tiles: ["he", "speaks", "quietly", "so", "that", "nobody", "can", "hear", "him"],
            end: ".",
            answers: ["He speaks quietly so that nobody can hear him", "He speaks so quietly that nobody can hear him"],
            explanation: {
              pt: "*So that* mostra o objetivo: que ninguém o ouça.",
              en: "*So that* shows the purpose: he doesn't want people to hear."
            }
          },
          {
            id: "b1-connectors-012",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "gap",
            prompt: "It was such ___ difficult exam that everyone failed.",
            answers: ["a"],
            explanation: {
              pt: "Com um nome singular que se conta usa-se *such a* + adjetivo + nome.",
              en: "With a singular countable noun we use *such a* + adjective + noun."
            }
          },
          {
            id: "b1-connectors-013",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "choice",
            prompt: "My sister loves horror films, ___ I prefer comedies.",
            options: ["so that", "unless", "whereas", "until"],
            answers: ["whereas"],
            explanation: {
              pt: "Comparam-se gostos opostos: *whereas*, \"enquanto que\".",
              en: "We are comparing opposite tastes: *whereas*."
            }
          },
          {
            id: "b1-connectors-014",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "fix",
            prompt: "As soon as I will know, I'll tell you.",
            answers: [
              "As soon as I know, I'll tell you.",
              "As soon as I know, I will tell you.",
              "As soon as I know I'll tell you.",
              "As soon as I know I will tell you."
            ],
            explanation: {
              pt: "Depois de *as soon as* usa-se o presente. O *will* fica só na outra parte.",
              en: "After *as soon as* we use the present. *Will* only goes in the other part."
            }
          },
          {
            id: "b1-connectors-015",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "gap",
            prompt: "___ I was watching TV, my brother was studying.",
            hint: { pt: "Começa por wh.", en: "It starts with wh." },
            answers: ["While", "When", "Whilst"],
            explanation: { pt: "Duas ações ao mesmo tempo: *while*.", en: "Two actions at the same time: *while*." }
          },
          {
            id: "b1-connectors-016",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "choice",
            prompt: "We left early in order ___ late.",
            options: ["not being", "not to be", "to don't be", "that not be"],
            answers: ["not to be"],
            explanation: {
              pt: "A negativa de *in order to* é *in order not to* + verbo.",
              en: "The negative of *in order to* is *in order not to* + verb."
            }
          },
          {
            id: "b1-connectors-017",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "order",
            tiles: ["although", "she", "is", "young", "she", "has", "a", "lot", "of", "experience"],
            end: ".",
            answers: [
              "Although she is young she has a lot of experience",
              "She has a lot of experience although she is young",
              "Although she has a lot of experience she is young",
              "She is young although she has a lot of experience"
            ],
            explanation: {
              pt: "*Although* pode vir no início ou no meio da frase, sempre sem *but*.",
              en: "*Although* can go at the start or in the middle, always without *but*."
            }
          },
          {
            id: "b1-connectors-018",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "gap",
            prompt: "The bag was ___ heavy that I couldn't lift it.",
            answers: ["so"],
            explanation: {
              pt: "\"Tão pesado que\" é *so heavy that*.",
              en: "Before an adjective, with *that* after it, we use *so*."
            }
          },
          {
            id: "b1-connectors-019",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "translate",
            prompt: "O filme era tão bom que o vi duas vezes.",
            answers: [
              "The film was so good that I watched it twice.",
              "The film was so good I watched it twice.",
              "The film was so good that I saw it twice.",
              "The film was so good I saw it twice.",
              "The movie was so good that I watched it twice.",
              "The movie was so good I watched it twice.",
              "The movie was so good that I saw it twice.",
              "The movie was so good I saw it twice."
            ],
            explanation: {
              pt: "*So* + adjetivo + *that*. \"Duas vezes\" é *twice*.",
              en: "We use *so* + adjective + *that*. Two times is *twice*."
            }
          },
          {
            id: "b1-connectors-020",
            level: "B1",
            area: "grammar",
            topic: "connectors",
            type: "fix",
            prompt: "It was so a beautiful day that we went to the beach.",
            answers: [
              "It was such a beautiful day that we went to the beach.",
              "It was such a beautiful day we went to the beach."
            ],
            explanation: {
              pt: "Antes de *a* + adjetivo + nome usa-se *such*, e não *so*.",
              en: "Before *a* + adjective + noun we use *such*, not *so*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "entertainment-media",
        title: { pt: "Entretenimento e media", en: "Entertainment and media" },
        words: [
          {
            id: "b1-word-plot",
            en: "plot",
            pt: "enredo, história",
            example: "The plot is simple but clever.",
            examplePt: "O enredo é simples, mas inteligente."
          },
          {
            id: "b1-word-cast",
            en: "cast",
            pt: "elenco",
            example: "The cast is mostly Danish.",
            examplePt: "O elenco é quase todo dinamarquês."
          },
          {
            id: "b1-word-soundtrack",
            en: "soundtrack",
            pt: "banda sonora",
            example: "I love the soundtrack of that game.",
            examplePt: "Adoro a banda sonora desse jogo."
          },
          {
            id: "b1-word-episode",
            en: "episode",
            pt: "episódio",
            example: "Just one more episode!",
            examplePt: "Só mais um episódio!"
          },
          {
            id: "b1-word-season",
            en: "season",
            pt: "temporada",
            example: "The new season starts in October.",
            examplePt: "A nova temporada começa em outubro."
          },
          {
            id: "b1-word-headline",
            en: "headline",
            pt: "título de notícia, manchete",
            example: "The headline wasn't true.",
            examplePt: "O título não era verdadeiro."
          },
          {
            id: "b1-word-journalist",
            en: "journalist",
            pt: "jornalista",
            example: "The journalist asked a difficult question.",
            examplePt: "A jornalista fez uma pergunta difícil."
          },
          {
            id: "b1-word-advertisement",
            en: "advertisement",
            pt: "anúncio",
            example: "There are too many advertisements on this channel.",
            examplePt: "Há anúncios a mais neste canal."
          },
          {
            id: "b1-word-subtitles",
            en: "subtitles",
            pt: "legendas",
            example: "Can you turn on the subtitles?",
            examplePt: "Podes ligar as legendas?"
          },
          {
            id: "b1-word-documentary",
            en: "documentary",
            pt: "documentário",
            example: "It's a documentary about chess players.",
            examplePt: "É um documentário sobre jogadores de xadrez."
          }
        ],
        exercises: [
          {
            id: "b1-entertainment-media-001",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "match",
            pairsLang: "pt",
            pairs: [["plot", "enredo"], ["cast", "elenco"], ["headline", "manchete"], ["subtitles", "legendas"]],
            explanation: {
              pt: "*Cast* é o conjunto dos atores e *plot* é a história.",
              en: "The *cast* is all the actors, and the *plot* is the story."
            }
          },
          {
            id: "b1-entertainment-media-002",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "choice",
            prompt: "I watched the film in French with English ___.",
            options: ["subtitles", "legends", "headlines", "episodes"],
            answers: ["subtitles"],
            explanation: {
              pt: "As legendas são *subtitles*. *Legend* é um falso amigo: é uma lenda.",
              en: "The words at the bottom of the screen are *subtitles*. A *legend* is an old story."
            }
          },
          {
            id: "b1-entertainment-media-003",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "gap",
            prompt: "I listen to the film's ___ in the car. The songs are great.",
            hint: { pt: "Começa por s.", en: "It starts with s." },
            answers: ["soundtrack"],
            explanation: { pt: "A música de um filme é a *soundtrack*.", en: "The music from a film is its *soundtrack*." }
          },
          {
            id: "b1-entertainment-media-004",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "choice",
            prompt: "The ___ was so complicated that I didn't understand the story.",
            options: ["cast", "headline", "journalist", "plot"],
            answers: ["plot"],
            explanation: { pt: "O enredo, o que acontece na história, é *plot*.", en: "What happens in a story is the *plot*." }
          },
          {
            id: "b1-entertainment-media-005",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "order",
            tiles: ["the", "last", "episode", "was", "better", "than", "the", "first", "one"],
            end: ".",
            answers: [
              "The last episode was better than the first one",
              "The first episode was better than the last one",
              "The last one was better than the first episode",
              "The first one was better than the last episode"
            ],
            explanation: {
              pt: "*Episode* é cada parte de uma série. *One* evita repetir a palavra.",
              en: "An *episode* is one part of a series. *One* avoids repeating the word."
            }
          },
          {
            id: "b1-entertainment-media-006",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "fix",
            prompt: "I saw a publicity for a new phone on TV.",
            answers: [
              "I saw an advertisement for a new phone on TV.",
              "I saw an advert for a new phone on TV.",
              "I saw an ad for a new phone on TV.",
              "I saw a commercial for a new phone on TV."
            ],
            explanation: {
              pt: "Um anúncio é *an advertisement* ou *an advert*. *Publicity* é a atenção do público e não se conta.",
              en: "To sell a product, companies use *an advertisement* or *advert*. *Publicity* is public attention, and it is uncountable."
            }
          },
          {
            id: "b1-entertainment-media-007",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "gap",
            prompt: "The third ___ of this series has ten episodes.",
            hint: { pt: "Começa por s.", en: "It starts with s." },
            answers: ["season"],
            explanation: {
              pt: "Cada conjunto de episódios é uma *season*, como a estação do ano.",
              en: "A group of episodes is a *season*. The same word is used for spring or summer."
            }
          },
          {
            id: "b1-entertainment-media-008",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["journalist", "a person who writes news stories"],
              ["documentary", "a film about real people or events"],
              ["cast", "all the actors in a film or play"],
              ["advertisement", "something that tries to make you buy a product"]
            ],
            explanation: {
              pt: "*Advertisement* tem formas curtas muito usadas: *advert* e *ad*.",
              en: "*Advertisement* has common short forms: *advert* and *ad*."
            }
          },
          {
            id: "b1-entertainment-media-009",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "choice",
            prompt: "I only read the ___, not the whole article.",
            options: ["cast", "soundtrack", "headline", "plot"],
            answers: ["headline"],
            explanation: { pt: "O título de uma notícia é *headline*.", en: "The title of a news story is the *headline*." }
          },
          {
            id: "b1-entertainment-media-010",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "translate",
            prompt: "Ela quer ser jornalista.",
            answers: ["She wants to be a journalist.", "She wants to become a journalist."],
            explanation: {
              pt: "Com profissões usa-se *a*: *a journalist*. Em português não se usa artigo.",
              en: "We use *a* with jobs: *a journalist*."
            }
          },
          {
            id: "b1-entertainment-media-011",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "gap",
            prompt: "Last night I watched a ___ about whales. I learnt a lot.",
            hint: { pt: "Começa por d.", en: "It starts with d." },
            answers: ["documentary"],
            explanation: { pt: "Um filme sobre factos reais é um *documentary*.", en: "A film about real facts is a *documentary*." }
          },
          {
            id: "b1-entertainment-media-012",
            level: "B1",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "choice",
            prompt: "The film has an excellent ___: my three favourite actors are in it.",
            options: ["headline", "cast", "plot", "season"],
            answers: ["cast"],
            explanation: {
              pt: "Fala-se dos atores, por isso é o elenco: *cast*.",
              en: "It is about the actors, so the word is *cast*."
            }
          }
        ]
      }
    },
    {
      id: "b1-12",
      headline: undefined,
      title: { pt: "Talvez e devia", en: "Maybe and should" },
      grammar: {
        topic: "might-ought-to",
        title: { pt: "might e ought to", en: "might and ought to" },
        lesson: {
          points: [
            {
              pt: "*Might* diz que algo é possível, mas não certo, agora ou no futuro: *It might rain. He might be ill*. É o nosso \"talvez\" ou \"é capaz de\". *May* significa quase o mesmo.",
              en: "*Might* says something is possible but not certain, now or in the future: *It might rain. He might be ill*. *May* means almost the same."
            },
            {
              pt: "*Might* é igual para todas as pessoas e o verbo vem sem *to*. A negativa é *might not*: *I might not go*.",
              en: "*Might* is the same for every person, and the verb has no *to*. The negative is *might not*: *I might not go*."
            },
            {
              pt: "*Ought to* dá conselhos, como *should*, mas leva sempre *to*: *You ought to rest* = *You should rest*. A negativa é *ought not to*, pouco usada: no dia a dia diz-se *shouldn't*.",
              en: "*Ought to* gives advice, like *should*, but it always takes *to*: *You ought to rest* = *You should rest*. The negative is *ought not to*, but in everyday English we say *shouldn't*."
            }
          ],
          examples: [
            {
              en: "We might move to Porto.",
              pt: "Talvez nos mudemos para o Porto.",
              note: { pt: "Possível, ainda não decidido.", en: "Possible, not decided yet." }
            },
            {
              en: "She might not know.",
              pt: "Ela é capaz de não saber.",
              note: { pt: "Negativa: *might not*.", en: "Negative: *might not*." }
            },
            {
              en: "You ought to thank him.",
              pt: "Devias agradecer-lhe.",
              note: { pt: "Um conselho, com *to*.", en: "Advice, with *to*." }
            },
            {
              en: "We should leave soon.",
              pt: "Devíamos sair em breve.",
              note: { pt: "O mesmo sentido, sem *to*.", en: "The same meaning, without *to*." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-might-ought-to-001",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "choice",
            prompt: "Take a coat. It ___ be cold on the boat.",
            options: ["might", "ought", "should to", "mights"],
            answers: ["might"],
            explanation: {
              pt: "É uma possibilidade: *might* + verbo sem *to*.",
              en: "It is a possibility: *might* + verb without *to*."
            }
          },
          {
            id: "b1-might-ought-to-002",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "gap",
            prompt: "You ought ___ apologise to her.",
            answers: ["to"],
            explanation: {
              pt: "*Ought* leva sempre *to*, ao contrário de *should*.",
              en: "*Ought* always takes *to*, but *should* doesn't."
            }
          },
          {
            id: "b1-might-ought-to-003",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "choice",
            prompt: "I'm not sure where Rui is. He ___ at the gym.",
            options: ["might is", "mights be", "might to be", "might be"],
            answers: ["might be"],
            explanation: { pt: "Depois de *might* usa-se a forma base: *be*.", en: "After *might* we use the base form: *be*." }
          },
          {
            id: "b1-might-ought-to-004",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "fix",
            prompt: "We might to go to Spain this summer.",
            answers: ["We might go to Spain this summer."],
            explanation: { pt: "Depois de *might*, o verbo vem sem *to*.", en: "After *might*, the verb has no *to*." }
          },
          {
            id: "b1-might-ought-to-005",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "order",
            tiles: ["you", "ought", "to", "see", "a", "doctor", "about", "that", "cough"],
            end: ".",
            answers: ["You ought to see a doctor about that cough"],
            explanation: { pt: "*Ought to* + verbo dá um conselho.", en: "*Ought to* + verb gives advice." }
          },
          {
            id: "b1-might-ought-to-006",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "gap",
            prompt: "I'm very busy, so I ___ (might / not) have time to call you today.",
            answers: ["might not", "mightn't"],
            explanation: {
              pt: "É possível que não tenha tempo: *might not* + verbo.",
              en: "It is possible that I won't have time: *might not* + verb."
            }
          },
          {
            id: "b1-might-ought-to-007",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "translate",
            prompt: "Talvez chova amanhã.",
            answers: [
              "It might rain tomorrow.",
              "It may rain tomorrow.",
              "It could rain tomorrow.",
              "Maybe it will rain tomorrow.",
              "Maybe it'll rain tomorrow.",
              "Perhaps it will rain tomorrow.",
              "Perhaps it'll rain tomorrow."
            ],
            explanation: {
              pt: "\"Talvez\" + verbo pode ser *might*: *It might rain*. Não esqueças o sujeito *It*.",
              en: "For something possible we can say *It might rain*. Remember the subject *It*."
            }
          },
          {
            id: "b1-might-ought-to-008",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "choice",
            prompt: "You ___ to eat so much salt. It's bad for you.",
            options: ["might not", "must not", "ought not", "should not"],
            answers: ["ought not"],
            explanation: {
              pt: "A seguir há *to*, por isso só serve *ought not*.",
              en: "There is *to* after the gap, so only *ought not* works."
            }
          },
          {
            id: "b1-might-ought-to-009",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "fix",
            prompt: "She ought study more.",
            answers: ["She ought to study more.", "She should study more."],
            explanation: {
              pt: "Falta *to*: *ought to study*. Com *should* é que não se usa.",
              en: "*To* is missing: *ought to study*. We leave it out only with *should*."
            }
          },
          {
            id: "b1-might-ought-to-010",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "choice",
            prompt: "\"Are you going to the party?\" \"I don't know. I ___.\"",
            options: ["do", "might", "ought", "must"],
            answers: ["might"],
            explanation: {
              pt: "A pessoa ainda não decidiu: *I might*, sem repetir o verbo.",
              en: "The person hasn't decided: *I might*, without repeating the verb."
            }
          },
          {
            id: "b1-might-ought-to-011",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "gap",
            prompt: "They have a good team, so they ___ win. But I'm not sure.",
            hint: { pt: "Começa por m.", en: "It starts with m." },
            answers: ["might", "may"],
            explanation: {
              pt: "É possível, mas não certo: *might* ou *may*.",
              en: "It is possible but not certain: *might* or *may*."
            }
          },
          {
            id: "b1-might-ought-to-012",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "order",
            tiles: ["there", "might", "be", "snow", "on", "the", "mountains"],
            end: ".",
            answers: ["There might be snow on the mountains", "On the mountains there might be snow"],
            explanation: {
              pt: "\"É capaz de haver\" é *there might be*.",
              en: "We use *there might be* to say something possibly exists."
            }
          },
          {
            id: "b1-might-ought-to-013",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "choice",
            prompt: "It's late. We ___ go home now.",
            options: ["ought to", "ought", "might to", "should to"],
            answers: ["ought to"],
            explanation: {
              pt: "*Ought* precisa de *to*; *might* e *should* nunca o levam.",
              en: "*Ought* needs *to*; *might* and *should* never take it."
            }
          },
          {
            id: "b1-might-ought-to-014",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "fix",
            prompt: "He mights be late.",
            answers: ["He might be late."],
            explanation: { pt: "*Might* nunca leva -s, nem com *he*.", en: "*Might* never takes -s, not even with *he*." }
          },
          {
            id: "b1-might-ought-to-015",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "gap",
            prompt: "I think you ___ to tell her the truth. It's the right thing to do.",
            hint: { pt: "Começa por o.", en: "It starts with o." },
            answers: ["ought"],
            explanation: {
              pt: "Antes de *to*, para dar um conselho, usa-se *ought*.",
              en: "Before *to*, for advice, we use *ought*."
            }
          },
          {
            id: "b1-might-ought-to-016",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "choice",
            prompt: "Don't touch that dog. It ___ bite you.",
            options: ["ought to", "should", "mights", "might"],
            answers: ["might"],
            explanation: { pt: "É um perigo possível: *might*.", en: "It is a possible danger: *might*." }
          },
          {
            id: "b1-might-ought-to-017",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "translate",
            prompt: "Devias pedir desculpa.",
            answers: [
              "You ought to apologise.",
              "You ought to apologize.",
              "You ought to say sorry.",
              "You ought to say you're sorry.",
              "You should apologise.",
              "You should apologize.",
              "You should say sorry.",
              "You should say you're sorry.",
              "You ought to say you are sorry.",
              "You should say you are sorry."
            ],
            explanation: {
              pt: "Um conselho: *You should apologise* ou *You ought to apologise*.",
              en: "This is advice: *You should apologise* or *You ought to apologise*."
            }
          },
          {
            id: "b1-might-ought-to-018",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "order",
            tiles: ["we", "might", "not", "be", "able", "to", "come", "on", "Sunday"],
            end: ".",
            answers: ["We might not be able to come on Sunday", "On Sunday we might not be able to come"],
            explanation: {
              pt: "Não se podem juntar *might* e *can*, por isso usa-se *might not be able to*.",
              en: "We can't use *might* and *can* together, so we say *might not be able to*."
            }
          },
          {
            id: "b1-might-ought-to-019",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "gap",
            prompt: "I think they ___ (might / be) at home. The lights are on.",
            answers: ["might be"],
            explanation: {
              pt: "Há um indício, mas não certeza: *might be*.",
              en: "There is a clue, but we aren't certain: *might be*."
            }
          },
          {
            id: "b1-might-ought-to-020",
            level: "B1",
            area: "grammar",
            topic: "might-ought-to",
            type: "fix",
            prompt: "I might will buy a new bike.",
            answers: ["I might buy a new bike.", "I will buy a new bike.", "I'll buy a new bike."],
            explanation: {
              pt: "Usa-se um só destes verbos de cada vez. *Might* já fala do futuro.",
              en: "We only use one of these verbs at a time. *Might* already refers to the future."
            }
          }
        ]
      },
      vocabulary: {
        topic: "nature",
        title: { pt: "Natureza", en: "Nature" },
        words: [
          {
            id: "b1-word-waterfall",
            en: "waterfall",
            pt: "cascata, queda de água",
            example: "The path goes to a waterfall.",
            examplePt: "O caminho vai dar a uma cascata."
          },
          {
            id: "b1-word-cave",
            en: "cave",
            pt: "gruta, caverna",
            example: "Bats live in this cave.",
            examplePt: "Vivem morcegos nesta gruta."
          },
          {
            id: "b1-word-cliff",
            en: "cliff",
            pt: "falésia, penhasco",
            example: "The cliffs near Dover are white.",
            examplePt: "As falésias perto de Dover são brancas."
          },
          {
            id: "b1-word-coast",
            en: "coast",
            pt: "costa, litoral",
            example: "We drove along the coast.",
            examplePt: "Viajámos de carro ao longo da costa."
          },
          {
            id: "b1-word-valley",
            en: "valley",
            pt: "vale",
            example: "There's a river in the valley.",
            examplePt: "Há um rio no vale."
          },
          {
            id: "b1-word-wildlife",
            en: "wildlife",
            pt: "vida selvagem",
            example: "The island is famous for its wildlife.",
            examplePt: "A ilha é famosa pela vida selvagem."
          },
          {
            id: "b1-word-leaf",
            en: "leaf",
            pt: "folha (de planta)",
            example: "A leaf fell on my book.",
            examplePt: "Caiu uma folha em cima do meu livro."
          },
          {
            id: "b1-word-branch",
            en: "branch",
            pt: "ramo (de árvore)",
            example: "The wind broke a branch.",
            examplePt: "O vento partiu um ramo."
          },
          {
            id: "b1-word-sunset",
            en: "sunset",
            pt: "pôr do sol",
            example: "What time is sunset today?",
            examplePt: "A que horas é o pôr do sol hoje?"
          },
          {
            id: "b1-word-earthquake",
            en: "earthquake",
            pt: "sismo, terramoto",
            example: "Did you feel the earthquake?",
            examplePt: "Sentiste o sismo?"
          }
        ],
        exercises: [
          {
            id: "b1-nature-001",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "match",
            pairsLang: "pt",
            pairs: [["waterfall", "cascata"], ["cliff", "falésia"], ["valley", "vale"], ["branch", "ramo"]],
            explanation: {
              pt: "*Waterfall* junta *water* e *fall*: água que cai.",
              en: "*Waterfall* is *water* + *fall*: water that falls."
            }
          },
          {
            id: "b1-nature-002",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "choice",
            prompt: "Don't stand near the edge of the ___. It's a long way down!",
            options: ["sunset", "wildlife", "cliff", "branch"],
            answers: ["cliff"],
            explanation: {
              pt: "Uma parede alta de rocha, muitas vezes junto ao mar, é *cliff*.",
              en: "A high wall of rock, often by the sea, is a *cliff*."
            }
          },
          {
            id: "b1-nature-003",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "gap",
            prompt: "In autumn, the ___ on the trees turn yellow and red.",
            hint: { pt: "Começa por l.", en: "It starts with l." },
            answers: ["leaves"],
            explanation: { pt: "O plural de *leaf* é irregular: *leaves*.", en: "The plural of *leaf* is irregular: *leaves*." }
          },
          {
            id: "b1-nature-004",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "choice",
            prompt: "It was dark and cold inside the ___.",
            options: ["coast", "cave", "cliff", "sunset"],
            answers: ["cave"],
            explanation: {
              pt: "Um espaço dentro da rocha é uma gruta: *cave*. Uma cave de casa é *basement*.",
              en: "A hole inside a mountain or cliff is a *cave*."
            }
          },
          {
            id: "b1-nature-005",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "order",
            tiles: ["we", "watched", "the", "sunset", "from", "the", "beach"],
            end: ".",
            answers: ["We watched the sunset from the beach", "From the beach we watched the sunset"],
            explanation: {
              pt: "*Sunset* é o pôr do sol; o nascer é *sunrise*.",
              en: "*Sunset* is in the evening, and *sunrise* is in the morning."
            }
          },
          {
            id: "b1-nature-006",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "fix",
            prompt: "There are many wildlifes in this park.",
            answers: [
              "There is a lot of wildlife in this park.",
              "There is lots of wildlife in this park.",
              "There is much wildlife in this park.",
              "There's a lot of wildlife in this park.",
              "There's lots of wildlife in this park.",
              "There's much wildlife in this park."
            ],
            explanation: {
              pt: "*Wildlife* não se conta: não tem plural e leva *there is*.",
              en: "*Wildlife* is uncountable: it has no plural and takes *there is*."
            }
          },
          {
            id: "b1-nature-007",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "gap",
            prompt: "The ___ was so strong that several buildings fell down.",
            hint: { pt: "Começa por e.", en: "It starts with e." },
            answers: ["earthquake"],
            explanation: {
              pt: "*Earthquake* junta *earth*, terra, e *quake*, tremer.",
              en: "*Earthquake* is *earth* + *quake*, which means shake."
            }
          },
          {
            id: "b1-nature-008",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["coast", "the land next to the sea"],
              ["valley", "low land between hills or mountains"],
              ["wildlife", "animals and plants living in nature"],
              ["sunset", "when the sun goes down in the evening"]
            ],
            explanation: {
              pt: "*Coast* é a zona junto ao mar; *beach* é a praia, com areia.",
              en: "The *coast* is all the land by the sea. A *beach* has sand or stones."
            }
          },
          {
            id: "b1-nature-009",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "choice",
            prompt: "The bird was sitting on a ___ of the old tree.",
            options: ["branch", "cave", "valley", "coast"],
            answers: ["branch"],
            explanation: {
              pt: "As partes de uma árvore onde pousam os pássaros são os ramos: *branches*.",
              en: "Birds sit on the *branches* of a tree."
            }
          },
          {
            id: "b1-nature-010",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "translate",
            prompt: "A aldeia fica na costa.",
            answers: ["The village is on the coast."],
            explanation: {
              pt: "\"Na costa\" é *on the coast*. *Village* é uma aldeia.",
              en: "The preposition is *on*: *on the coast*."
            }
          },
          {
            id: "b1-nature-011",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "gap",
            prompt: "We walked behind the ___ and got very wet.",
            hint: { pt: "Começa por w.", en: "It starts with w." },
            answers: ["waterfall"],
            explanation: {
              pt: "A água que cai de um sítio alto é uma *waterfall*.",
              en: "Water that falls from a high place is a *waterfall*."
            }
          },
          {
            id: "b1-nature-012",
            level: "B1",
            area: "vocabulary",
            topic: "nature",
            type: "choice",
            prompt: "The ___ are falling from the trees.",
            options: ["leafs", "leave", "leaf", "leaves"],
            answers: ["leaves"],
            explanation: {
              pt: "*Leaf* muda no plural: *leaves*, como *knife, knives*.",
              en: "*Leaf* changes in the plural: *leaves*, like *knife, knives*."
            }
          }
        ]
      }
    },
    {
      id: "b1-13",
      headline: undefined,
      title: { pt: "Pedir, deixar e convencer", en: "Asking, letting and persuading" },
      grammar: {
        topic: "verb-object-infinitive",
        title: { pt: "Verbo + objeto + infinitivo", en: "Verb + object + infinitive" },
        lesson: {
          points: [
            {
              pt: "Depois de *want, ask, tell, invite, advise, allow, expect, remind, teach* e *warn*, usa pessoa + *to* + verbo: *I want you to come*. Em português dizemos \"quero que venhas\", mas em inglês não se usa *that*.",
              en: "After *want, ask, tell, invite, advise, allow, expect, remind, teach* and *warn*, use person + *to* + verb: *I want you to come*. We don't use *that* after *want*."
            },
            {
              pt: "Na negativa, *not* vem antes de *to*: *She told me not to worry*.",
              en: "In the negative, *not* goes before *to*: *She told me not to worry*."
            },
            {
              pt: "*Make* (obrigar) e *let* (deixar) são diferentes: pessoa + verbo sem *to*: *They made me wait. She let me go*. Com *help* podes usar os dois: *help me carry* ou *help me to carry*.",
              en: "*Make* (force) and *let* (allow) are different: person + verb without *to*: *They made me wait. She let me go*. With *help* both are possible: *help me carry* or *help me to carry*."
            }
          ],
          examples: [
            {
              en: "I'd like you to meet my sister.",
              pt: "Gostava que conhecesses a minha irmã.",
              note: { pt: "Sem *that*.", en: "Without *that*." }
            },
            {
              en: "They asked us not to park there.",
              pt: "Pediram-nos para não estacionarmos ali.",
              note: { pt: "*Not to* + verbo.", en: "*Not to* + verb." }
            },
            {
              en: "My dad let me drive.",
              pt: "O meu pai deixou-me conduzir.",
              note: { pt: "*Let*: sem *to*.", en: "*Let*: no *to*." }
            },
            {
              en: "Onions make me cry.",
              pt: "As cebolas fazem-me chorar.",
              note: { pt: "*Make*: sem *to*.", en: "*Make*: no *to*." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-verb-object-infinitive-001",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "choice",
            prompt: "My parents want me ___ a doctor.",
            options: ["that I am", "being", "to be", "be"],
            answers: ["to be"],
            explanation: { pt: "*Want* + pessoa + *to* + verbo.", en: "*Want* + person + *to* + verb." }
          },
          {
            id: "b1-verb-object-infinitive-002",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "gap",
            prompt: "The teacher asked us ___ (be) quiet.",
            answers: ["to be"],
            explanation: { pt: "*Ask* + pessoa + *to* + verbo: um pedido.", en: "*Ask* + person + *to* + verb: a request." }
          },
          {
            id: "b1-verb-object-infinitive-003",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "fix",
            prompt: "I want that you come with me.",
            answers: ["I want you to come with me."],
            explanation: {
              pt: "\"Quero que venhas\" é *I want you to come*, sem *that*.",
              en: "We don't use *that* after *want*: *I want you to come*."
            }
          },
          {
            id: "b1-verb-object-infinitive-004",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "order",
            tiles: ["my", "boss", "allowed", "me", "to", "leave", "early"],
            end: ".",
            answers: ["My boss allowed me to leave early"],
            explanation: {
              pt: "*Allow* + pessoa + *to* + verbo: dar autorização.",
              en: "*Allow* + person + *to* + verb: give permission."
            }
          },
          {
            id: "b1-verb-object-infinitive-005",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "choice",
            prompt: "I was tired, but my mum made me ___ my room.",
            options: ["tidied", "tidy", "to tidy", "tidying"],
            answers: ["tidy"],
            explanation: {
              pt: "Depois de *make* + pessoa, o verbo vem sem *to*.",
              en: "After *make* + person, the verb has no *to*."
            }
          },
          {
            id: "b1-verb-object-infinitive-006",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "gap",
            prompt: "My parents don't let me ___ (stay) out late.",
            answers: ["stay"],
            explanation: { pt: "Depois de *let* + pessoa, o verbo vem sem *to*.", en: "After *let* + person, the verb has no *to*." }
          },
          {
            id: "b1-verb-object-infinitive-007",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "translate",
            prompt: "Ela convidou-me para jantar.",
            answers: ["She invited me to dinner.", "She invited me for dinner.", "She invited me to have dinner."],
            explanation: {
              pt: "*Invite* + pessoa + *to*. Pode seguir-se um nome (*to dinner*) ou um verbo (*to have dinner*).",
              en: "*Invite* + person + *to*. A noun (*to dinner*) or a verb (*to have dinner*) can follow."
            }
          },
          {
            id: "b1-verb-object-infinitive-008",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "choice",
            prompt: "The doctor advised him ___ smoking.",
            options: ["to stop", "stop", "that he stops", "stopping"],
            answers: ["to stop"],
            explanation: {
              pt: "*Advise* + pessoa + *to* + verbo: dar um conselho.",
              en: "*Advise* + person + *to* + verb: give advice."
            }
          },
          {
            id: "b1-verb-object-infinitive-009",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "fix",
            prompt: "He asked to me to help him.",
            answers: ["He asked me to help him."],
            explanation: {
              pt: "*Ask* leva a pessoa logo a seguir, sem *to*: *asked me*.",
              en: "*Ask* takes the person directly, without *to*: *asked me*."
            }
          },
          {
            id: "b1-verb-object-infinitive-010",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "gap",
            prompt: "Can you remind me ___ (buy) bread?",
            answers: ["to buy"],
            explanation: {
              pt: "*Remind* + pessoa + *to* + verbo: lembrar alguém de fazer algo.",
              en: "*Remind* + person + *to* + verb: help someone remember."
            }
          },
          {
            id: "b1-verb-object-infinitive-011",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "order",
            tiles: ["he", "taught", "his", "daughter", "to", "ride", "a", "bike"],
            end: ".",
            answers: ["He taught his daughter to ride a bike"],
            explanation: {
              pt: "*Teach* + pessoa + *to* + verbo. O passado de *teach* é *taught*.",
              en: "*Teach* + person + *to* + verb. The past of *teach* is *taught*."
            }
          },
          {
            id: "b1-verb-object-infinitive-012",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "choice",
            prompt: "They warned us ___ in the river.",
            options: ["to don't swim", "don't swim", "not swim", "not to swim"],
            answers: ["not to swim"],
            explanation: { pt: "A negativa é *not to* + verbo.", en: "The negative is *not to* + verb." }
          },
          {
            id: "b1-verb-object-infinitive-013",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "fix",
            prompt: "The film made me to cry.",
            answers: ["The film made me cry."],
            explanation: { pt: "Depois de *make* + pessoa não se usa *to*.", en: "After *make* + person we don't use *to*." }
          },
          {
            id: "b1-verb-object-infinitive-014",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "gap",
            prompt: "I expect them ___ (arrive) before lunch.",
            answers: ["to arrive"],
            explanation: { pt: "*Expect* + pessoa + *to* + verbo.", en: "*Expect* + person + *to* + verb." }
          },
          {
            id: "b1-verb-object-infinitive-015",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "choice",
            prompt: "I'd like ___ to my party.",
            options: ["you come", "to you come", "you to come", "that you come"],
            answers: ["you to come"],
            explanation: {
              pt: "*Would like* funciona como *want*: pessoa + *to* + verbo.",
              en: "*Would like* works like *want*: person + *to* + verb."
            }
          },
          {
            id: "b1-verb-object-infinitive-016",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "order",
            tiles: ["let", "me", "help", "you", "with", "those", "bags"],
            end: ".",
            answers: ["Let me help you with those bags"],
            explanation: {
              pt: "*Let me* + verbo sem *to* serve para oferecer ajuda.",
              en: "*Let me* + verb without *to* is a way to offer help."
            }
          },
          {
            id: "b1-verb-object-infinitive-017",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "translate",
            prompt: "Ele pediu-me para falar mais devagar.",
            answers: [
              "He asked me to speak more slowly.",
              "He asked me to speak slower.",
              "He asked me to talk more slowly.",
              "He asked me to talk slower."
            ],
            explanation: {
              pt: "\"Pedir para\" é *ask* + pessoa + *to* + verbo, sem *for*.",
              en: "We say *ask* + person + *to* + verb, without *for*."
            }
          },
          {
            id: "b1-verb-object-infinitive-018",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "gap",
            prompt: "Could you help me ___ (carry) this table?",
            answers: ["carry", "to carry"],
            explanation: { pt: "Depois de *help* + pessoa, o *to* é opcional.", en: "After *help* + person, *to* is optional." }
          },
          {
            id: "b1-verb-object-infinitive-019",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "fix",
            prompt: "Our teacher lets us to use our phones.",
            answers: ["Our teacher lets us use our phones."],
            explanation: { pt: "Depois de *let* + pessoa não se usa *to*.", en: "After *let* + person we don't use *to*." }
          },
          {
            id: "b1-verb-object-infinitive-020",
            level: "B1",
            area: "grammar",
            topic: "verb-object-infinitive",
            type: "choice",
            prompt: "She ___ me to lock the door before leaving.",
            options: ["let", "reminded", "said", "made"],
            answers: ["reminded"],
            explanation: {
              pt: "A seguir há pessoa + *to*, por isso só serve *reminded*. *Made* e *let* não levam *to*.",
              en: "Person + *to* follows, so only *reminded* works. *Made* and *let* don't take *to*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "social-interaction",
        title: { pt: "Interação social", en: "Social interaction" },
        words: [
          {
            id: "b1-word-greet",
            en: "greet",
            pt: "cumprimentar",
            example: "He greeted everyone with a smile.",
            examplePt: "Ele cumprimentou toda a gente com um sorriso."
          },
          {
            id: "b1-word-shake-hands",
            en: "shake hands",
            pt: "apertar a mão",
            example: "The two players shook hands.",
            examplePt: "Os dois jogadores apertaram a mão."
          },
          {
            id: "b1-word-apologise",
            en: "apologise",
            pt: "pedir desculpa",
            example: "You don't need to apologise.",
            examplePt: "Não precisas de pedir desculpa."
          },
          {
            id: "b1-word-refuse",
            en: "refuse",
            pt: "recusar",
            example: "She refused to answer.",
            examplePt: "Ela recusou-se a responder."
          },
          {
            id: "b1-word-promise",
            en: "promise",
            pt: "prometer",
            example: "He promised to write every week.",
            examplePt: "Ele prometeu escrever todas as semanas."
          },
          {
            id: "b1-word-complain",
            en: "complain",
            pt: "queixar-se, reclamar",
            example: "Stop complaining about the food!",
            examplePt: "Para de te queixar da comida!"
          },
          {
            id: "b1-word-guest",
            en: "guest",
            pt: "convidado, hóspede",
            example: "Our guests are staying until Sunday.",
            examplePt: "Os nossos convidados ficam até domingo."
          },
          {
            id: "b1-word-hug",
            en: "hug",
            pt: "abraçar, abraço",
            example: "They hugged at the airport.",
            examplePt: "Abraçaram-se no aeroporto."
          },
          {
            id: "b1-word-chat",
            en: "chat",
            pt: "conversar",
            example: "We chatted for two hours.",
            examplePt: "Conversámos durante duas horas."
          },
          {
            id: "b1-word-keep-in-touch",
            en: "keep in touch",
            pt: "manter contacto",
            example: "Do you keep in touch with your old friends?",
            examplePt: "Manténs contacto com os teus velhos amigos?"
          }
        ],
        exercises: [
          {
            id: "b1-social-interaction-001",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "match",
            pairsLang: "pt",
            pairs: [["greet", "cumprimentar"], ["hug", "abraçar"], ["refuse", "recusar"], ["guest", "convidado"]],
            explanation: {
              pt: "*Guest* é a pessoa convidada. Quem recebe é o *host*.",
              en: "A *guest* is invited. The person who invites is the *host*."
            }
          },
          {
            id: "b1-social-interaction-002",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "choice",
            prompt: "In my country, people ___ hands when they meet for the first time.",
            options: ["shake", "give", "press", "greet"],
            answers: ["shake"],
            explanation: { pt: "\"Dar um aperto de mão\" é *shake hands*.", en: "The phrase is *shake hands*." }
          },
          {
            id: "b1-social-interaction-003",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "gap",
            prompt: "I ___ to my neighbour for the noise. I said I was sorry.",
            hint: { pt: "Começa por a.", en: "It starts with a." },
            answers: ["apologised", "apologized"],
            explanation: {
              pt: "Pedir desculpa é *apologise to* alguém *for* alguma coisa.",
              en: "To say sorry is *apologise to* someone *for* something."
            }
          },
          {
            id: "b1-social-interaction-004",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "choice",
            prompt: "The soup was cold, so we ___ to the waiter.",
            options: ["apologised", "promised", "refused", "complained"],
            answers: ["complained"],
            explanation: {
              pt: "Reclamar é *complain to* alguém *about* alguma coisa.",
              en: "To say you aren't happy is *complain to* someone *about* something."
            }
          },
          {
            id: "b1-social-interaction-005",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "order",
            tiles: ["let's", "keep", "in", "touch", "after", "the", "course"],
            end: ".",
            answers: ["Let's keep in touch after the course", "After the course let's keep in touch"],
            explanation: { pt: "*Keep in touch* é manter contacto.", en: "To *keep in touch* is to continue to write or call." }
          },
          {
            id: "b1-social-interaction-006",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "fix",
            prompt: "She thanked me by my help.",
            answers: ["She thanked me for my help."],
            explanation: {
              pt: "Agradecer algo é *thank someone for something*.",
              en: "The correct preposition is *for*: *thank someone for something*."
            }
          },
          {
            id: "b1-social-interaction-007",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "gap",
            prompt: "I'll never be late again, I ___!",
            hint: { pt: "Começa por p.", en: "It starts with p." },
            answers: ["promise"],
            explanation: { pt: "\"Prometo!\" é *I promise!*", en: "To say you will certainly do something is *promise*." }
          },
          {
            id: "b1-social-interaction-008",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["chat", "talk in a friendly, relaxed way"],
              ["complain", "say that you aren't happy with something"],
              ["keep in touch", "continue to write to or call someone"],
              ["refuse", "say no to something"]
            ],
            explanation: {
              pt: "*Refuse* também se usa com verbo: *refuse to go*.",
              en: "We also use *refuse* with a verb: *refuse to go*."
            }
          },
          {
            id: "b1-social-interaction-009",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "choice",
            prompt: "We have six ___ for dinner tonight, so we need more chairs.",
            options: ["invites", "customers", "guests", "hosts"],
            answers: ["guests"],
            explanation: {
              pt: "Quem vem jantar a nossa casa é *guest*. *Host* é quem recebe.",
              en: "People who come to your house for dinner are *guests*. The *host* is you."
            }
          },
          {
            id: "b1-social-interaction-010",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "translate",
            prompt: "Ele pediu desculpa.",
            answers: ["He apologised.", "He apologized.", "He said that he was sorry.", "He said he was sorry.", "He said sorry."],
            explanation: {
              pt: "\"Pedir desculpa\" é um só verbo: *apologise*. Também se diz *say sorry*.",
              en: "The verb is *apologise*. We also say *say sorry*."
            }
          },
          {
            id: "b1-social-interaction-011",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "gap",
            prompt: "Come here and give me a ___! I missed you.",
            hint: { pt: "Começa por h.", en: "It starts with h." },
            answers: ["hug"],
            explanation: {
              pt: "Um abraço é *a hug*: *give someone a hug*.",
              en: "When you put your arms around someone, you give them a *hug*."
            }
          },
          {
            id: "b1-social-interaction-012",
            level: "B1",
            area: "vocabulary",
            topic: "social-interaction",
            type: "choice",
            prompt: "I offered to pay, but he ___. He paid for everything.",
            options: ["greeted", "refused", "complained", "apologised"],
            answers: ["refused"],
            explanation: { pt: "Ele não aceitou: *refused*.", en: "He said no: he *refused*." }
          }
        ]
      }
    },
    {
      id: "b1-14",
      headline: undefined,
      title: { pt: "Planos que mudaram", en: "Plans that changed" },
      grammar: {
        topic: "was-going-to",
        title: { pt: "was/were going to", en: "was/were going to" },
        lesson: {
          points: [
            {
              pt: "*Was / were going to* + verbo fala de um plano do passado que, quase sempre, não aconteceu: *I was going to call you, but I forgot*. É o nosso \"eu ia ligar-te\".",
              en: "*Was / were going to* + verb is for a past plan that usually didn't happen: *I was going to call you, but I forgot*."
            },
            {
              pt: "Muitas vezes segue-se *but* e o que realmente aconteceu, no past simple: *We were going to walk, but it rained*.",
              en: "It is often followed by *but* and what really happened, in the past simple: *We were going to walk, but it rained*."
            },
            {
              pt: "Também serve para o que se via que ia acontecer: *The sky was black. It was going to rain*. Na negativa e na pergunta muda só o *be*: *I wasn't going to... Were you going to...?*",
              en: "It also describes what was clearly about to happen: *The sky was black. It was going to rain*. In negatives and questions only *be* changes: *I wasn't going to... Were you going to...?*"
            }
          ],
          examples: [
            {
              en: "She was going to study law.",
              pt: "Ela ia estudar Direito.",
              note: { pt: "Era o plano, mas mudou.", en: "It was the plan, but it changed." }
            },
            {
              en: "We were going to leave at six, but Paul was late.",
              pt: "Íamos sair às seis, mas o Paul atrasou-se.",
              note: { pt: "Plano + o que aconteceu.", en: "Plan + what happened." }
            },
            {
              en: "I wasn't going to say anything.",
              pt: "Eu não ia dizer nada.",
              note: { pt: "Negativa.", en: "Negative." }
            },
            { en: "Were you going to pay for this?", pt: "Ias pagar isto?", note: { pt: "Pergunta.", en: "Question." } }
          ]
        },
        exercises: [
          {
            id: "b1-was-going-to-001",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "choice",
            prompt: "I ___ call you, but I forgot.",
            options: ["was going to", "am going to", "went to", "was going"],
            answers: ["was going to"],
            explanation: {
              pt: "Era um plano do passado que não aconteceu: *was going to* + verbo.",
              en: "It was a past plan that didn't happen: *was going to* + verb."
            }
          },
          {
            id: "b1-was-going-to-002",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "gap",
            prompt: "We ___ (buy) that flat, but it was too expensive.",
            hint: { pt: "Usa was/were going to.", en: "Use was/were going to." },
            answers: ["were going to buy"],
            explanation: { pt: "Com *we* usa-se *were*: *were going to buy*.", en: "With *we* we use *were*: *were going to buy*." }
          },
          {
            id: "b1-was-going-to-003",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "fix",
            prompt: "I was go to study last night, but I fell asleep.",
            answers: ["I was going to study last night, but I fell asleep.", "I was going to study last night but I fell asleep."],
            explanation: { pt: "A forma é *was going to*, com -ing.", en: "The form is *was going to*, with -ing." }
          },
          {
            id: "b1-was-going-to-004",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "order",
            tiles: ["she", "was", "going", "to", "study", "law"],
            end: ".",
            answers: ["She was going to study law"],
            explanation: { pt: "*Was going to* + verbo na forma base.", en: "*Was going to* + base verb." }
          },
          {
            id: "b1-was-going-to-005",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "choice",
            prompt: "They ___ get married in May, but they changed the date.",
            options: ["was going to", "are going to", "were going", "were going to"],
            answers: ["were going to"],
            explanation: {
              pt: "*They* leva *were*, e o plano mudou no passado.",
              en: "*They* takes *were*, and the plan changed in the past."
            }
          },
          {
            id: "b1-was-going-to-006",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "translate",
            prompt: "Eu ia ligar-te.",
            answers: ["I was going to call you.", "I was going to phone you.", "I was going to ring you."],
            explanation: {
              pt: "\"Eu ia\" + verbo é *I was going to* + verbo.",
              en: "For a past plan we say *I was going to* + verb."
            }
          },
          {
            id: "b1-was-going-to-007",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "gap",
            prompt: "What ___ (you / say)? Sorry, I interrupted you.",
            hint: { pt: "Usa was/were going to.", en: "Use was/were going to." },
            answers: ["were you going to say"],
            explanation: { pt: "Na pergunta, *were* vem antes de *you*.", en: "In the question, *were* goes before *you*." }
          },
          {
            id: "b1-was-going-to-008",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "choice",
            prompt: "I remember that the sky was black. It ___ rain.",
            options: ["goes to", "was going", "was going to", "is going to"],
            answers: ["was going to"],
            explanation: {
              pt: "Via-se que ia chover, num momento do passado: *was going to*.",
              en: "We could see that rain was coming, at a past moment: *was going to*."
            }
          },
          {
            id: "b1-was-going-to-009",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "fix",
            prompt: "He were going to sell his car, but he kept it.",
            answers: ["He was going to sell his car, but he kept it.", "He was going to sell his car but he kept it."],
            explanation: { pt: "Com *he* usa-se *was*.", en: "With *he* we use *was*." }
          },
          {
            id: "b1-was-going-to-010",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "order",
            tiles: ["I", "wasn't", "going", "to", "tell", "you", "the", "secret"],
            end: ".",
            answers: ["I wasn't going to tell you the secret"],
            explanation: {
              pt: "Na negativa muda só o verbo *be*: *wasn't going to*.",
              en: "In the negative only *be* changes: *wasn't going to*."
            }
          },
          {
            id: "b1-was-going-to-011",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "gap",
            prompt: "I ___ (not / come), but Mia persuaded me.",
            hint: { pt: "Usa was/were going to.", en: "Use was/were going to." },
            answers: ["wasn't going to come", "was not going to come"],
            explanation: {
              pt: "O plano era não ir: *wasn't going to come*.",
              en: "The plan was to stay away: *wasn't going to come*."
            }
          },
          {
            id: "b1-was-going-to-012",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "choice",
            prompt: "I was going to cook dinner, but ___ some pizza.",
            options: ["Leo buying", "Leo bought", "Leo was going to buy", "Leo buys"],
            answers: ["Leo bought"],
            explanation: {
              pt: "Depois de *but* vem o que realmente aconteceu, no past simple.",
              en: "After *but* comes what really happened, in the past simple."
            }
          },
          {
            id: "b1-was-going-to-013",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "fix",
            prompt: "We were going drive to Faro, but the car broke down.",
            answers: [
              "We were going to drive to Faro, but the car broke down.",
              "We were going to drive to Faro but the car broke down."
            ],
            explanation: { pt: "Falta *to*: *going to drive*.", en: "*To* is missing: *going to drive*." }
          },
          {
            id: "b1-was-going-to-014",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "gap",
            prompt: "Why did you buy milk? I ___ (buy) some this afternoon.",
            hint: { pt: "Usa was/were going to.", en: "Use was/were going to." },
            answers: ["was going to buy"],
            explanation: { pt: "Era o meu plano, mas alguém se antecipou.", en: "It was my plan, but someone did it first." }
          },
          {
            id: "b1-was-going-to-015",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "choice",
            prompt: "\"Did you phone the bank?\" \"I ___, but it was closed.\"",
            options: ["was going to", "went to", "was", "am going to"],
            answers: ["was going to"],
            explanation: {
              pt: "Não se repete o verbo: *I was going to* (phone).",
              en: "We don't repeat the verb: *I was going to* (phone)."
            }
          },
          {
            id: "b1-was-going-to-016",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "order",
            tiles: ["were", "you", "going", "to", "say", "something"],
            end: "?",
            answers: ["Were you going to say something"],
            explanation: { pt: "*Were* + *you* + *going to* + verbo.", en: "*Were* + *you* + *going to* + verb." }
          },
          {
            id: "b1-was-going-to-017",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "translate",
            prompt: "Íamos viajar, mas o João ficou doente.",
            answers: [
              "We were going to travel, but João got ill.",
              "We were going to travel, but João got sick.",
              "We were going to travel, but João became ill.",
              "We were going to travel, but João became sick.",
              "We were going to travel, but João was ill.",
              "We were going to travel, but João was sick.",
              "We were going to travel, but João fell ill.",
              "We were going to travel, but João fell sick.",
              "We were going to travel, but Joao got ill.",
              "We were going to travel, but Joao got sick.",
              "We were going to travel, but Joao became ill.",
              "We were going to travel, but Joao became sick.",
              "We were going to travel, but Joao was ill.",
              "We were going to travel, but Joao was sick.",
              "We were going to travel, but Joao fell ill.",
              "We were going to travel, but Joao fell sick.",
              "We were going to travel but João got ill.",
              "We were going to travel but João got sick.",
              "We were going to travel but João became ill.",
              "We were going to travel but João became sick.",
              "We were going to travel but João was ill.",
              "We were going to travel but João was sick.",
              "We were going to travel but João fell ill.",
              "We were going to travel but João fell sick.",
              "We were going to travel but Joao got ill.",
              "We were going to travel but Joao got sick.",
              "We were going to travel but Joao became ill.",
              "We were going to travel but Joao became sick.",
              "We were going to travel but Joao was ill.",
              "We were going to travel but Joao was sick.",
              "We were going to travel but Joao fell ill.",
              "We were going to travel but Joao fell sick."
            ],
            explanation: {
              pt: "\"Íamos\" + verbo é *We were going to*. Depois de *but*, past simple.",
              en: "For the plan we use *We were going to*. After *but*, the past simple."
            }
          },
          {
            id: "b1-was-going-to-018",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "choice",
            prompt: "They ___ to stay for a week, but they left after two days.",
            options: ["was going", "are going", "would", "were going"],
            answers: ["were going"],
            explanation: {
              pt: "O plano era ficar uma semana: *were going to stay*.",
              en: "The plan was to stay for a week: *were going to stay*."
            }
          },
          {
            id: "b1-was-going-to-019",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "gap",
            prompt: "The plane ___ (leave) at six, but there was a problem with an engine.",
            hint: { pt: "Usa was/were going to.", en: "Use was/were going to." },
            answers: ["was going to leave"],
            explanation: { pt: "O avião devia partir às seis e não partiu.", en: "The plan was six o'clock, but it didn't happen." }
          },
          {
            id: "b1-was-going-to-020",
            level: "B1",
            area: "grammar",
            topic: "was-going-to",
            type: "fix",
            prompt: "I was going to bought a new phone, but I repaired the old one.",
            answers: [
              "I was going to buy a new phone, but I repaired the old one.",
              "I was going to buy a new phone but I repaired the old one."
            ],
            explanation: {
              pt: "Depois de *going to* usa-se a forma base: *buy*.",
              en: "After *going to* we use the base form: *buy*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "transport",
        title: { pt: "Transportes", en: "Transport" },
        words: [
          {
            id: "b1-word-break-down",
            en: "break down",
            pt: "avariar",
            example: "The bus broke down on the bridge.",
            examplePt: "O autocarro avariou na ponte."
          },
          {
            id: "b1-word-traffic-jam",
            en: "traffic jam",
            pt: "engarrafamento",
            example: "We sat in a traffic jam for an hour.",
            examplePt: "Estivemos uma hora num engarrafamento."
          },
          {
            id: "b1-word-lorry",
            en: "lorry",
            pt: "camião",
            example: "A lorry was blocking the road.",
            examplePt: "Um camião estava a bloquear a estrada."
          },
          {
            id: "b1-word-fine",
            en: "fine",
            pt: "multa",
            example: "The fine was a hundred euros.",
            examplePt: "A multa foi de cem euros."
          },
          {
            id: "b1-word-on-time",
            en: "on time",
            pt: "a horas, pontualmente",
            example: "Please be on time.",
            examplePt: "Por favor, chega a horas."
          },
          {
            id: "b1-word-speed-limit",
            en: "speed limit",
            pt: "limite de velocidade",
            example: "What's the speed limit in this village?",
            examplePt: "Qual é o limite de velocidade nesta aldeia?"
          },
          {
            id: "b1-word-helmet",
            en: "helmet",
            pt: "capacete",
            example: "This helmet is too small for me.",
            examplePt: "Este capacete é demasiado pequeno para mim."
          },
          {
            id: "b1-word-give-someone-a-lift",
            en: "give someone a lift",
            pt: "dar boleia a alguém",
            example: "Can you give Sara a lift?",
            examplePt: "Podes dar boleia à Sara?"
          },
          {
            id: "b1-word-change-trains",
            en: "change trains",
            pt: "mudar de comboio",
            example: "We changed trains in Madrid.",
            examplePt: "Mudámos de comboio em Madrid."
          },
          {
            id: "b1-word-pedestrian",
            en: "pedestrian",
            pt: "peão",
            example: "This street is only for pedestrians.",
            examplePt: "Esta rua é só para peões."
          }
        ],
        exercises: [
          {
            id: "b1-transport-001",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "match",
            pairsLang: "pt",
            pairs: [["lorry", "camião"], ["fine", "multa"], ["helmet", "capacete"], ["pedestrian", "peão"]],
            explanation: {
              pt: "*Fine* também é \"bem\" (*I'm fine*), mas como nome é uma multa.",
              en: "*Fine* also means well (*I'm fine*), but as a noun it is money you pay for breaking a rule."
            }
          },
          {
            id: "b1-transport-002",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "choice",
            prompt: "Our car ___ down on the motorway, so we called a mechanic.",
            options: ["went", "turned", "broke", "fell"],
            answers: ["broke"],
            explanation: {
              pt: "Avariar é *break down*, no passado *broke down*.",
              en: "When a car stops working, it *breaks down*. The past is *broke down*."
            }
          },
          {
            id: "b1-transport-003",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "gap",
            prompt: "There was an accident, and we were in a traffic ___ for two hours.",
            hint: { pt: "Começa por j.", en: "It starts with j." },
            answers: ["jam"],
            explanation: {
              pt: "Um engarrafamento é *traffic jam*. *Jam* também é compota.",
              en: "A long line of cars that can't move is a *traffic jam*. *Jam* is also a sweet food."
            }
          },
          {
            id: "b1-transport-004",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "choice",
            prompt: "Can you give me a ___ to the station?",
            options: ["walk", "lift", "travel", "way"],
            answers: ["lift"],
            explanation: {
              pt: "Dar boleia é *give someone a lift*. Nos Estados Unidos diz-se *a ride*.",
              en: "To take someone in your car is *give someone a lift*. In the United States, it is *a ride*."
            }
          },
          {
            id: "b1-transport-005",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "order",
            tiles: ["you", "have", "to", "change", "trains", "in", "Oxford"],
            end: ".",
            answers: ["You have to change trains in Oxford", "In Oxford you have to change trains"],
            explanation: {
              pt: "*Change trains* usa o plural e não leva preposição.",
              en: "We say *change trains*, in the plural and without a preposition."
            }
          },
          {
            id: "b1-transport-006",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "fix",
            prompt: "He got a fine because he was driving too fastly.",
            answers: ["He got a fine because he was driving too fast."],
            explanation: {
              pt: "*Fast* também é advérbio. *Fastly* não existe.",
              en: "*Fast* is also an adverb. *Fastly* doesn't exist."
            }
          },
          {
            id: "b1-transport-007",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "gap",
            prompt: "The speed ___ here is 50 km/h.",
            hint: { pt: "Começa por l.", en: "It starts with l." },
            answers: ["limit"],
            explanation: {
              pt: "O limite de velocidade é *speed limit*.",
              en: "The highest speed you can drive is the *speed limit*."
            }
          },
          {
            id: "b1-transport-008",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["on time", "not early and not late"],
              ["pedestrian", "a person who is walking"],
              ["give someone a lift", "take someone somewhere in your car"],
              ["traffic jam", "a long line of cars that can't move"]
            ],
            explanation: {
              pt: "*On time* é à hora marcada. *In time* é a tempo, antes de ser tarde.",
              en: "*On time* is at the right time. *In time* is before it is too late."
            }
          },
          {
            id: "b1-transport-009",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "choice",
            prompt: "You must wear a ___ when you ride a motorbike.",
            options: ["helmet", "cap", "lorry", "scarf"],
            answers: ["helmet"],
            explanation: { pt: "O que protege a cabeça é o capacete: *helmet*.", en: "A *helmet* protects your head." }
          },
          {
            id: "b1-transport-010",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "translate",
            prompt: "O carro avariou.",
            answers: ["The car broke down.", "The car has broken down."],
            explanation: { pt: "\"Avariar\", para veículos, é *break down*.", en: "For vehicles we say *break down*." }
          },
          {
            id: "b1-transport-011",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "gap",
            prompt: "I got a €60 ___ because I parked in the wrong place.",
            hint: { pt: "Começa por f.", en: "It starts with f." },
            answers: ["fine"],
            explanation: {
              pt: "O dinheiro que se paga por não cumprir uma regra é *a fine*.",
              en: "Money you pay for breaking a rule is a *fine*."
            }
          },
          {
            id: "b1-transport-012",
            level: "B1",
            area: "vocabulary",
            topic: "transport",
            type: "choice",
            prompt: "Trains here are never late. They always leave ___.",
            options: ["in the hour", "at times", "on the time", "on time"],
            answers: ["on time"],
            explanation: { pt: "\"A horas\" é *on time*, sem artigo.", en: "At the right time is *on time*, without an article." }
          }
        ]
      }
    },
    {
      id: "b1-15",
      headline: undefined,
      title: { pt: "Mandar fazer", en: "Getting things done" },
      grammar: {
        topic: "have-something-done",
        title: { pt: "have/get something done", en: "have/get something done" },
        lesson: {
          points: [
            {
              pt: "Quando outra pessoa faz um serviço por ti, usa *have* + coisa + particípio: *I had my hair cut* = fui cortar o cabelo ao cabeleireiro. *I cut my hair* quer dizer que o cortei eu.",
              en: "When someone else does a job for you, use *have* + thing + participle: *I had my hair cut* (at the hairdresser's). *I cut my hair* means I did it."
            },
            {
              pt: "O tempo está em *have*: *I have it cleaned every month, I had it cleaned, I'm going to have it cleaned*. As perguntas fazem-se com *do*: *Do you have your eyes tested every year?*",
              en: "*Have* shows the time: *I have it cleaned every month, I had it cleaned, I'm going to have it cleaned*. Questions use *do*: *Do you have your eyes tested every year?*"
            },
            {
              pt: "Na conversa usa-se muito *get*, com o mesmo sentido: *I need to get my phone repaired*. A ordem é sempre: coisa primeiro, particípio depois.",
              en: "In conversation we often use *get* with the same meaning: *I need to get my phone repaired*. The order is always the thing first, then the participle."
            }
          ],
          examples: [
            {
              en: "We had the walls painted.",
              pt: "Mandámos pintar as paredes.",
              note: { pt: "Outra pessoa pintou.", en: "Someone else painted them." }
            },
            {
              en: "She gets her nails done on Fridays.",
              pt: "Ela arranja as unhas à sexta-feira.",
              note: { pt: "*Get*, mais informal.", en: "*Get*, more informal." }
            },
            {
              en: "I'm having my car washed.",
              pt: "Estão a lavar-me o carro.",
              note: { pt: "O tempo muda em *have*.", en: "The tense changes in *have*." }
            },
            {
              en: "Did you have the cake made?",
              pt: "Mandaste fazer o bolo?",
              note: { pt: "Pergunta com *did*.", en: "Question with *did*." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-have-something-done-001",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "choice",
            prompt: "I'm going to the hairdresser's to ___.",
            options: ["have my hair cutting", "have my hair to cut", "have my hair cut", "have cut my hair"],
            answers: ["have my hair cut"],
            explanation: {
              pt: "*Have* + coisa + particípio: *have my hair cut*.",
              en: "*Have* + thing + participle: *have my hair cut*."
            }
          },
          {
            id: "b1-have-something-done-002",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "gap",
            prompt: "She had her car ___ (repair) last week.",
            answers: ["repaired"],
            explanation: {
              pt: "Outra pessoa arranjou o carro: usa-se o particípio.",
              en: "Someone else did the job, so we use the participle."
            }
          },
          {
            id: "b1-have-something-done-003",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "fix",
            prompt: "I had painted my room by a professional.",
            answers: ["I had my room painted by a professional."],
            explanation: {
              pt: "A coisa vem antes do particípio: *had my room painted*.",
              en: "The thing goes before the participle: *had my room painted*."
            }
          },
          {
            id: "b1-have-something-done-004",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "order",
            tiles: ["we", "are", "having", "our", "kitchen", "painted"],
            end: ".",
            answers: ["We are having our kitchen painted"],
            explanation: { pt: "*Are having* mostra que está a acontecer agora.", en: "*Are having* shows it is happening now." }
          },
          {
            id: "b1-have-something-done-005",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "choice",
            prompt: "Where do you ___ your clothes cleaned?",
            options: ["take", "get", "make", "do"],
            answers: ["get"],
            explanation: {
              pt: "*Get* + coisa + particípio é o mesmo que *have*, mas mais informal.",
              en: "*Get* + thing + participle is the same as *have*, but more informal."
            }
          },
          {
            id: "b1-have-something-done-006",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "gap",
            prompt: "I need to get my passport ___ (renew).",
            answers: ["renewed"],
            explanation: { pt: "*Get* + coisa + particípio: *renewed*.", en: "*Get* + thing + participle: *renewed*." }
          },
          {
            id: "b1-have-something-done-007",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "choice",
            prompt: "He ___ his teeth checked every six months.",
            options: ["has", "is", "does", "makes"],
            answers: ["has"],
            explanation: { pt: "É um hábito: present simple de *have*.", en: "It is a habit: the present simple of *have*." }
          },
          {
            id: "b1-have-something-done-008",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "translate",
            prompt: "Cortei o cabelo no cabeleireiro.",
            answers: [
              "I had my hair cut at the hairdresser.",
              "I had my hair cut at the hairdresser's.",
              "I had my hair cut by the hairdresser.",
              "I had my hair cut by the hairdresser's.",
              "I got my hair cut at the hairdresser.",
              "I got my hair cut at the hairdresser's.",
              "I got my hair cut by the hairdresser.",
              "I got my hair cut by the hairdresser's."
            ],
            explanation: { pt: "Foi outra pessoa que cortou: *I had my hair cut*.", en: "Someone else cut it: *I had my hair cut*." }
          },
          {
            id: "b1-have-something-done-009",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "fix",
            prompt: "They had their house paint last year.",
            answers: ["They had their house painted last year."],
            explanation: {
              pt: "Depois da coisa usa-se o particípio: *painted*.",
              en: "After the thing we use the participle: *painted*."
            }
          },
          {
            id: "b1-have-something-done-010",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "gap",
            prompt: "How often ___ (you / have) your eyes tested?",
            answers: ["do you have"],
            explanation: {
              pt: "Aqui *have* é um verbo normal, por isso a pergunta leva *do*.",
              en: "Here *have* is a normal verb, so the question needs *do*."
            }
          },
          {
            id: "b1-have-something-done-011",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "order",
            tiles: ["did", "you", "have", "your", "photo", "taken"],
            end: "?",
            answers: ["Did you have your photo taken"],
            explanation: { pt: "*Did* + *you have* + coisa + particípio.", en: "*Did* + *you have* + thing + participle." }
          },
          {
            id: "b1-have-something-done-012",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "choice",
            prompt: "The roof is broken. We must ___.",
            options: ["have repaired it", "it have repaired", "have it repair", "have it repaired"],
            answers: ["have it repaired"],
            explanation: { pt: "*It* fica entre *have* e o particípio.", en: "*It* goes between *have* and the participle." }
          },
          {
            id: "b1-have-something-done-013",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "gap",
            prompt: "I'm going to have a cake ___ (make) for the party.",
            answers: ["made"],
            explanation: { pt: "O particípio de *make* é *made*.", en: "The participle of *make* is *made*." }
          },
          {
            id: "b1-have-something-done-014",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "fix",
            prompt: "She is having repaired her computer.",
            answers: ["She is having her computer repaired.", "She's having her computer repaired."],
            explanation: {
              pt: "A ordem é coisa + particípio: *her computer repaired*.",
              en: "The order is thing + participle: *her computer repaired*."
            }
          },
          {
            id: "b1-have-something-done-015",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "choice",
            prompt: "\"Did you paint the room yourselves?\" \"No, we ___.\"",
            options: ["have painted it", "have it paint", "had it painted", "painted it"],
            answers: ["had it painted"],
            explanation: {
              pt: "Não foram eles: outra pessoa pintou. *Had it painted*.",
              en: "They didn't do it: someone else did. *Had it painted*."
            }
          },
          {
            id: "b1-have-something-done-016",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "order",
            tiles: ["I", "want", "to", "have", "this", "jacket", "cleaned"],
            end: ".",
            answers: ["I want to have this jacket cleaned"],
            explanation: {
              pt: "Depois de *want to* usa-se *have* + coisa + particípio.",
              en: "After *want to* we use *have* + thing + participle."
            }
          },
          {
            id: "b1-have-something-done-017",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "gap",
            prompt: "They ___ (have) a new window put in last month.",
            answers: ["had"],
            explanation: { pt: "*Last month* é passado: *had*.", en: "*Last month* is in the past: *had*." }
          },
          {
            id: "b1-have-something-done-018",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "translate",
            prompt: "Mandei arranjar o telemóvel.",
            answers: [
              "I had my phone repaired.",
              "I had my phone fixed.",
              "I had my phone mended.",
              "I had my mobile repaired.",
              "I had my mobile fixed.",
              "I had my mobile mended.",
              "I had my mobile phone repaired.",
              "I had my mobile phone fixed.",
              "I had my mobile phone mended.",
              "I got my phone repaired.",
              "I got my phone fixed.",
              "I got my phone mended.",
              "I got my mobile repaired.",
              "I got my mobile fixed.",
              "I got my mobile mended.",
              "I got my mobile phone repaired.",
              "I got my mobile phone fixed.",
              "I got my mobile phone mended."
            ],
            explanation: {
              pt: "\"Mandar arranjar\" é *have* ou *get* + coisa + *repaired*.",
              en: "When someone else does it, we use *have* or *get* + thing + *repaired*."
            }
          },
          {
            id: "b1-have-something-done-019",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "choice",
            prompt: "I don't cut the grass myself. I ___.",
            options: ["am cut", "have it cut", "have cut it", "cut it"],
            answers: ["have it cut"],
            explanation: {
              pt: "Outra pessoa corta: *have it cut*. O particípio de *cut* é igual.",
              en: "Someone else does it: *have it cut*. The participle of *cut* is the same."
            }
          },
          {
            id: "b1-have-something-done-020",
            level: "B1",
            area: "grammar",
            topic: "have-something-done",
            type: "fix",
            prompt: "You should get your eyes testing.",
            answers: ["You should get your eyes tested."],
            explanation: {
              pt: "Depois da coisa usa-se o particípio, e não -ing.",
              en: "After the thing we use the participle, not -ing."
            }
          }
        ]
      },
      vocabulary: {
        topic: "services",
        title: { pt: "Serviços", en: "Services" },
        words: [
          {
            id: "b1-word-plumber",
            en: "plumber",
            pt: "canalizador",
            example: "The plumber came in ten minutes.",
            examplePt: "O canalizador chegou em dez minutos."
          },
          {
            id: "b1-word-electrician",
            en: "electrician",
            pt: "eletricista",
            example: "My uncle is an electrician.",
            examplePt: "O meu tio é eletricista."
          },
          {
            id: "b1-word-mechanic",
            en: "mechanic",
            pt: "mecânico",
            example: "The mechanic found the problem.",
            examplePt: "O mecânico encontrou o problema."
          },
          {
            id: "b1-word-dry-cleaner-s",
            en: "dry cleaner's",
            pt: "lavandaria",
            example: "I took my suit to the dry cleaner's.",
            examplePt: "Levei o fato à lavandaria."
          },
          {
            id: "b1-word-deliver",
            en: "deliver",
            pt: "entregar (ao domicílio)",
            example: "They deliver until midnight.",
            examplePt: "Eles entregam até à meia-noite."
          },
          {
            id: "b1-word-charge",
            en: "charge",
            pt: "cobrar",
            example: "They charged us for the water.",
            examplePt: "Cobraram-nos a água."
          },
          {
            id: "b1-word-account",
            en: "account",
            pt: "conta (bancária, online)",
            example: "I forgot my account number.",
            examplePt: "Esqueci-me do número da minha conta."
          },
          {
            id: "b1-word-tip",
            en: "tip",
            pt: "gorjeta",
            example: "Do people leave a tip here?",
            examplePt: "As pessoas deixam gorjeta aqui?"
          },
          {
            id: "b1-word-out-of-order",
            en: "out of order",
            pt: "avariado, fora de serviço",
            example: "The machine is out of order.",
            examplePt: "A máquina está avariada."
          },
          {
            id: "b1-word-available",
            en: "available",
            pt: "disponível",
            example: "Is this room available tonight?",
            examplePt: "Este quarto está disponível esta noite?"
          }
        ],
        exercises: [
          {
            id: "b1-services-001",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "match",
            pairsLang: "pt",
            pairs: [["plumber", "canalizador"], ["tip", "gorjeta"], ["deliver", "entregar"], ["mechanic", "mecânico"]],
            explanation: { pt: "O b de *plumber* não se pronuncia.", en: "We don't pronounce the b in *plumber*." }
          },
          {
            id: "b1-services-002",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "choice",
            prompt: "There's water all over the bathroom floor! Call a ___.",
            options: ["plumber", "mechanic", "waiter", "hairdresser"],
            answers: ["plumber"],
            explanation: { pt: "Quem trata de canos e água é o *plumber*.", en: "A *plumber* repairs water pipes." }
          },
          {
            id: "b1-services-003",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "gap",
            prompt: "The lift is out of ___, so we have to use the stairs.",
            hint: { pt: "Começa por o.", en: "It starts with o." },
            answers: ["order"],
            explanation: { pt: "Fora de serviço é *out of order*.", en: "When a public machine doesn't work, it is *out of order*." }
          },
          {
            id: "b1-services-004",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "choice",
            prompt: "How much do you ___ for a haircut?",
            options: ["cost", "count", "price", "charge"],
            answers: ["charge"],
            explanation: {
              pt: "Pedir dinheiro por um serviço é *charge*. *Cost* usa-se com a coisa: *How much does it cost?*",
              en: "To ask for money for a service is *charge*. We use *cost* with the thing: *How much does it cost?*"
            }
          },
          {
            id: "b1-services-005",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "order",
            tiles: ["they", "deliver", "the", "shopping", "to", "your", "door"],
            end: ".",
            answers: ["They deliver the shopping to your door", "They deliver to your door the shopping"],
            explanation: {
              pt: "*Deliver* leva a coisa e depois *to* + lugar.",
              en: "*Deliver* takes the thing and then *to* + place."
            }
          },
          {
            id: "b1-services-006",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "fix",
            prompt: "I opened a bank count last week.",
            answers: ["I opened a bank account last week."],
            explanation: {
              pt: "Uma conta bancária é *account*. *Count* é contar números.",
              en: "You keep money in a bank *account*. *Count* is about numbers."
            }
          },
          {
            id: "b1-services-007",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "gap",
            prompt: "The service was great, so we left a big ___ for the waiter.",
            hint: { pt: "Começa por t.", en: "It starts with t." },
            answers: ["tip"],
            explanation: { pt: "O dinheiro extra para quem serve é *a tip*.", en: "Extra money for good service is a *tip*." }
          },
          {
            id: "b1-services-008",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["electrician", "someone who repairs lights and cables"],
              ["dry cleaner's", "a shop where you take a suit to be cleaned"],
              ["available", "free to use or to talk to you"],
              ["charge", "ask for money for a service"]
            ],
            explanation: {
              pt: "*Dry cleaner's* leva *'s* porque se subentende *shop*.",
              en: "*Dry cleaner's* has *'s* because the word *shop* is understood."
            }
          },
          {
            id: "b1-services-009",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "choice",
            prompt: "I'm sorry, the doctor isn't ___ at the moment. Can you wait?",
            options: ["out of order", "delivered", "available", "disposable"],
            answers: ["available"],
            explanation: {
              pt: "Disponível é *available*. *Disposable* é um falso amigo: \"descartável\".",
              en: "Someone who is free to see you is *available*. *Disposable* means you use it once and throw it away."
            }
          },
          {
            id: "b1-services-010",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "translate",
            prompt: "O elevador está avariado.",
            answers: [
              "The lift is out of order.",
              "The lift is broken.",
              "The lift is not working.",
              "The elevator is out of order.",
              "The elevator is broken.",
              "The elevator is not working.",
              "The lift has broken down.",
              "The elevator has broken down.",
              "The lift doesn't work.",
              "The elevator doesn't work.",
              "The lift isn't working.",
              "The elevator isn't working.",
              "The lift does not work.",
              "The elevator does not work."
            ],
            explanation: {
              pt: "Numa máquina pública, \"avariado\" é *out of order*.",
              en: "For a public machine we say *out of order*."
            }
          },
          {
            id: "b1-services-011",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "gap",
            prompt: "There's no light in the kitchen. We need an ___.",
            hint: { pt: "Começa por e.", en: "It starts with e." },
            answers: ["electrician"],
            explanation: { pt: "Quem trata das luzes é o *electrician*.", en: "An *electrician* repairs lights and cables." }
          },
          {
            id: "b1-services-012",
            level: "B1",
            area: "vocabulary",
            topic: "services",
            type: "choice",
            prompt: "Your new sofa will be ___ on Friday between two and four.",
            options: ["delivery", "delivered", "delivering", "deliver"],
            answers: ["delivered"],
            explanation: {
              pt: "É uma passiva: *will be* + particípio *delivered*.",
              en: "It is a passive: *will be* + the participle *delivered*."
            }
          }
        ]
      }
    },
    {
      id: "b1-16",
      headline: undefined,
      title: { pt: "Dar, mostrar e comprar", en: "Giving, showing and buying" },
      grammar: {
        topic: "two-objects",
        title: { pt: "Verbos com dois objetos: give, send, show", en: "Verbs with two objects: give, send, show" },
        lesson: {
          points: [
            {
              pt: "Verbos como *give, send, show, bring, lend* e *tell* podem levar dois complementos: pessoa + coisa, sem *to*: *Give me the book. She sent us a card*.",
              en: "Verbs like *give, send, show, bring, lend* and *tell* can take two objects: person + thing, without *to*: *Give me the book. She sent us a card*."
            },
            {
              pt: "Se a coisa vier primeiro, a pessoa leva *to*: *Give the book to me*. Com *buy, make, cook, find* e *get*, leva *for*: *I bought a present for her*. Com *it*, a coisa vem primeiro: *Give it to me*.",
              en: "If the thing goes first, the person takes *to*: *Give the book to me*. With *buy, make, cook, find* and *get*, use *for*: *I bought a present for her*. With *it*, the thing goes first: *Give it to me*."
            },
            {
              pt: "*Explain, describe* e *say* não funcionam assim: *Explain the problem to me*, e nunca *Explain me the problem*.",
              en: "*Explain, describe* and *say* don't work like this: *Explain the problem to me*, never *Explain me the problem*."
            }
          ],
          examples: [
            {
              en: "He showed me his room.",
              pt: "Ele mostrou-me o quarto dele.",
              note: { pt: "Pessoa + coisa.", en: "Person + thing." }
            },
            {
              en: "He showed his room to everyone.",
              pt: "Ele mostrou o quarto a toda a gente.",
              note: { pt: "Coisa + *to* + pessoa.", en: "Thing + *to* + person." }
            },
            {
              en: "I made you a sandwich.",
              pt: "Fiz-te uma sandes.",
              note: { pt: "Ou *a sandwich for you*.", en: "Or *a sandwich for you*." }
            },
            {
              en: "Can you explain this to me?",
              pt: "Podes explicar-me isto?",
              note: { pt: "*Explain* pede sempre *to*.", en: "*Explain* always needs *to*." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-two-objects-001",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "choice",
            prompt: "Can you give ___?",
            options: ["me the salt", "to me the salt", "the salt me", "the salt at me"],
            answers: ["me the salt"],
            explanation: {
              pt: "Pessoa + coisa, sem *to*: *give me the salt*.",
              en: "Person + thing, without *to*: *give me the salt*."
            }
          },
          {
            id: "b1-two-objects-002",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "gap",
            prompt: "She sent a postcard ___ her grandparents.",
            answers: ["to"],
            explanation: {
              pt: "A coisa vem primeiro, por isso a pessoa leva *to*.",
              en: "The thing goes first, so the person takes *to*."
            }
          },
          {
            id: "b1-two-objects-003",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "choice",
            prompt: "I bought a present ___ my sister.",
            options: ["to", "at", "of", "for"],
            answers: ["for"],
            explanation: { pt: "Com *buy* usa-se *for*: é para a irmã.", en: "With *buy* we use *for*." }
          },
          {
            id: "b1-two-objects-004",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "fix",
            prompt: "He showed to me his new car.",
            answers: ["He showed me his new car.", "He showed his new car to me."],
            explanation: {
              pt: "Quando a pessoa vem logo a seguir ao verbo, não leva *to*.",
              en: "When the person comes directly after the verb, we don't use *to*."
            }
          },
          {
            id: "b1-two-objects-005",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "order",
            tiles: ["my", "aunt", "lent", "me", "some", "money"],
            end: ".",
            answers: ["My aunt lent me some money"],
            explanation: {
              pt: "*Lend* é emprestar a alguém: pessoa + coisa.",
              en: "*Lend* means let someone use something: person + thing."
            }
          },
          {
            id: "b1-two-objects-006",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "gap",
            prompt: "Dad made breakfast ___ everyone.",
            answers: ["for"],
            explanation: { pt: "Com *make* usa-se *for*.", en: "With *make* we use *for*." }
          },
          {
            id: "b1-two-objects-007",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "choice",
            prompt: "I like that pen. Can you lend ___?",
            options: ["to me it", "it for me", "it to me", "it me"],
            answers: ["it to me"],
            explanation: {
              pt: "Com *it*, a coisa vem primeiro e a pessoa leva *to*.",
              en: "With *it*, the thing goes first and the person takes *to*."
            }
          },
          {
            id: "b1-two-objects-008",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "translate",
            prompt: "Dá-me o livro.",
            answers: [
              "Give me the book, please.",
              "Give me the book.",
              "Give the book to me, please.",
              "Give the book to me.",
              "Give me the book please.",
              "Give the book to me please."
            ],
            explanation: {
              pt: "O mais natural é *Give me the book*: pessoa + coisa.",
              en: "The most natural is *Give me the book*: person + thing."
            }
          },
          {
            id: "b1-two-objects-009",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "fix",
            prompt: "I'll send for you an email tomorrow.",
            answers: [
              "I'll send you an email tomorrow.",
              "I'll send an email to you tomorrow.",
              "I will send you an email tomorrow.",
              "I will send an email to you tomorrow."
            ],
            explanation: {
              pt: "Pessoa + coisa sem preposição: *send you an email*.",
              en: "Person + thing without a preposition: *send you an email*."
            }
          },
          {
            id: "b1-two-objects-010",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "gap",
            prompt: "Could you bring ___ (I) a glass of water, please?",
            answers: ["me"],
            explanation: {
              pt: "A pessoa que recebe usa a forma de objeto: *me*.",
              en: "The person who receives takes the object form: *me*."
            }
          },
          {
            id: "b1-two-objects-011",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "order",
            tiles: ["they", "gave", "the", "money", "to", "the", "wrong", "person"],
            end: ".",
            answers: ["They gave the money to the wrong person"],
            explanation: { pt: "Coisa + *to* + pessoa.", en: "Thing + *to* + person." }
          },
          {
            id: "b1-two-objects-012",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "choice",
            prompt: "I don't understand. Can you explain ___?",
            options: ["for me the problem", "the problem to me", "me the problem", "the problem me"],
            answers: ["the problem to me"],
            explanation: {
              pt: "*Explain* não leva a pessoa logo a seguir: *explain the problem to me*.",
              en: "*Explain* doesn't take the person directly: *explain the problem to me*."
            }
          },
          {
            id: "b1-two-objects-013",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "gap",
            prompt: "I cooked dinner ___ my friends last night.",
            hint: { pt: "Escolhe entre to e for.", en: "Choose to or for." },
            answers: ["for"],
            explanation: {
              pt: "Com *cook* usa-se *for*. *With* mudaria o sentido.",
              en: "With *cook* we use *for* to say who it is for."
            }
          },
          {
            id: "b1-two-objects-014",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "fix",
            prompt: "She told to us a funny story.",
            answers: ["She told us a funny story.", "She told a funny story to us."],
            explanation: {
              pt: "*Tell* leva a pessoa logo a seguir, sem *to*.",
              en: "*Tell* takes the person directly, without *to*."
            }
          },
          {
            id: "b1-two-objects-015",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "choice",
            prompt: "The waiter ___ us the menu.",
            options: ["brought", "explained", "said", "described"],
            answers: ["brought"],
            explanation: {
              pt: "Só *bring* aceita pessoa + coisa. Os outros precisam de *to us*.",
              en: "Only *bring* takes person + thing. The others need *to us*."
            }
          },
          {
            id: "b1-two-objects-016",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "order",
            tiles: ["show", "me", "the", "photos", "from", "your", "trip"],
            end: ".",
            answers: ["Show me the photos from your trip", "Show me your photos from the trip"],
            explanation: { pt: "*Show* + pessoa + coisa.", en: "*Show* + person + thing." }
          },
          {
            id: "b1-two-objects-017",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "gap",
            prompt: "He sold his old car ___ a neighbour.",
            answers: ["to"],
            explanation: { pt: "Com *sell* a pessoa que compra leva *to*.", en: "With *sell*, the buyer takes *to*." }
          },
          {
            id: "b1-two-objects-018",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "translate",
            prompt: "Ela comprou-me um casaco.",
            answers: [
              "She bought me a coat.",
              "She bought me a jacket.",
              "She bought a coat for me.",
              "She bought a jacket for me."
            ],
            explanation: {
              pt: "Pode ser *bought me a coat* ou *bought a coat for me*.",
              en: "We can say *bought me a coat* or *bought a coat for me*."
            }
          },
          {
            id: "b1-two-objects-019",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "choice",
            prompt: "Who gave ___?",
            options: ["to you those flowers", "those flowers you", "those flowers for you", "you those flowers"],
            answers: ["you those flowers"],
            explanation: { pt: "Pessoa + coisa: *gave you those flowers*.", en: "Person + thing: *gave you those flowers*." }
          },
          {
            id: "b1-two-objects-020",
            level: "B1",
            area: "grammar",
            topic: "two-objects",
            type: "fix",
            prompt: "Can you find to me a seat?",
            answers: ["Can you find me a seat?", "Can you find a seat for me?"],
            explanation: {
              pt: "*Find me a seat* ou *find a seat for me*, com *for*.",
              en: "We say *find me a seat* or *find a seat for me*, with *for*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "shopping",
        title: { pt: "Compras", en: "Shopping" },
        words: [
          {
            id: "b1-word-bargain",
            en: "bargain",
            pt: "pechincha",
            example: "This table was a bargain.",
            examplePt: "Esta mesa foi uma pechincha."
          },
          {
            id: "b1-word-can-afford",
            en: "can afford",
            pt: "ter dinheiro para",
            example: "Can we afford a holiday this year?",
            examplePt: "Temos dinheiro para férias este ano?"
          },
          {
            id: "b1-word-refund",
            en: "refund",
            pt: "reembolso",
            example: "They gave me a refund.",
            examplePt: "Deram-me um reembolso."
          },
          {
            id: "b1-word-exchange",
            en: "exchange",
            pt: "trocar",
            example: "Can I exchange this shirt?",
            examplePt: "Posso trocar esta camisa?"
          },
          {
            id: "b1-word-brand",
            en: "brand",
            pt: "marca",
            example: "I always buy the same brand.",
            examplePt: "Compro sempre a mesma marca."
          },
          {
            id: "b1-word-checkout",
            en: "checkout",
            pt: "caixa (de supermercado)",
            example: "Meet me near the checkout.",
            examplePt: "Encontra-te comigo perto da caixa."
          },
          {
            id: "b1-word-department-store",
            en: "department store",
            pt: "grandes armazéns",
            example: "This department store has six floors.",
            examplePt: "Estes grandes armazéns têm seis andares."
          },
          {
            id: "b1-word-sold-out",
            en: "sold out",
            pt: "esgotado",
            example: "The concert is sold out.",
            examplePt: "O concerto está esgotado."
          },
          {
            id: "b1-word-label",
            en: "label",
            pt: "etiqueta, rótulo",
            example: "The label says \"wool\".",
            examplePt: "A etiqueta diz \"lã\"."
          },
          {
            id: "b1-word-be-worth",
            en: "be worth",
            pt: "valer",
            example: "The ring is worth a lot.",
            examplePt: "O anel vale muito."
          }
        ],
        exercises: [
          {
            id: "b1-shopping-001",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "match",
            pairsLang: "pt",
            pairs: [["brand", "marca"], ["refund", "reembolso"], ["label", "etiqueta"], ["exchange", "trocar"]],
            explanation: {
              pt: "*Brand* é a marca de um produto. *Mark* é uma nota ou uma mancha.",
              en: "A *brand* is the name of a product's maker. A *mark* is a school result or a spot."
            }
          },
          {
            id: "b1-shopping-002",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "choice",
            prompt: "I'd love that watch, but I can't ___ it.",
            options: ["spend", "cost", "afford", "pay"],
            answers: ["afford"],
            explanation: {
              pt: "Não ter dinheiro para algo é *can't afford it*. *Pay* precisaria de *for*.",
              en: "To have enough money for something is *afford*. *Pay* would need *for*."
            }
          },
          {
            id: "b1-shopping-003",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "gap",
            prompt: "These boots were only £10! What a ___!",
            hint: { pt: "Começa por b.", en: "It starts with b." },
            answers: ["bargain"],
            explanation: {
              pt: "Uma coisa boa e muito barata é *a bargain*.",
              en: "Something good at a very low price is a *bargain*."
            }
          },
          {
            id: "b1-shopping-004",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "choice",
            prompt: "The shirt was too small, so I ___ it for a bigger one.",
            options: ["spent", "exchanged", "refunded", "afforded"],
            answers: ["exchanged"],
            explanation: {
              pt: "Trocar uma coisa por outra é *exchange something for something*.",
              en: "To give something back and get another is *exchange something for something*."
            }
          },
          {
            id: "b1-shopping-005",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "order",
            tiles: ["there", "was", "a", "long", "queue", "at", "the", "checkout"],
            end: ".",
            answers: ["There was a long queue at the checkout", "At the checkout there was a long queue"],
            explanation: { pt: "Em *the checkout* paga-se no supermercado.", en: "You pay at *the checkout* in a supermarket." }
          },
          {
            id: "b1-shopping-006",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "fix",
            prompt: "The tickets are sell out.",
            answers: ["The tickets are sold out.", "The tickets have sold out."],
            explanation: {
              pt: "Esgotado é *sold out*, com o particípio de *sell*.",
              en: "When there are none left, we say *sold out*, with the participle of *sell*."
            }
          },
          {
            id: "b1-shopping-007",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "gap",
            prompt: "Read the ___ to see if you can wash this jumper in hot water.",
            hint: { pt: "Começa por l.", en: "It starts with l." },
            answers: ["label"],
            explanation: {
              pt: "A etiqueta com informações é *label*.",
              en: "The small piece of cloth with information is the *label*."
            }
          },
          {
            id: "b1-shopping-008",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["department store", "a big shop that sells many kinds of things"],
              ["bargain", "something good at a low price"],
              ["checkout", "where you pay in a supermarket"],
              ["sold out", "with none left to buy"]
            ],
            explanation: {
              pt: "*Store* é sobretudo americano, mas *department store* usa-se em todo o lado.",
              en: "*Store* is mainly American, but *department store* is used everywhere."
            }
          },
          {
            id: "b1-shopping-009",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "choice",
            prompt: "The lamp didn't work, so I took it back and got a ___.",
            options: ["refund", "label", "brand", "checkout"],
            answers: ["refund"],
            explanation: {
              pt: "Receber o dinheiro de volta é *get a refund*.",
              en: "When you get your money back, it is a *refund*."
            }
          },
          {
            id: "b1-shopping-010",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "translate",
            prompt: "Não tenho dinheiro para um carro novo.",
            answers: [
              "I can't afford a new car.",
              "I don't have enough money for a new car.",
              "I don't have enough money to buy a new car.",
              "I don't have the money for a new car.",
              "I don't have the money to buy a new car.",
              "I cannot afford a new car.",
              "I do not have enough money for a new car.",
              "I do not have enough money to buy a new car.",
              "I do not have the money for a new car.",
              "I do not have the money to buy a new car."
            ],
            explanation: { pt: "\"Não ter dinheiro para\" diz-se *can't afford*.", en: "The natural phrase is *can't afford*." }
          },
          {
            id: "b1-shopping-011",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "gap",
            prompt: "This ___ of coffee is more expensive, but it tastes better.",
            hint: { pt: "Começa por br.", en: "It starts with br." },
            answers: ["brand"],
            explanation: {
              pt: "A marca de um produto é *brand*.",
              en: "The name of the company that makes a product is its *brand*."
            }
          },
          {
            id: "b1-shopping-012",
            level: "B1",
            area: "vocabulary",
            topic: "shopping",
            type: "choice",
            prompt: "The old painting is ___ a lot of money.",
            options: ["cost", "value", "price", "worth"],
            answers: ["worth"],
            explanation: {
              pt: "\"Valer\" é *be worth*. *Value* e *price* são nomes.",
              en: "We say *be worth* an amount. *Value* and *price* are nouns here."
            }
          }
        ]
      }
    },
    {
      id: "b1-17",
      headline: undefined,
      title: { pt: "Eu também, eu também não", en: "Me too, me neither" },
      grammar: {
        topic: "so-nor",
        title: { pt: "so do I, nor do I", en: "so do I, nor do I" },
        lesson: {
          points: [
            {
              pt: "Para dizer \"eu também\" depois de uma frase afirmativa, usa *So* + auxiliar + pessoa: *\"I'm tired.\" \"So am I.\"* Depois de uma negativa, usa *Nor* ou *Neither*: *\"I can't swim.\" \"Nor can I.\"*",
              en: "To agree with a positive sentence, use *So* + auxiliary + person: *\"I'm tired.\" \"So am I.\"* After a negative one, use *Nor* or *Neither*: *\"I can't swim.\" \"Nor can I.\"*"
            },
            {
              pt: "O auxiliar repete o da frase: *am, can, have, will, would*. Se não houver, usa *do, does* ou *did*: *\"I love pizza.\" \"So do I.\" \"He left.\" \"So did we.\"*",
              en: "The auxiliary repeats the one in the sentence: *am, can, have, will, would*. If there isn't one, use *do, does* or *did*: *\"I love pizza.\" \"So do I.\" \"He left.\" \"So did we.\"*"
            },
            {
              pt: "A ordem é como a de uma pergunta: *So do I*, e não *So I do*. Para discordar, usa pessoa + auxiliar: *\"I like it.\" \"I don't.\"*",
              en: "The word order is like a question: *So do I*, not *So I do*. To disagree, use person + auxiliary: *\"I like it.\" \"I don't.\"*"
            }
          ],
          examples: [
            {
              en: "\"I live here.\" \"So do I.\"",
              pt: "\"Eu vivo aqui.\" \"Eu também.\"",
              note: { pt: "Sem auxiliar na frase: *do*.", en: "No auxiliary in the sentence: *do*." }
            },
            {
              en: "\"I haven't eaten.\" \"Neither have we.\"",
              pt: "\"Ainda não comi.\" \"Nós também não.\"",
              note: { pt: "Negativa: *neither*.", en: "Negative: *neither*." }
            },
            {
              en: "My mum is a nurse and so is my aunt.",
              pt: "A minha mãe é enfermeira e a minha tia também.",
              note: { pt: "Também serve para ligar frases.", en: "It also joins sentences." }
            },
            {
              en: "\"I don't like tea.\" \"I do!\"",
              pt: "\"Não gosto de chá.\" \"Eu gosto!\"",
              note: { pt: "Discordar.", en: "Disagreeing." }
            }
          ]
        },
        exercises: [
          {
            id: "b1-so-nor-001",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "choice",
            prompt: "\"I love chocolate.\" \"___.\"",
            options: ["So am I", "Nor do I", "So do I", "So I do"],
            answers: ["So do I"],
            explanation: {
              pt: "*Love* é um verbo normal, por isso usa-se *do*, com a ordem de pergunta.",
              en: "*Love* is a normal verb, so we use *do*, with question order."
            }
          },
          {
            id: "b1-so-nor-002",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "choice",
            prompt: "\"I'm not hungry.\" \"___.\"",
            options: ["Nor I am", "Nor am I", "So am I", "Nor do I"],
            answers: ["Nor am I"],
            explanation: {
              pt: "A frase é negativa e usa *am*: *Nor am I*.",
              en: "The sentence is negative and uses *am*: *Nor am I*."
            }
          },
          {
            id: "b1-so-nor-003",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "gap",
            prompt: "\"I can swim.\" \"So ___ I.\"",
            answers: ["can"],
            explanation: { pt: "Repete-se o auxiliar da frase: *can*.", en: "We repeat the auxiliary in the sentence: *can*." }
          },
          {
            id: "b1-so-nor-004",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "order",
            tiles: ["my", "brother", "likes", "fish", "and", "so", "do", "I"],
            end: ".",
            answers: ["My brother likes fish and so do I"],
            explanation: {
              pt: "Com *I* usa-se *do*, mesmo que a primeira parte tenha *likes*.",
              en: "With *I* we use *do*, even if the first part has *likes*."
            }
          },
          {
            id: "b1-so-nor-005",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "fix",
            prompt: "Ana is Portuguese and so I am.",
            answers: ["Ana is Portuguese and so am I."],
            explanation: {
              pt: "Depois de *so*, o verbo vem antes da pessoa: *so am I*.",
              en: "After *so*, the verb goes before the person: *so am I*."
            }
          },
          {
            id: "b1-so-nor-006",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "gap",
            prompt: "\"I don't like onions.\" \"Nor ___ I.\"",
            answers: ["do"],
            explanation: {
              pt: "Repete-se o auxiliar, mas sem negativa, porque *nor* já é negativo.",
              en: "We repeat the auxiliary without *not*, because *nor* is already negative."
            }
          },
          {
            id: "b1-so-nor-007",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "choice",
            prompt: "\"We went to Rome last year.\" \"So ___ we!\"",
            options: ["did", "were", "went", "do"],
            answers: ["did"],
            explanation: {
              pt: "*Went* é past simple, por isso o auxiliar é *did*.",
              en: "*Went* is past simple, so the auxiliary is *did*."
            }
          },
          {
            id: "b1-so-nor-008",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "translate",
            prompt: "Ela é vegetariana e eu também.",
            answers: [
              "She is a vegetarian, and so am I.",
              "She is a vegetarian and so am I.",
              "She is vegetarian, and so am I.",
              "She is vegetarian and so am I.",
              "She is a vegetarian, and I am too.",
              "She is a vegetarian and I am too.",
              "She is vegetarian, and I am too.",
              "She is vegetarian and I am too.",
              "She's a vegetarian, and so am I.",
              "She's a vegetarian and so am I.",
              "She's vegetarian, and so am I.",
              "She's vegetarian and so am I.",
              "She is a vegetarian, and I'm too.",
              "She's a vegetarian, and I am too.",
              "She is a vegetarian and I'm too.",
              "She's a vegetarian and I am too.",
              "She is vegetarian, and I'm too.",
              "She's vegetarian, and I am too.",
              "She is vegetarian and I'm too.",
              "She's vegetarian and I am too.",
              "She's a vegetarian, and I'm too.",
              "She's a vegetarian and I'm too.",
              "She's vegetarian, and I'm too.",
              "She's vegetarian and I'm too."
            ],
            explanation: {
              pt: "\"E eu também\" é *and so am I*, com o mesmo verbo *be*.",
              en: "We say *and so am I*, with the same verb *be*."
            }
          },
          {
            id: "b1-so-nor-009",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "fix",
            prompt: "He doesn't eat meat and nor I do.",
            answers: [
              "He doesn't eat meat and nor do I.",
              "He doesn't eat meat and neither do I.",
              "He doesn't eat meat and I don't either.",
              "He does not eat meat and nor do I.",
              "He does not eat meat and neither do I.",
              "He doesn't eat meat and I do not either.",
              "He does not eat meat and I don't either.",
              "He does not eat meat and I do not either."
            ],
            explanation: {
              pt: "Depois de *nor*, o auxiliar vem antes da pessoa: *nor do I*.",
              en: "After *nor*, the auxiliary goes before the person: *nor do I*."
            }
          },
          {
            id: "b1-so-nor-010",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "gap",
            prompt: "\"I've finished.\" \"So ___ I.\"",
            answers: ["have"],
            explanation: {
              pt: "*I've* é *I have*, por isso o auxiliar é *have*.",
              en: "*I've* is *I have*, so the auxiliary is *have*."
            }
          },
          {
            id: "b1-so-nor-011",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "choice",
            prompt: "\"I haven't tried sushi.\" \"___ have I.\"",
            options: ["So", "Either", "Not", "Neither"],
            answers: ["Neither"],
            explanation: { pt: "A frase é negativa: *Neither* ou *Nor*.", en: "The sentence is negative: *Neither* or *Nor*." }
          },
          {
            id: "b1-so-nor-012",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "order",
            tiles: ["she", "can't", "cook", "and", "neither", "can", "her", "husband"],
            end: ".",
            answers: ["She can't cook and neither can her husband", "Her husband can't cook and neither can she"],
            explanation: { pt: "*Neither* + auxiliar + pessoa.", en: "*Neither* + auxiliary + person." }
          },
          {
            id: "b1-so-nor-013",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "gap",
            prompt: "\"I was late.\" \"So ___ we.\"",
            answers: ["were"],
            explanation: {
              pt: "O auxiliar é *be* no passado, mas com *we* passa a *were*.",
              en: "The verb is *be* in the past, but with *we* it becomes *were*."
            }
          },
          {
            id: "b1-so-nor-014",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "choice",
            prompt: "\"I don't eat eggs.\" \"Really? I ___. I have one every morning.\"",
            options: ["so do", "am", "do", "don't"],
            answers: ["do"],
            explanation: {
              pt: "A pessoa discorda: come ovos. *I do* responde a *I don't*.",
              en: "The person disagrees: they eat eggs. *I do* answers *I don't*."
            }
          },
          {
            id: "b1-so-nor-015",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "fix",
            prompt: "I like tea and so does my parents.",
            answers: ["I like tea and so do my parents."],
            explanation: { pt: "*My parents* é plural: *so do*.", en: "*My parents* is plural: *so do*." }
          },
          {
            id: "b1-so-nor-016",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "gap",
            prompt: "\"I'd like some soup.\" \"So ___ I.\"",
            answers: ["would"],
            explanation: {
              pt: "*I'd like* é *I would like*, por isso o auxiliar é *would*.",
              en: "*I'd like* is *I would like*, so the auxiliary is *would*."
            }
          },
          {
            id: "b1-so-nor-017",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "choice",
            prompt: "\"Tom will be there.\" \"___ Lucy.\"",
            options: ["So does", "So will", "So is", "Nor will"],
            answers: ["So will"],
            explanation: {
              pt: "A frase é afirmativa e usa *will*: *So will Lucy*.",
              en: "The sentence is positive and uses *will*: *So will Lucy*."
            }
          },
          {
            id: "b1-so-nor-018",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "order",
            tiles: ["I", "didn't", "sleep", "well", "and", "nor", "did", "my", "sister"],
            end: ".",
            answers: ["I didn't sleep well and nor did my sister", "My sister didn't sleep well and nor did I"],
            explanation: { pt: "*Nor* + *did* + pessoa.", en: "*Nor* + *did* + person." }
          },
          {
            id: "b1-so-nor-019",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "translate",
            prompt: "Ele não fuma e eu também não.",
            answers: [
              "He doesn't smoke, and neither do I.",
              "He doesn't smoke and neither do I.",
              "He doesn't smoke, and nor do I.",
              "He doesn't smoke and nor do I.",
              "He doesn't smoke, and I don't either.",
              "He doesn't smoke and I don't either.",
              "He doesn't smoke, neither do I.",
              "He doesn't smoke neither do I.",
              "He doesn't smoke, nor do I.",
              "He doesn't smoke nor do I.",
              "He does not smoke, and neither do I.",
              "He does not smoke and neither do I.",
              "He does not smoke, and nor do I.",
              "He does not smoke and nor do I.",
              "He doesn't smoke, and I do not either.",
              "He does not smoke, and I don't either.",
              "He doesn't smoke and I do not either.",
              "He does not smoke and I don't either.",
              "He does not smoke, neither do I.",
              "He does not smoke neither do I.",
              "He does not smoke, nor do I.",
              "He does not smoke nor do I.",
              "He does not smoke, and I do not either.",
              "He does not smoke and I do not either."
            ],
            explanation: {
              pt: "\"E eu também não\" é *and neither do I* ou *and nor do I*.",
              en: "We say *and neither do I* or *and nor do I*."
            }
          },
          {
            id: "b1-so-nor-020",
            level: "B1",
            area: "grammar",
            topic: "so-nor",
            type: "fix",
            prompt: "We are ready and so is they.",
            answers: ["We are ready and so are they.", "We're ready and so are they."],
            explanation: { pt: "Com *they* usa-se *are*.", en: "With *they* we use *are*." }
          }
        ]
      },
      vocabulary: {
        topic: "food-drink",
        title: { pt: "Comida e bebida", en: "Food and drink" },
        words: [
          {
            id: "b1-word-raw",
            en: "raw",
            pt: "cru",
            example: "I don't eat raw meat.",
            examplePt: "Não como carne crua."
          },
          {
            id: "b1-word-boil",
            en: "boil",
            pt: "cozer, ferver",
            example: "Boil the eggs for eight minutes.",
            examplePt: "Coze os ovos durante oito minutos."
          },
          {
            id: "b1-word-fry",
            en: "fry",
            pt: "fritar",
            example: "Fry the onion slowly.",
            examplePt: "Frita a cebola devagar."
          },
          {
            id: "b1-word-bake",
            en: "bake",
            pt: "cozer no forno",
            example: "We bake our own bread.",
            examplePt: "Fazemos o nosso próprio pão."
          },
          {
            id: "b1-word-frozen",
            en: "frozen",
            pt: "congelado",
            example: "Frozen vegetables are cheaper.",
            examplePt: "Os legumes congelados são mais baratos."
          },
          {
            id: "b1-word-sour",
            en: "sour",
            pt: "azedo, ácido",
            example: "This milk smells sour.",
            examplePt: "Este leite cheira a azedo."
          },
          {
            id: "b1-word-bitter",
            en: "bitter",
            pt: "amargo",
            example: "Dark chocolate can be bitter.",
            examplePt: "O chocolate preto pode ser amargo."
          },
          {
            id: "b1-word-slice",
            en: "slice",
            pt: "fatia",
            example: "Two slices of bread, please.",
            examplePt: "Duas fatias de pão, por favor."
          },
          {
            id: "b1-word-taste",
            en: "taste",
            pt: "saber (a), ter sabor",
            example: "This tastes like mint.",
            examplePt: "Isto sabe a hortelã."
          },
          {
            id: "b1-word-leftovers",
            en: "leftovers",
            pt: "sobras, restos de comida",
            example: "The leftovers are in the fridge.",
            examplePt: "As sobras estão no frigorífico."
          }
        ],
        exercises: [
          {
            id: "b1-food-drink-001",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "match",
            pairsLang: "pt",
            pairs: [["raw", "cru"], ["frozen", "congelado"], ["bitter", "amargo"], ["slice", "fatia"]],
            explanation: {
              pt: "*Bitter* é amargo, como o café sem açúcar. *Sour* é ácido, como o limão.",
              en: "Coffee without sugar is *bitter*. A lemon is *sour*."
            }
          },
          {
            id: "b1-food-drink-002",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "choice",
            prompt: "___ the pasta in water for ten minutes.",
            options: ["Boil", "Fry", "Bake", "Slice"],
            answers: ["Boil"],
            explanation: { pt: "Cozer em água é *boil*.", en: "To cook in very hot water is *boil*." }
          },
          {
            id: "b1-food-drink-003",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "gap",
            prompt: "Would you like another ___ of cake?",
            hint: { pt: "Começa por sl.", en: "It starts with sl." },
            answers: ["slice"],
            explanation: { pt: "Uma fatia é *a slice*.", en: "A thin piece of cake or bread is a *slice*." }
          },
          {
            id: "b1-food-drink-004",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "choice",
            prompt: "These lemons aren't sweet at all. They're very ___.",
            options: ["raw", "spicy", "fried", "sour"],
            answers: ["sour"],
            explanation: { pt: "O sabor do limão é *sour*.", en: "The taste of lemons is *sour*." }
          },
          {
            id: "b1-food-drink-005",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "order",
            tiles: ["the", "soup", "tastes", "better", "with", "a", "little", "salt"],
            end: ".",
            answers: ["The soup tastes better with a little salt", "With a little salt the soup tastes better"],
            explanation: { pt: "*Taste* + adjetivo: \"saber melhor\" é *taste better*.", en: "*Taste* + adjective: *taste better*." }
          },
          {
            id: "b1-food-drink-006",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "fix",
            prompt: "This fish tastes badly.",
            answers: ["This fish tastes bad."],
            explanation: {
              pt: "Depois de *taste* usa-se um adjetivo, e não um advérbio: *tastes bad*.",
              en: "After *taste* we use an adjective, not an adverb: *tastes bad*."
            }
          },
          {
            id: "b1-food-drink-007",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "gap",
            prompt: "Sushi is often made with ___ fish.",
            hint: { pt: "Começa por r.", en: "It starts with r." },
            answers: ["raw"],
            explanation: { pt: "Peixe cru é *raw fish*.", en: "Food that isn't cooked is *raw*." }
          },
          {
            id: "b1-food-drink-008",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["bake", "cook in an oven"],
              ["fry", "cook in hot oil"],
              ["leftovers", "food that you didn't finish"],
              ["frozen", "kept at a temperature below zero"]
            ],
            explanation: {
              pt: "*Leftovers* vem de *left over*, o que sobrou, e é plural.",
              en: "*Leftovers* comes from *left over*, and it is plural."
            }
          },
          {
            id: "b1-food-drink-009",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "choice",
            prompt: "Heat some oil and ___ the eggs for two minutes.",
            options: ["bake", "freeze", "fry", "boil"],
            answers: ["fry"],
            explanation: { pt: "Em óleo ou azeite quente, fritam-se: *fry*.", en: "To cook in hot oil is *fry*." }
          },
          {
            id: "b1-food-drink-010",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "translate",
            prompt: "Este café é amargo.",
            answers: ["This coffee is bitter.", "This coffee tastes bitter."],
            explanation: { pt: "\"Amargo\" é *bitter*.", en: "The taste of strong coffee is *bitter*." }
          },
          {
            id: "b1-food-drink-011",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "gap",
            prompt: "We had ___ for lunch: the rice and chicken from last night.",
            hint: { pt: "Começa por left.", en: "It starts with left." },
            answers: ["leftovers"],
            explanation: { pt: "A comida que sobrou é *leftovers*.", en: "Food from an earlier meal is *leftovers*." }
          },
          {
            id: "b1-food-drink-012",
            level: "B1",
            area: "vocabulary",
            topic: "food-drink",
            type: "choice",
            prompt: "I ___ a cake in the oven for Hugo's birthday.",
            options: ["sliced", "baked", "boiled", "fried"],
            answers: ["baked"],
            explanation: { pt: "No forno usa-se *bake*.", en: "We *bake* cakes and bread in an oven." }
          }
        ]
      }
    },
    {
      id: "b1-18",
      headline: undefined,
      title: { pt: "Fazer sozinho", en: "Doing it yourself" },
      grammar: {
        topic: "reflexive-pronouns",
        title: { pt: "Pronomes reflexos", en: "Reflexive pronouns" },
        lesson: {
          points: [
            {
              pt: "Usa *myself, yourself, himself, herself, itself, ourselves, yourselves, themselves* quando quem faz e quem recebe a ação é a mesma pessoa: *I cut myself*.",
              en: "Use *myself, yourself, himself, herself, itself, ourselves, yourselves, themselves* when the same person does and receives the action: *I cut myself*."
            },
            {
              pt: "Também servem para dizer \"eu próprio, sem ajuda\": *I made it myself*. *By myself* é \"sozinho\": *I live by myself*.",
              en: "They also mean without help: *I made it myself*. *By myself* means alone: *I live by myself*."
            },
            {
              pt: "Muitos verbos com \"se\" em português não levam reflexo em inglês: *get up, feel, relax, remember, meet, get married*. E \"um ao outro\" é *each other*: *They love each other*.",
              en: "Many verbs don't take a reflexive in English: *get up, feel, relax, remember, meet, get married*. When two people do something to one another, use *each other*: *They love each other*."
            }
          ],
          examples: [
            {
              en: "He looked at himself in the mirror.",
              pt: "Ele olhou-se ao espelho.",
              note: { pt: "A mesma pessoa.", en: "The same person." }
            },
            {
              en: "We enjoyed ourselves.",
              pt: "Divertimo-nos.",
              note: { pt: "*Enjoy yourself* é divertir-se.", en: "*Enjoy yourself* means have a good time." }
            },
            {
              en: "She fixed the lamp herself.",
              pt: "Ela própria arranjou o candeeiro.",
              note: { pt: "Sem ajuda.", en: "Without help." }
            },
            { en: "I feel tired.", pt: "Sinto-me cansado.", note: { pt: "Sem *myself*.", en: "Without *myself*." } }
          ]
        },
        exercises: [
          {
            id: "b1-reflexive-pronouns-001",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "choice",
            prompt: "I cut ___ with a knife.",
            options: ["myself", "me", "my", "mine"],
            answers: ["myself"],
            explanation: {
              pt: "Quem corta e quem é cortado é a mesma pessoa: *myself*.",
              en: "The same person does and receives the action: *myself*."
            }
          },
          {
            id: "b1-reflexive-pronouns-002",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "gap",
            prompt: "She taught ___ to play the guitar. She never had a teacher.",
            answers: ["herself"],
            explanation: { pt: "Aprendeu sozinha: *taught herself*.", en: "She learnt without a teacher: *taught herself*." }
          },
          {
            id: "b1-reflexive-pronouns-003",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "choice",
            prompt: "Did you enjoy ___ at the party, Marco?",
            options: ["yourselves", "you", "your", "yourself"],
            answers: ["yourself"],
            explanation: {
              pt: "Fala-se com uma só pessoa: *yourself*. *Yourselves* é para várias.",
              en: "We are speaking to one person: *yourself*. *Yourselves* is for more than one."
            }
          },
          {
            id: "b1-reflexive-pronouns-004",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "fix",
            prompt: "He hurt hisself playing football.",
            answers: ["He hurt himself playing football."],
            explanation: { pt: "Com *he*, a forma é *himself*.", en: "With *he*, the form is *himself*." }
          },
          {
            id: "b1-reflexive-pronouns-005",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "order",
            tiles: ["be", "careful", "or", "you", "will", "burn", "yourself"],
            end: ".",
            answers: ["Be careful or you will burn yourself"],
            explanation: { pt: "*Burn yourself* é queimar-se.", en: "*Burn yourself* means hurt yourself with something hot." }
          },
          {
            id: "b1-reflexive-pronouns-006",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "gap",
            prompt: "We painted the house ___. Nobody helped us.",
            answers: ["ourselves"],
            explanation: { pt: "Sem ajuda de ninguém: *ourselves*.", en: "Without anyone's help: *ourselves*." }
          },
          {
            id: "b1-reflexive-pronouns-007",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "choice",
            prompt: "I usually ___ at seven.",
            options: ["get me up", "get up myself", "get up", "get myself up"],
            answers: ["get up"],
            explanation: { pt: "\"Levantar-se\" é *get up*, sem reflexo.", en: "We say *get up*, without a reflexive." }
          },
          {
            id: "b1-reflexive-pronouns-008",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "translate",
            prompt: "Ela vive sozinha.",
            answers: ["She lives by herself.", "She lives alone.", "She lives on her own."],
            explanation: {
              pt: "\"Sozinha\" é *by herself*, *alone* ou *on her own*.",
              en: "We can say *by herself*, *alone* or *on her own*."
            }
          },
          {
            id: "b1-reflexive-pronouns-009",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "fix",
            prompt: "I feel myself tired today.",
            answers: ["I feel tired today.", "I'm feeling tired today.", "I am feeling tired today."],
            explanation: { pt: "\"Sentir-se\" é só *feel*, sem *myself*.", en: "We just say *feel*, without *myself*." }
          },
          {
            id: "b1-reflexive-pronouns-010",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "gap",
            prompt: "The children made lunch by ___, without any help.",
            answers: ["themselves"],
            explanation: { pt: "\"Sozinhos\" é *by themselves*.", en: "Without help from others is *by themselves*." }
          },
          {
            id: "b1-reflexive-pronouns-011",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "choice",
            prompt: "Ana and Rui love ___. They're getting married.",
            options: ["yourselves", "each other", "themselves", "theirselves"],
            answers: ["each other"],
            explanation: {
              pt: "A Ana ama o Rui e o Rui ama a Ana: *each other*. *Themselves* seria cada um a si próprio.",
              en: "Ana loves Rui, and Rui loves Ana: *each other*."
            }
          },
          {
            id: "b1-reflexive-pronouns-012",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "order",
            tiles: ["the", "computer", "turns", "itself", "off", "after", "an", "hour"],
            end: ".",
            answers: ["The computer turns itself off after an hour", "After an hour the computer turns itself off"],
            explanation: { pt: "O computador desliga-se sozinho: *itself*.", en: "The computer does it without help: *itself*." }
          },
          {
            id: "b1-reflexive-pronouns-013",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "gap",
            prompt: "Help ___ to some cake, everyone!",
            answers: ["yourselves"],
            explanation: {
              pt: "\"Sirvam-se\", para várias pessoas, é *Help yourselves*.",
              en: "To invite several people to take food, we say *Help yourselves*."
            }
          },
          {
            id: "b1-reflexive-pronouns-014",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "fix",
            prompt: "Do you remember yourself of me?",
            answers: ["Do you remember me?"],
            explanation: {
              pt: "\"Lembrar-se de\" é só *remember*, sem reflexo nem *of*.",
              en: "We just say *remember*, without a reflexive or *of*."
            }
          },
          {
            id: "b1-reflexive-pronouns-015",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "choice",
            prompt: "The cat is washing ___.",
            options: ["itself", "itsself", "its", "it's"],
            answers: ["itself"],
            explanation: { pt: "O gato lava-se a si próprio: *itself*.", en: "The cat does it to its own body: *itself*." }
          },
          {
            id: "b1-reflexive-pronouns-016",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "gap",
            prompt: "I made this dress ___. Do you like it?",
            answers: ["myself"],
            explanation: { pt: "Fui eu própria que o fiz: *myself*.", en: "I did it without help: *myself*." }
          },
          {
            id: "b1-reflexive-pronouns-017",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "translate",
            prompt: "Diverti-me muito.",
            answers: [
              "I enjoyed myself.",
              "I enjoyed myself very much.",
              "I enjoyed myself a lot.",
              "I really enjoyed myself.",
              "I really enjoyed myself very much.",
              "I really enjoyed myself a lot.",
              "I had a great time.",
              "I had a very good time.",
              "I had a really good time.",
              "I had a good time.",
              "I had fun.",
              "I had so much fun.",
              "I had a lot of fun.",
              "I had great fun."
            ],
            explanation: {
              pt: "\"Divertir-se\" é *enjoy yourself* ou *have a great time*.",
              en: "We say *enjoy yourself* or *have a great time*."
            }
          },
          {
            id: "b1-reflexive-pronouns-018",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "choice",
            prompt: "My parents ___ in 1990.",
            options: ["met themselves", "knew themselves", "met itself", "met"],
            answers: ["met"],
            explanation: {
              pt: "\"Conheceram-se\" é só *met*, sem reflexo.",
              en: "When two people see each other for the first time, we just say *met*."
            }
          },
          {
            id: "b1-reflexive-pronouns-019",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "fix",
            prompt: "We relaxed ourselves on the beach.",
            answers: ["We relaxed on the beach."],
            explanation: { pt: "\"Relaxar\" ou \"descontrair-se\" é só *relax*.", en: "We just say *relax*, without a reflexive." }
          },
          {
            id: "b1-reflexive-pronouns-020",
            level: "B1",
            area: "grammar",
            topic: "reflexive-pronouns",
            type: "order",
            tiles: ["did", "you", "do", "all", "this", "by", "yourself"],
            end: "?",
            answers: ["Did you do all this by yourself", "Did you do this all by yourself"],
            explanation: { pt: "*By yourself* é sozinho, sem ajuda.", en: "*By yourself* means alone or without help." }
          }
        ]
      },
      vocabulary: {
        topic: "house-home",
        title: { pt: "Casa", en: "House and home" },
        words: [
          {
            id: "b1-word-ceiling",
            en: "ceiling",
            pt: "teto",
            example: "There's a spider on the ceiling.",
            examplePt: "Há uma aranha no teto."
          },
          {
            id: "b1-word-tap",
            en: "tap",
            pt: "torneira",
            example: "The kitchen tap doesn't work.",
            examplePt: "A torneira da cozinha não funciona."
          },
          {
            id: "b1-word-heating",
            en: "heating",
            pt: "aquecimento",
            example: "We don't use the heating in May.",
            examplePt: "Não usamos o aquecimento em maio."
          },
          {
            id: "b1-word-cupboard",
            en: "cupboard",
            pt: "armário",
            example: "The glasses are in that cupboard.",
            examplePt: "Os copos estão naquele armário."
          },
          {
            id: "b1-word-blanket",
            en: "blanket",
            pt: "cobertor, manta",
            example: "This blanket is so soft.",
            examplePt: "Esta manta é tão macia."
          },
          {
            id: "b1-word-balcony",
            en: "balcony",
            pt: "varanda",
            example: "We have breakfast on the balcony.",
            examplePt: "Tomamos o pequeno-almoço na varanda."
          },
          {
            id: "b1-word-iron",
            en: "iron",
            pt: "passar a ferro",
            example: "I never iron my T-shirts.",
            examplePt: "Nunca passo as t-shirts a ferro."
          },
          {
            id: "b1-word-move-house",
            en: "move house",
            pt: "mudar de casa",
            example: "They move house every two years.",
            examplePt: "Eles mudam de casa de dois em dois anos."
          },
          {
            id: "b1-word-landlord",
            en: "landlord",
            pt: "senhorio",
            example: "Our landlord lives upstairs.",
            examplePt: "O nosso senhorio vive no andar de cima."
          },
          {
            id: "b1-word-washing-machine",
            en: "washing machine",
            pt: "máquina de lavar roupa",
            example: "The washing machine is very noisy.",
            examplePt: "A máquina de lavar roupa faz muito barulho."
          }
        ],
        exercises: [
          {
            id: "b1-house-home-001",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "match",
            pairsLang: "pt",
            pairs: [["tap", "torneira"], ["blanket", "cobertor"], ["landlord", "senhorio"], ["ceiling", "teto"]],
            explanation: {
              pt: "*Ceiling* é o teto visto de dentro. O telhado, por fora, é *roof*.",
              en: "The *ceiling* is inside a room. The *roof* is on top of the house."
            }
          },
          {
            id: "b1-house-home-002",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "choice",
            prompt: "It's freezing in here! Can you turn on the ___?",
            options: ["tap", "ceiling", "heating", "blanket"],
            answers: ["heating"],
            explanation: { pt: "O que se liga para aquecer é *the heating*.", en: "You turn on *the heating* to make a room warm." }
          },
          {
            id: "b1-house-home-003",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "gap",
            prompt: "The plates are in the ___ above the sink.",
            hint: { pt: "Começa por c.", en: "It starts with c." },
            answers: ["cupboard"],
            explanation: {
              pt: "O armário da cozinha é *cupboard*. O p não se pronuncia.",
              en: "You keep plates in a *cupboard*. We don't pronounce the p."
            }
          },
          {
            id: "b1-house-home-004",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "choice",
            prompt: "We're ___ house next week, so there are boxes everywhere.",
            options: ["going", "moving", "changing", "removing"],
            answers: ["moving"],
            explanation: {
              pt: "Mudar de casa é *move house*, e não *change house*.",
              en: "To go and live in another home is *move house*."
            }
          },
          {
            id: "b1-house-home-005",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "order",
            tiles: ["I", "need", "to", "iron", "a", "shirt", "for", "tomorrow"],
            end: ".",
            answers: ["I need to iron a shirt for tomorrow", "For tomorrow I need to iron a shirt"],
            explanation: {
              pt: "*Iron* é o verbo passar a ferro. O r não se ouve no inglês britânico.",
              en: "To *iron* clothes is to make them flat. In British English, we don't hear the r."
            }
          },
          {
            id: "b1-house-home-006",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "fix",
            prompt: "My clothes are in the wash machine.",
            answers: ["My clothes are in the washing machine.", "My clothes are in the wash."],
            explanation: {
              pt: "A máquina de lavar é *washing machine*, com -ing.",
              en: "The machine is a *washing machine*, with -ing."
            }
          },
          {
            id: "b1-house-home-007",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "gap",
            prompt: "From our ___ on the fifth floor, we can see the sea.",
            hint: { pt: "Começa por b.", en: "It starts with b." },
            answers: ["balcony"],
            explanation: {
              pt: "Varanda é *balcony*, com um só l.",
              en: "The small outside area of a flat is a *balcony*, with one l."
            }
          },
          {
            id: "b1-house-home-008",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["landlord", "a person who rents a house to you"],
              ["ceiling", "the top part of a room, above your head"],
              ["iron", "make clothes flat with something hot"],
              ["heating", "it keeps your home warm"]
            ],
            explanation: { pt: "Se for uma mulher, diz-se *landlady*.", en: "A woman who rents a house to you is a *landlady*." }
          },
          {
            id: "b1-house-home-009",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "choice",
            prompt: "Don't forget to turn off the ___. We mustn't waste water.",
            options: ["tap", "heating", "ceiling", "iron"],
            answers: ["tap"],
            explanation: { pt: "A água sai da torneira: *tap*.", en: "Water comes out of a *tap*." }
          },
          {
            id: "b1-house-home-010",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "translate",
            prompt: "Eles mudaram de casa no ano passado.",
            answers: [
              "They moved last year.",
              "They moved house last year.",
              "They moved home last year.",
              "They moved houses last year.",
              "Last year, they moved.",
              "Last year, they moved house.",
              "Last year, they moved home.",
              "Last year, they moved houses.",
              "Last year they moved.",
              "Last year they moved house.",
              "Last year they moved home.",
              "Last year they moved houses."
            ],
            explanation: { pt: "\"Mudar de casa\" é *move house*, ou só *move*.", en: "We say *move house*, or just *move*." }
          },
          {
            id: "b1-house-home-011",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "gap",
            prompt: "I was cold in bed, so I got another ___.",
            hint: { pt: "Começa por bl.", en: "It starts with bl." },
            answers: ["blanket"],
            explanation: {
              pt: "Cobertor é *blanket*. Em português, \"em branco\" é que é *blank*.",
              en: "A warm cover for a bed is a *blanket*."
            }
          },
          {
            id: "b1-house-home-012",
            level: "B1",
            area: "vocabulary",
            topic: "house-home",
            type: "choice",
            prompt: "There's a lamp hanging from the ___ above the table.",
            options: ["floor", "roof", "tap", "ceiling"],
            answers: ["ceiling"],
            explanation: {
              pt: "Dentro de casa, por cima da cabeça, é o teto: *ceiling*.",
              en: "Inside a room, above your head, is the *ceiling*."
            }
          }
        ]
      }
    }
  ]
});
