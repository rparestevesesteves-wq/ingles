// Conteúdo do nível A2.
// Nas explicações, o texto entre *asteriscos* é inglês e aparece com outra letra.
// Os "id" nunca mudam depois de publicados.

globalThis.CONTENT = globalThis.CONTENT || [];

globalThis.CONTENT.push({
  level: "A2",
  // Todas as matérias do nível. As que ainda não têm exercícios aparecem como "em breve".
  topics: {
    grammar: [
      { id: "present-simple-continuous", title: { pt: "Present simple e present continuous", en: "Present simple and present continuous" } },
      { id: "questions-negatives", title: { pt: "Perguntas, negativas e respostas curtas", en: "Questions, negatives and short answers" } },
      { id: "countable-uncountable", title: { pt: "Contáveis e incontáveis: some, any, much, many", en: "Countable and uncountable: some, any, much, many" } },
      { id: "articles", title: { pt: "Artigos: a, an, the", en: "Articles: a, an, the" } },
      { id: "pronouns-possessives", title: { pt: "Pronomes, possessivos e 's", en: "Pronouns, possessives and 's" } },
      { id: "past-simple", title: { pt: "Past simple", en: "Past simple" } },
      { id: "past-continuous", title: { pt: "Past continuous e past simple", en: "Past continuous and past simple" } },
      { id: "prepositions", title: { pt: "Preposições de tempo, lugar e direção", en: "Prepositions of time, place and direction" } },
      { id: "comparatives-superlatives", title: { pt: "Comparativos e superlativos", en: "Comparatives and superlatives" } },
      { id: "adverbs", title: { pt: "Advérbios de modo, frequência e grau", en: "Adverbs of manner, frequency and degree" } },
      { id: "future", title: { pt: "Futuro: going to, will, shall e present continuous", en: "Future: going to, will, shall and present continuous" } },
      { id: "can-could-may-would", title: { pt: "can, could, may, would", en: "can, could, may, would" } },
      { id: "obligation-advice", title: { pt: "must, have to, need, should", en: "must, have to, need, should" } },
      { id: "present-perfect", title: { pt: "Present perfect", en: "Present perfect" } },
      { id: "gerund-infinitive", title: { pt: "Gerúndio e infinitivo", en: "Gerund and infinitive" } },
      { id: "connectors", title: { pt: "Ligações: and, but, because, when, if", en: "Connectors: and, but, because, when, if" } },
      { id: "relative-pronouns", title: { pt: "Pronomes relativos: who, which, that", en: "Relative pronouns: who, which, that" } },
      { id: "passive", title: { pt: "Passiva no presente e no passado", en: "Present and past passive" } }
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
      { id: "weather", title: { pt: "Tempo", en: "Weather" } }
    ]
  },
  // Metade das perguntas do teste de nível. Não contam para o progresso.
  test: [
    {
      id: "test-a2-01", area: "grammar", topic: "present-simple-continuous",
      prompt: "My brother ___ in a bank.",
      options: ["work", "working", "is work", "works"],
      answers: ["works"]
    },
    {
      id: "test-a2-02", area: "grammar", topic: "past-simple",
      prompt: "We ___ to the beach yesterday.",
      options: ["goed", "have gone", "went", "go"],
      answers: ["went"]
    },
    {
      id: "test-a2-03", area: "grammar", topic: "countable-uncountable",
      prompt: "There isn't ___ milk in the fridge.",
      options: ["few", "any", "many", "a"],
      answers: ["any"]
    },
    {
      id: "test-a2-04", area: "vocabulary", topic: "food-drink",
      prompt: "Could I have the ___, please? I'd like to see what you have for lunch.",
      options: ["menu", "recipe", "bill", "kitchen"],
      answers: ["menu"]
    },
    {
      id: "test-a2-05", area: "grammar", topic: "comparatives-superlatives",
      prompt: "This hotel is ___ than the last one.",
      options: ["more cheap", "cheapest", "as cheap", "cheaper"],
      answers: ["cheaper"]
    },
    {
      id: "test-a2-06", area: "vocabulary", topic: "shopping",
      prompt: "These shoes are too small. Do you have a bigger ___?",
      options: ["price", "colour", "size", "number"],
      answers: ["size"]
    },
    {
      id: "test-a2-07", area: "grammar", topic: "obligation-advice",
      prompt: "You ___ wear a helmet here. It's the law.",
      options: ["would", "must", "mustn't", "needn't"],
      answers: ["must"]
    },
    {
      id: "test-a2-08", area: "vocabulary", topic: "travel-holidays",
      prompt: "Our ___ to Rome was three hours late, so we waited at the airport.",
      options: ["flight", "travel", "luggage", "passport"],
      answers: ["flight"]
    },
    {
      id: "test-a2-09", area: "grammar", topic: "future",
      prompt: "Look at those black clouds! It ___.",
      options: ["rains", "rained", "will raining", "is going to rain"],
      answers: ["is going to rain"]
    },
    {
      id: "test-a2-10", area: "vocabulary", topic: "clothes",
      prompt: "My hands are cold. Where are my ___?",
      options: ["sunglasses", "socks", "gloves", "sandals"],
      answers: ["gloves"]
    }
  ],
  sessions: [
    {
      id: "a2-1",
      title: { pt: "Rotinas e o que acontece agora", en: "Routines and what is happening now" },

      grammar: {
        topic: "present-simple-continuous",
        title: { pt: "Present simple e present continuous", en: "Present simple and present continuous" },
        lesson: {
          points: [
            {
              pt: "Usa o present simple para rotinas, hábitos e factos: *I work*. Com *he, she, it*, o verbo leva -s: *she works*. As perguntas e as negativas fazem-se com *do* e *does*.",
              en: "Use the present simple for routines, habits and facts: *I work*. With *he, she, it*, add -s: *she works*. Make questions and negatives with *do* and *does*."
            },
            {
              pt: "Usa o present continuous para o que está a acontecer agora ou só durante uns tempos: *am / is / are* + verbo com -ing. É o nosso \"estar a fazer\": *I'm working* = estou a trabalhar.",
              en: "Use the present continuous for what is happening now or only for a limited time: *am / is / are* + verb with -ing, for example *I'm working*."
            },
            {
              pt: "Verbos como *know, like, want, need* e *understand* falam de estados, não de ações. Normalmente ficam no present simple, mesmo quando falas de agora.",
              en: "Verbs like *know, like, want, need* and *understand* describe states, not actions. They normally stay in the present simple, even when you talk about now."
            }
          ],
          examples: [
            { en: "She works in a hospital.", pt: "Ela trabalha num hospital.", note: { pt: "Um facto da vida dela.", en: "A fact about her life." } },
            { en: "We don't work on Sundays.", pt: "Não trabalhamos ao domingo.", note: { pt: "Um hábito.", en: "A habit." } },
            { en: "I'm working, so I can't talk.", pt: "Estou a trabalhar, por isso não posso falar.", note: { pt: "Está a acontecer agora.", en: "It is happening now." } },
            { en: "He wants a coffee.", pt: "Ele quer um café.", note: { pt: "É um estado: não se diz *he is wanting*.", en: "It is a state: we don't say *he is wanting*." } }
          ]
        },
        exercises: [
          {
            id: "a2-present-simple-continuous-001",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "choice",
            prompt: "Marta usually ___ to work by bus, but today she's walking.",
            options: ["go", "goes", "is going", "going"],
            answers: ["goes"],
            explanation: {
              pt: "*Usually* mostra que é um hábito, por isso usamos o present simple. Com *Marta* (= *she*), o verbo leva -es: *goes*.",
              en: "*Usually* shows a habit, so we use the present simple. With *Marta* (= *she*), the verb takes -es: *goes*."
            }
          },
          {
            id: "a2-present-simple-continuous-002",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "choice",
            prompt: "Be quiet, please. The baby ___.",
            options: ["sleeps", "sleep", "is sleeping", "sleeping"],
            answers: ["is sleeping"],
            explanation: {
              pt: "Pedimos silêncio porque o bebé está a dormir agora. Para o que acontece neste momento usamos *is* + verbo com -ing.",
              en: "We ask for silence because the baby is asleep now. For something happening at this moment we use *is* + verb with -ing."
            }
          },
          {
            id: "a2-present-simple-continuous-003",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "gap",
            prompt: "My sister ___ (study) at the library every evening.",
            answers: ["studies"],
            explanation: {
              pt: "*Every evening* indica uma rotina. Com *she*, os verbos terminados em consoante + y mudam para -ies: *study*, *studies*.",
              en: "*Every evening* shows a routine. With *she*, verbs ending in consonant + y change to -ies: *study*, *studies*."
            }
          },
          {
            id: "a2-present-simple-continuous-004",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "order",
            tiles: ["how", "often", "do", "you", "go", "swimming"],
            end: "?",
            answers: ["How often do you go swimming"],
            explanation: {
              pt: "Perguntamos por um hábito. A ordem é: *How often* + *do* + pessoa + verbo.",
              en: "We are asking about a habit. The order is: *How often* + *do* + person + verb."
            }
          },
          {
            id: "a2-present-simple-continuous-005",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "gap",
            prompt: "Look! It ___ (snow)!",
            answers: ["is snowing", "'s snowing", "it's snowing", "it is snowing"],
            explanation: {
              pt: "*Look!* chama a atenção para algo que está a acontecer agora, por isso usamos *is* + *snowing*.",
              en: "*Look!* points to something happening now, so we use *is* + *snowing*."
            }
          },
          {
            id: "a2-present-simple-continuous-006",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "fix",
            prompt: "My dad don't like getting up early.",
            answers: ["My dad doesn't like getting up early.", "My dad does not like getting up early."],
            explanation: {
              pt: "*My dad* corresponde a *he*. Com *he, she, it*, a negativa faz-se com *doesn't*, e não com *don't*.",
              en: "*My dad* is the same as *he*. With *he, she, it*, we make the negative with *doesn't*, not *don't*."
            }
          },
          {
            id: "a2-present-simple-continuous-007",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "choice",
            prompt: "Sorry, I ___ this word. What does it mean?",
            options: ["am not understanding", "don't understand", "doesn't understand", "not understand"],
            answers: ["don't understand"],
            explanation: {
              pt: "*Understand* descreve um estado, por isso fica no present simple, mesmo falando de agora. Com *I*, a negativa é *don't*.",
              en: "*Understand* describes a state, so it stays in the present simple, even when we mean now. With *I*, the negative is *don't*."
            }
          },
          {
            id: "a2-present-simple-continuous-008",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "translate",
            prompt: "Estou a ler um livro.",
            answers: ["I'm reading a book.", "I am reading a book."],
            explanation: {
              pt: "\"Estou a ler\" é uma ação a acontecer agora: *I'm* + *reading*. Em inglês, o sujeito *I* é obrigatório.",
              en: "This action is happening now: *I'm* + *reading*. In English, the subject *I* is necessary."
            }
          },
          {
            id: "a2-present-simple-continuous-009",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "order",
            tiles: ["she", "is", "wearing", "a", "new", "coat", "today"],
            end: ".",
            answers: ["She is wearing a new coat today", "Today she is wearing a new coat"],
            explanation: {
              pt: "Falamos do que ela tem vestido hoje, não do que veste sempre: *is* + *wearing*. *New* vem antes do nome: *a new coat*.",
              en: "We mean what she has on today, not what she always wears: *is* + *wearing*. *New* goes before the noun: *a new coat*."
            }
          },
          {
            id: "a2-present-simple-continuous-010",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "gap",
            prompt: "What time ___ (do) the shop open on Saturdays?",
            answers: ["does"],
            explanation: {
              pt: "É um horário habitual, por isso usamos o present simple. *The shop* corresponde a *it*, e a pergunta faz-se com *does*.",
              en: "This is a regular timetable, so we use the present simple. *The shop* is the same as *it*, so the question needs *does*."
            }
          },
          {
            id: "a2-present-simple-continuous-011",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "choice",
            prompt: "\"What ___ at the moment?\" \"I'm looking for my keys.\"",
            options: ["do you do", "you are doing", "are you doing", "you do"],
            answers: ["are you doing"],
            explanation: {
              pt: "*At the moment* pede o present continuous. Nas perguntas, *are* vem antes de *you*: *are you doing*.",
              en: "*At the moment* needs the present continuous. In questions, *are* goes before *you*: *are you doing*."
            }
          },
          {
            id: "a2-present-simple-continuous-012",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "fix",
            prompt: "I can't talk now because I drive.",
            answers: [
              "I can't talk now because I'm driving.",
              "I can't talk now because I am driving.",
              "I cannot talk now because I'm driving.",
              "I cannot talk now because I am driving."
            ],
            explanation: {
              pt: "A pessoa está a conduzir neste momento, e é por isso que não pode falar. *I drive* seria um hábito; agora é *I'm driving*.",
              en: "The person is behind the wheel at this moment, so they can't talk. *I drive* would be a habit; now it is *I'm driving*."
            }
          },
          {
            id: "a2-present-simple-continuous-013",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "gap",
            prompt: "They ___ (not / watch) TV right now. They're in the garden.",
            answers: ["aren't watching", "are not watching", "'re not watching", "they aren't watching", "they are not watching", "they're not watching"],
            explanation: {
              pt: "*Right now* significa \"neste momento\". A negativa do present continuous é *aren't* + verbo com -ing.",
              en: "*Right now* means at this moment. The negative of the present continuous is *aren't* + verb with -ing."
            }
          },
          {
            id: "a2-present-simple-continuous-014",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "translate",
            prompt: "Ela trabalha num hospital.",
            answers: ["She works in a hospital.", "She works at a hospital."],
            explanation: {
              pt: "O emprego dela é um facto, por isso usamos o present simple. Com *she*, não esqueças o -s: *works*.",
              en: "Her job is a fact, so we use the present simple. With *she*, remember the -s: *works*."
            }
          },
          {
            id: "a2-present-simple-continuous-015",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "order",
            tiles: ["we", "never", "eat", "dinner", "before", "eight"],
            end: ".",
            answers: ["We never eat dinner before eight"],
            explanation: {
              pt: "*Never* fala de hábitos e vem antes do verbo principal: *never eat*. Já é negativo, por isso não leva *don't*.",
              en: "*Never* describes habits and goes before the main verb: *never eat*. It is already negative, so we don't add *don't*."
            }
          },
          {
            id: "a2-present-simple-continuous-016",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "choice",
            prompt: "Tom ___ meat. He's a vegetarian.",
            options: ["don't eat", "isn't eat", "doesn't eats", "doesn't eat"],
            answers: ["doesn't eat"],
            explanation: {
              pt: "Com *he*, usamos *doesn't*. O -s já está em *does*, por isso o verbo a seguir fica simples: *eat*.",
              en: "With *he*, we use *doesn't*. The -s is already in *does*, so the next verb has no ending: *eat*."
            }
          },
          {
            id: "a2-present-simple-continuous-017",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "fix",
            prompt: "Is raining a lot today.",
            answers: ["It is raining a lot today.", "It's raining a lot today."],
            explanation: {
              pt: "Em português dizemos só \"está a chover\", mas em inglês a frase precisa sempre de sujeito: *It is raining*.",
              en: "An English sentence always needs a subject. For the weather we use *it*: *It is raining*."
            }
          },
          {
            id: "a2-present-simple-continuous-018",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "gap",
            prompt: "Luca ___ (have) lunch at one o'clock every day.",
            answers: ["has"],
            explanation: {
              pt: "*Every day* indica uma rotina. *Have* é irregular: com *he, she, it* passa a *has*.",
              en: "*Every day* shows a routine. *Have* is irregular: with *he, she, it* it becomes *has*."
            }
          },
          {
            id: "a2-present-simple-continuous-019",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "fix",
            prompt: "Where do Julia live?",
            answers: ["Where does Julia live?"],
            explanation: {
              pt: "*Julia* corresponde a *she*, por isso a pergunta faz-se com *does*. O verbo fica sem -s: *live*.",
              en: "*Julia* is the same as *she*, so the question needs *does*. The verb has no -s: *live*."
            }
          },
          {
            id: "a2-present-simple-continuous-020",
            level: "A2", area: "grammar", topic: "present-simple-continuous",
            type: "order",
            tiles: ["why", "is", "he", "waiting", "outside"],
            end: "?",
            answers: ["Why is he waiting outside"],
            explanation: {
              pt: "Ele está à espera agora: *is* + *waiting*. Nas perguntas, *is* passa para antes da pessoa: *is he waiting*.",
              en: "He is waiting now: *is* + *waiting*. In questions, *is* moves before the person: *is he waiting*."
            }
          }
        ]
      },

      vocabulary: {
        topic: "daily-life",
        title: { pt: "Dia a dia", en: "Daily life" },
        words: [
          { id: "a2-word-wake-up", en: "wake up", pt: "acordar", example: "I wake up when I hear the birds.", examplePt: "Acordo quando ouço os pássaros." },
          { id: "a2-word-get-up", en: "get up", pt: "levantar-se", example: "Sofia gets up at seven during the week.", examplePt: "A Sofia levanta-se às sete durante a semana." },
          { id: "a2-word-have-a-shower", en: "have a shower", pt: "tomar duche", example: "He has a shower after football.", examplePt: "Ele toma duche depois do futebol." },
          { id: "a2-word-get-dressed", en: "get dressed", pt: "vestir-se", example: "The children are getting dressed for school.", examplePt: "As crianças estão a vestir-se para a escola." },
          { id: "a2-word-leave-home", en: "leave home", pt: "sair de casa", example: "We leave home at quarter past eight.", examplePt: "Saímos de casa às oito e um quarto." },
          { id: "a2-word-get-to-work", en: "get to work", pt: "chegar ao trabalho", example: "How do you get to work so quickly?", examplePt: "Como é que chegas ao trabalho tão depressa?" },
          { id: "a2-word-be-late", en: "be late", pt: "chegar atrasado, estar atrasado", example: "Hurry up! I don't want to be late.", examplePt: "Despacha-te! Não quero chegar atrasado." },
          { id: "a2-word-do-the-housework", en: "do the housework", pt: "fazer as tarefas domésticas", example: "My brothers do the housework on Fridays.", examplePt: "Os meus irmãos fazem as tarefas domésticas à sexta-feira." },
          { id: "a2-word-make-dinner", en: "make dinner", pt: "fazer o jantar", example: "Omar is making dinner for his friends.", examplePt: "O Omar está a fazer o jantar para os amigos." },
          { id: "a2-word-go-to-bed", en: "go to bed", pt: "ir para a cama, deitar-se", example: "I never go to bed before midnight.", examplePt: "Nunca me deito antes da meia-noite." }
        ],
        exercises: [
          {
            id: "a2-daily-life-001",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "match",
            pairsLang: "pt",
            pairs: [
              ["wake up", "acordar"],
              ["get dressed", "vestir-se"],
              ["leave home", "sair de casa"],
              ["go to bed", "ir para a cama"]
            ],
            explanation: {
              pt: "*Wake up* é abrir os olhos. Atenção a *leave home*: não se diz *leave of home*, porque *leave* não leva preposição.",
              en: "*Wake up* means stop sleeping. Be careful with *leave home*: we don't use a preposition after *leave*."
            }
          },
          {
            id: "a2-daily-life-002",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "choice",
            prompt: "I wake up at six, read in bed for half an hour and ___ at half past six.",
            options: ["wake up", "get up", "go to bed", "get home"],
            answers: ["get up"],
            explanation: {
              pt: "*Wake up* é acordar; *get up* é sair da cama. Aqui a pessoa já acordou às seis e só se levanta meia hora depois.",
              en: "*Wake up* means stop sleeping; *get up* means leave your bed. Here the person wakes at six and leaves the bed half an hour later."
            }
          },
          {
            id: "a2-daily-life-003",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "gap",
            prompt: "It's cold, so get ___ in warm clothes before you go out.",
            hint: { pt: "Começa por d.", en: "It starts with d." },
            answers: ["dressed"],
            explanation: {
              pt: "*Get dressed* é vestir-se. Usa-se *get* + *dressed*, sem \"me\" ou \"se\" como em português.",
              en: "*Get dressed* means put your clothes on. We use *get* + *dressed*, without *myself* or *yourself*."
            }
          },
          {
            id: "a2-daily-life-004",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "choice",
            prompt: "It's Dad's turn to ___ dinner tonight.",
            options: ["make", "do", "go", "be"],
            answers: ["make"],
            explanation: {
              pt: "Em português usamos \"fazer\" para tudo. Em inglês, usa-se *make* quando se cria algo, como uma refeição: *make dinner*.",
              en: "We use *make* when we create something, like a meal: *make dinner*."
            }
          },
          {
            id: "a2-daily-life-005",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "order",
            tiles: ["what", "time", "do", "you", "leave", "home"],
            end: "?",
            answers: ["What time do you leave home"],
            explanation: {
              pt: "*What time* abre a pergunta, seguido de *do* + *you* + verbo. Diz-se *leave home*, sem preposição.",
              en: "*What time* starts the question, followed by *do* + *you* + verb. We say *leave home*, without a preposition."
            }
          },
          {
            id: "a2-daily-life-006",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "fix",
            prompt: "We make the housework together on Sundays.",
            answers: ["We do the housework together on Sundays."],
            explanation: {
              pt: "Para tarefas e trabalhos usa-se *do*: *do the housework*. *Make* serve para criar algo, como em *make dinner*.",
              en: "For tasks and jobs we use *do*: *do the housework*. We use *make* when we create something, as in *make dinner*."
            }
          },
          {
            id: "a2-daily-life-007",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "gap",
            prompt: "Do you have a bath or a ___ in the morning?",
            hint: { pt: "Começa por s.", en: "It starts with s." },
            answers: ["shower"],
            explanation: {
              pt: "*Have a bath* é tomar banho de banheira; *have a shower* é tomar duche. As duas usam *have*.",
              en: "You sit in a *bath* and stand under a *shower*. We use *have* with both."
            }
          },
          {
            id: "a2-daily-life-008",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["be late", "arrive after the right time"],
              ["have a shower", "wash your body under running water"],
              ["get to work", "arrive at your job"],
              ["do the housework", "clean and tidy your home"]
            ],
            explanation: {
              pt: "*Housework* são as tarefas da casa. Não confundas com *homework*, que são os trabalhos de casa da escola.",
              en: "*Housework* is cleaning and other jobs at home. Don't confuse it with *homework*, which is for school."
            }
          },
          {
            id: "a2-daily-life-009",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "choice",
            prompt: "\"What time do you usually ___ to work?\" \"At nine. The journey takes an hour.\"",
            options: ["arrive", "get", "leave", "reach"],
            answers: ["get"],
            explanation: {
              pt: "Das quatro opções, só *get* cabe antes de *to work*. *Arrive* usa-se com *at*, e *reach* não leva preposição.",
              en: "Of these four, only *get* fits before *to work*. We say *arrive at*, and *reach* takes no preposition."
            }
          },
          {
            id: "a2-daily-life-010",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "translate",
            prompt: "Eu acordo às sete.",
            answers: ["I wake up at seven.", "I wake up at seven o'clock.", "I wake up at 7.", "I wake up at 7 o'clock.", "I wake up at 7:00.", "I wake up at 7 am.", "I wake up at 7am.", "I wake up at seven am."],
            explanation: {
              pt: "\"Acordar\" é *wake up*. Com as horas usa-se *at*: *at seven*.",
              en: "We use *wake up* for the moment you stop sleeping. With clock times we use *at*: *at seven*."
            }
          },
          {
            id: "a2-daily-life-011",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "gap",
            prompt: "Run! The film starts in five minutes and I don't want to be ___.",
            hint: { pt: "Começa por l.", en: "It starts with l." },
            answers: ["late"],
            explanation: {
              pt: "\"Chegar atrasado\" diz-se *be late*. Em inglês usa-se *be*, e não um verbo como \"chegar\".",
              en: "*Be late* means arrive after the right time. We use the verb *be* with *late*."
            }
          },
          {
            id: "a2-daily-life-012",
            level: "A2", area: "vocabulary", topic: "daily-life",
            type: "order",
            tiles: ["I", "get", "to", "work", "at", "half", "past", "eight"],
            end: ".",
            answers: ["I get to work at half past eight", "At half past eight I get to work"],
            explanation: {
              pt: "*Get to work* é chegar ao trabalho. *Half past eight* são oito e meia: em inglês, a meia hora vem antes da hora.",
              en: "*Get to work* means arrive at your job. *Half past eight* is 8:30: we say the half hour before the hour."
            }
          }
        ]
      }
    },
    {
      id: "a2-2",
      title: { pt: "Viagens que já terminaram", en: "Trips in the past" },
      grammar: {
        topic: "past-simple",
        title: { pt: "Past simple", en: "Past simple" },
        lesson: {
          points: [
            {
              pt: "Usa o past simple para o que começou e acabou no passado, muitas vezes com *yesterday*, *last week*, *in 2019* ou *two days ago*. Os verbos regulares levam -ed: *visit, visited*.",
              en: "Use the past simple for things that started and finished in the past, often with *yesterday*, *last week*, *in 2019* or *two days ago*. Regular verbs take -ed: *visit, visited*."
            },
            {
              pt: "Muitos verbos comuns são irregulares e têm de se aprender: *go, went*; *have, had*; *take, took*; *see, saw*; *buy, bought*. A forma é igual para todas as pessoas.",
              en: "Many common verbs are irregular and you need to learn them: *go, went*; *have, had*; *take, took*; *see, saw*; *buy, bought*. The form is the same for every person."
            },
            {
              pt: "Nas negativas e perguntas, *did* já mostra o passado, por isso o verbo volta à forma base: *didn't go*, *Did you go?* O verbo *be* não usa *did*: *was, were*.",
              en: "In negatives and questions, *did* already shows the past, so the verb goes back to its base form: *didn't go*, *Did you go?* The verb *be* doesn't use *did*: *was, were*."
            }
          ],
          examples: [
            {
              en: "We visited Edinburgh in May.",
              pt: "Visitámos Edimburgo em maio.",
              note: { pt: "Verbo regular, com -ed.", en: "A regular verb, with -ed." }
            },
            {
              en: "I went by train.",
              pt: "Fui de comboio.",
              note: { pt: "Irregular: *go* passa a *went*.", en: "Irregular: *go* becomes *went*." }
            },
            {
              en: "They didn't like the hotel.",
              pt: "Eles não gostaram do hotel.",
              note: {
                pt: "Depois de *didn't*, o verbo fica na forma base.",
                en: "After *didn't*, the verb is in its base form."
              }
            },
            {
              en: "Were you tired?",
              pt: "Estavas cansado?",
              note: { pt: "*Be* faz a pergunta sem *did*.", en: "*Be* makes questions without *did*." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-past-simple-001",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "choice",
            prompt: "We ___ our grandparents in Leeds last weekend.",
            options: ["visited", "visit", "have visited", "are visiting"],
            answers: ["visited"],
            explanation: {
              pt: "*Last weekend* é um momento terminado, por isso usamos o past simple. *Visit* é regular: *visited*.",
              en: "*Last weekend* is a finished time, so we use the past simple. *Visit* is regular: *visited*."
            }
          },
          {
            id: "a2-past-simple-002",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "gap",
            prompt: "I ___ (buy) these sunglasses two days ago.",
            answers: ["bought"],
            explanation: {
              pt: "*Two days ago* pede o past simple. *Buy* é irregular: *bought*.",
              en: "*Two days ago* needs the past simple. *Buy* is irregular: *bought*."
            }
          },
          {
            id: "a2-past-simple-003",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "choice",
            prompt: "___ you enjoy the concert last night?",
            options: ["Do", "Were", "Have", "Did"],
            answers: ["Did"],
            explanation: {
              pt: "Perguntamos sobre ontem à noite e o verbo *enjoy* está na forma base, por isso o auxiliar é *Did*.",
              en: "We are asking about last night and *enjoy* is in its base form, so we need *Did*."
            }
          },
          {
            id: "a2-past-simple-004",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "order",
            tiles: ["we", "didn't", "go", "abroad", "last", "year"],
            end: ".",
            answers: ["We didn't go abroad last year", "Last year we didn't go abroad"],
            explanation: {
              pt: "*Didn't* já marca o passado, por isso dizemos *go* e não *went*. *Abroad* não leva preposição.",
              en: "*Didn't* already shows the past, so we say *go*, not *went*. *Abroad* takes no preposition."
            }
          },
          {
            id: "a2-past-simple-005",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "gap",
            prompt: "Clara ___ (not / take) any photos yesterday.",
            answers: ["didn't take", "did not take"],
            explanation: {
              pt: "A negativa no passado é *didn't* + forma base: *didn't take*, e não *didn't took*.",
              en: "The past negative is *didn't* + base form: *didn't take*, not *didn't took*."
            }
          },
          {
            id: "a2-past-simple-006",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "fix",
            prompt: "Did you went to the beach on Sunday?",
            answers: ["Did you go to the beach on Sunday?"],
            explanation: {
              pt: "O passado já está em *did*, por isso o verbo fica na forma base: *go*.",
              en: "The past is already in *did*, so the verb stays in its base form: *go*."
            }
          },
          {
            id: "a2-past-simple-007",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "choice",
            prompt: "The shops ___ closed when we arrived.",
            options: ["did", "are", "were", "was"],
            answers: ["were"],
            explanation: {
              pt: "*The shops* é plural, por isso o passado de *be* é *were*. *Arrived* mostra que falamos do passado.",
              en: "*The shops* is plural, so the past of *be* is *were*. *Arrived* shows we mean the past."
            }
          },
          {
            id: "a2-past-simple-008",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "gap",
            prompt: "The train ___ (stop) for an hour near Coimbra last night.",
            answers: ["stopped"],
            explanation: {
              pt: "*Stop* é regular, mas dobra a consoante final antes de -ed: *stopped*.",
              en: "*Stop* is regular, but it doubles the last consonant before -ed: *stopped*."
            }
          },
          {
            id: "a2-past-simple-009",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "translate",
            prompt: "Eu comprei um mapa ontem.",
            answers: ["I bought a map yesterday.", "Yesterday, I bought a map.", "Yesterday I bought a map."],
            explanation: {
              pt: "*Yesterday* pede o past simple, e *buy* é irregular: *bought*.",
              en: "*Yesterday* needs the past simple, and *buy* is irregular: *bought*."
            }
          },
          {
            id: "a2-past-simple-010",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "choice",
            prompt: "I ___ the answer, so I asked the guide.",
            options: ["not knew", "didn't know", "didn't knew", "don't knew"],
            answers: ["didn't know"],
            explanation: {
              pt: "Depois de *didn't*, o verbo fica na forma base: *know*.",
              en: "After *didn't*, the verb is in its base form: *know*."
            }
          },
          {
            id: "a2-past-simple-011",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "order",
            tiles: ["where", "did", "you", "stay", "in", "Dublin"],
            end: "?",
            answers: ["Where did you stay in Dublin"],
            explanation: {
              pt: "A ordem é: palavra de pergunta + *did* + pessoa + verbo na forma base.",
              en: "The order is: question word + *did* + person + base verb."
            }
          },
          {
            id: "a2-past-simple-012",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "gap",
            prompt: "They ___ (see) a famous actor at the airport last week.",
            answers: ["saw"],
            explanation: {
              pt: "*See* é irregular: *saw*. *Seen* só se usa com *have* ou na passiva.",
              en: "*See* is irregular: *saw*. We only use *seen* with *have* or in the passive."
            }
          },
          {
            id: "a2-past-simple-013",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "fix",
            prompt: "My parents was in Italy last month.",
            answers: ["My parents were in Italy last month."],
            explanation: {
              pt: "*My parents* corresponde a *they*, e com *they* usamos *were*.",
              en: "*My parents* is the same as *they*, and with *they* we use *were*."
            }
          },
          {
            id: "a2-past-simple-014",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "choice",
            prompt: "What time ___ last night?",
            options: ["did you arrive", "you arrived", "did you arrived", "arrived you"],
            answers: ["did you arrive"],
            explanation: {
              pt: "A pergunta faz-se com *did* antes da pessoa e o verbo na forma base: *did you arrive*.",
              en: "The question needs *did* before the person and the base verb: *did you arrive*."
            }
          },
          {
            id: "a2-past-simple-015",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "gap",
            prompt: "Emma and I ___ (be) very tired after the journey yesterday.",
            answers: ["were"],
            explanation: {
              pt: "*Emma and I* corresponde a *we*, por isso usamos *were*.",
              en: "*Emma and I* is the same as *we*, so we use *were*."
            }
          },
          {
            id: "a2-past-simple-016",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "fix",
            prompt: "We didn't had breakfast at the hotel.",
            answers: ["We didn't have breakfast at the hotel.", "We did not have breakfast at the hotel."],
            explanation: {
              pt: "*Didn't* já está no passado. O verbo a seguir fica na forma base: *have*.",
              en: "*Didn't* is already past. The next verb stays in its base form: *have*."
            }
          },
          {
            id: "a2-past-simple-017",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "order",
            tiles: ["she", "left", "her", "passport", "at", "home", "yesterday"],
            end: ".",
            answers: ["She left her passport at home yesterday", "Yesterday she left her passport at home"],
            explanation: {
              pt: "*Leave* é irregular: *left*. Aqui significa \"deixar\", e não \"sair\".",
              en: "*Leave* is irregular: *left*. Here it means that she forgot it there."
            }
          },
          {
            id: "a2-past-simple-018",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "gap",
            prompt: "Malik ___ (try) Portuguese food for the first time in 2022.",
            answers: ["tried"],
            explanation: {
              pt: "Verbos em consoante + y mudam para -ied: *try, tried*. *In 2022* é um momento terminado.",
              en: "Verbs ending in consonant + y change to -ied: *try, tried*. *In 2022* is a finished time."
            }
          },
          {
            id: "a2-past-simple-019",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "choice",
            prompt: "How ___ the weather in Scotland last week?",
            options: ["did", "were", "is", "was"],
            answers: ["was"],
            explanation: {
              pt: "*The weather* é singular e o verbo é *be*, por isso dizemos *was*, sem *did*.",
              en: "*The weather* is singular and the verb is *be*, so we say *was*, without *did*."
            }
          },
          {
            id: "a2-past-simple-020",
            level: "A2",
            area: "grammar",
            topic: "past-simple",
            type: "translate",
            prompt: "Não fomos ao museu.",
            answers: ["We didn't go to the museum.", "We did not go to the museum."],
            explanation: {
              pt: "A negativa é *didn't* + *go*. Em inglês, o sujeito *We* tem de aparecer.",
              en: "The negative is *didn't* + *go*. In English, the subject *We* must appear."
            }
          }
        ]
      },
      vocabulary: {
        topic: "travel-holidays",
        title: { pt: "Viagens e férias", en: "Travel and holidays" },
        words: [
          {
            id: "a2-word-luggage",
            en: "luggage",
            pt: "bagagem",
            example: "My luggage arrived a day after me.",
            examplePt: "A minha bagagem chegou um dia depois de mim."
          },
          {
            id: "a2-word-suitcase",
            en: "suitcase",
            pt: "mala de viagem",
            example: "This suitcase is too heavy.",
            examplePt: "Esta mala é demasiado pesada."
          },
          {
            id: "a2-word-flight",
            en: "flight",
            pt: "voo",
            example: "Our flight leaves at noon.",
            examplePt: "O nosso voo parte ao meio-dia."
          },
          {
            id: "a2-word-journey",
            en: "journey",
            pt: "viagem, trajeto",
            example: "The journey to school takes ten minutes.",
            examplePt: "O trajeto até à escola demora dez minutos."
          },
          {
            id: "a2-word-boarding-pass",
            en: "boarding pass",
            pt: "cartão de embarque",
            example: "I have my boarding pass on my phone.",
            examplePt: "Tenho o cartão de embarque no telemóvel."
          },
          {
            id: "a2-word-book-a-room",
            en: "book a room",
            pt: "reservar um quarto",
            example: "Hana booked a room near the beach.",
            examplePt: "A Hana reservou um quarto perto da praia."
          },
          {
            id: "a2-word-go-abroad",
            en: "go abroad",
            pt: "ir ao estrangeiro",
            example: "They go abroad twice a year.",
            examplePt: "Eles vão ao estrangeiro duas vezes por ano."
          },
          {
            id: "a2-word-miss-the-train",
            en: "miss the train",
            pt: "perder o comboio",
            example: "Run, or we'll miss the train!",
            examplePt: "Corre, ou perdemos o comboio!"
          },
          {
            id: "a2-word-go-sightseeing",
            en: "go sightseeing",
            pt: "visitar os pontos turísticos",
            example: "We went sightseeing in the morning.",
            examplePt: "Fomos visitar os pontos turísticos de manhã."
          },
          {
            id: "a2-word-pack",
            en: "pack",
            pt: "fazer a mala",
            example: "I need to pack for the weekend.",
            examplePt: "Preciso de fazer a mala para o fim de semana."
          }
        ],
        exercises: [
          {
            id: "a2-travel-holidays-001",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "match",
            pairsLang: "pt",
            pairs: [["flight", "voo"], ["luggage", "bagagem"], ["boarding pass", "cartão de embarque"], ["journey", "trajeto"]],
            explanation: {
              pt: "*Journey* é o trajeto de um sítio para outro. *Luggage* é o conjunto das malas e não tem plural.",
              en: "A *journey* is when you go from one place to another. *Luggage* means all your bags and has no plural."
            }
          },
          {
            id: "a2-travel-holidays-002",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "choice",
            prompt: "We got to the station late and ___ the train.",
            options: ["left", "passed", "missed", "lost"],
            answers: ["missed"],
            explanation: {
              pt: "\"Perder\" um transporte é *miss*. *Lose* é perder um objeto: *lose your keys*.",
              en: "We *miss* a train or a bus, but we *lose* an object: *lose your keys*."
            }
          },
          {
            id: "a2-travel-holidays-003",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "gap",
            prompt: "Our ___ from Lisbon to Paris left at six, and the plane was full.",
            hint: { pt: "Começa por f.", en: "It starts with f." },
            answers: ["flight"],
            explanation: {
              pt: "*Flight* é uma viagem de avião. A palavra vem de *fly*.",
              en: "A *flight* is a journey by plane. The word comes from *fly*."
            }
          },
          {
            id: "a2-travel-holidays-004",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "choice",
            prompt: "The ___ from Porto to Braga takes about an hour by train.",
            options: ["luggage", "journey", "travel", "flight"],
            answers: ["journey"],
            explanation: {
              pt: "Para um trajeto concreto usa-se *journey*. *Travel* fala de viajar em geral e quase nunca se usa como \"uma viagem\".",
              en: "For one particular trip we use *journey*. *Travel* is about travelling in general."
            }
          },
          {
            id: "a2-travel-holidays-005",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "order",
            tiles: ["I", "always", "pack", "my", "suitcase", "the", "night", "before"],
            end: ".",
            answers: ["I always pack my suitcase the night before", "The night before I always pack my suitcase"],
            explanation: {
              pt: "*Always* vem antes do verbo principal: *always pack*. *Pack a suitcase* é fazer a mala.",
              en: "*Always* goes before the main verb: *always pack*. We *pack* a suitcase."
            }
          },
          {
            id: "a2-travel-holidays-006",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "fix",
            prompt: "I packed my luggages last night.",
            answers: ["I packed my luggage last night."],
            explanation: {
              pt: "*Luggage* é incontável, como \"bagagem\", por isso nunca leva -s.",
              en: "*Luggage* is uncountable, so it never takes -s."
            }
          },
          {
            id: "a2-travel-holidays-007",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "gap",
            prompt: "Show your passport and boarding ___ at the gate, please.",
            hint: { pt: "Começa por p.", en: "It starts with p." },
            answers: ["pass"],
            explanation: {
              pt: "O cartão de embarque é o *boarding pass*. *Board* é entrar no avião.",
              en: "You need a *boarding pass* to get on the plane. *Board* means get on."
            }
          },
          {
            id: "a2-travel-holidays-008",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["go abroad", "travel to another country"],
              ["pack", "put your things in a suitcase"],
              ["go sightseeing", "visit the interesting places in a city"],
              ["book a room", "arrange to stay at a hotel"]
            ],
            explanation: {
              pt: "*Book* também é um verbo: reservar. *Abroad* não leva *to*: *go abroad*.",
              en: "*Book* is also a verb: it means reserve. We don't use *to* before *abroad*: *go abroad*."
            }
          },
          {
            id: "a2-travel-holidays-009",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "choice",
            prompt: "We'd like to ___ a double room for two nights, please.",
            options: ["book", "pack", "miss", "travel"],
            answers: ["book"],
            explanation: {
              pt: "\"Reservar\" é *book*: *book a room, book a table, book a flight*.",
              en: "*Book* means reserve: *book a room, book a table, book a flight*."
            }
          },
          {
            id: "a2-travel-holidays-010",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "translate",
            prompt: "Perdi o comboio.",
            answers: ["I missed the train.", "I've missed the train.", "I have missed the train."],
            explanation: {
              pt: "Com transportes, \"perder\" é *miss*, e não *lose*.",
              en: "With transport we use *miss*, not *lose*."
            }
          },
          {
            id: "a2-travel-holidays-011",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "gap",
            prompt: "This is my first time ___. I have never left my country before.",
            hint: { pt: "Começa por a.", en: "It starts with a." },
            answers: ["abroad"],
            explanation: {
              pt: "*Abroad* significa \"no estrangeiro\" e usa-se sem preposição.",
              en: "*Abroad* means in another country, and it takes no preposition."
            }
          },
          {
            id: "a2-travel-holidays-012",
            level: "A2",
            area: "vocabulary",
            topic: "travel-holidays",
            type: "choice",
            prompt: "In Rome, we went ___ and saw the Colosseum.",
            options: ["to sightseeing", "sightsee", "a sightseeing", "sightseeing"],
            answers: ["sightseeing"],
            explanation: {
              pt: "Com muitas atividades usa-se *go* + verbo com -ing: *go sightseeing, go shopping, go swimming*.",
              en: "For many activities we use *go* + -ing: *go sightseeing, go shopping, go swimming*."
            }
          }
        ]
      }
    },
    {
      id: "a2-3",
      title: { pt: "Comparar preços e produtos", en: "Comparing prices and products" },
      grammar: {
        topic: "comparatives-superlatives",
        title: { pt: "Comparativos e superlativos", en: "Comparatives and superlatives" },
        lesson: {
          points: [
            {
              pt: "Para comparar duas coisas, junta -er aos adjetivos curtos e usa *than*: *cheaper than*. Atenção à escrita: *big, bigger* e *easy, easier*. Com adjetivos longos, usa *more*: *more expensive than*.",
              en: "To compare two things, add -er to short adjectives and use *than*: *cheaper than*. Watch the spelling: *big, bigger* and *easy, easier*. With long adjectives, use *more*: *more expensive than*."
            },
            {
              pt: "Para dizer que algo é o máximo de um grupo, usa *the* + -est ou *the most*: *the cheapest shop*, *the most expensive shop*. Antes de lugares usa-se *in*: *the oldest shop in the city*.",
              en: "To say something is number one in a group, use *the* + -est or *the most*: *the cheapest shop*, *the most expensive shop*. Before places we use *in*: *the oldest shop in the city*."
            },
            {
              pt: "Alguns são irregulares: *good, better, the best*; *bad, worse, the worst*; *far, further, the furthest*. Nunca juntes *more* e -er: *more cheaper* está errado.",
              en: "Some are irregular: *good, better, the best*; *bad, worse, the worst*; *far, further, the furthest*. Never use *more* and -er together: *more cheaper* is wrong."
            }
          ],
          examples: [
            {
              en: "The market is cheaper than the supermarket.",
              pt: "O mercado é mais barato do que o supermercado.",
              note: { pt: "Adjetivo curto: -er + *than*.", en: "Short adjective: -er + *than*." }
            },
            {
              en: "This watch is more expensive than mine.",
              pt: "Este relógio é mais caro do que o meu.",
              note: { pt: "Adjetivo longo: *more*.", en: "Long adjective: *more*." }
            },
            {
              en: "It's the biggest shop in Oslo.",
              pt: "É a maior loja de Oslo.",
              note: { pt: "Em inglês é *in*, e não *of*, antes de uma cidade.", en: "We use *in*, not *of*, before a city." }
            },
            {
              en: "Your idea is better than mine.",
              pt: "A tua ideia é melhor do que a minha.",
              note: { pt: "Irregular: *good, better*.", en: "Irregular: *good, better*." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-comparatives-superlatives-001",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "choice",
            prompt: "These shoes are ___ than the black ones.",
            options: ["cheapest", "more cheaper", "cheaper", "more cheap"],
            answers: ["cheaper"],
            explanation: {
              pt: "*Cheap* é um adjetivo curto, por isso leva -er: *cheaper*. Não se junta *more*.",
              en: "*Cheap* is a short adjective, so it takes -er: *cheaper*. We don't add *more*."
            }
          },
          {
            id: "a2-comparatives-superlatives-002",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "gap",
            prompt: "My new phone is ___ (good) than my old one.",
            answers: ["better"],
            explanation: {
              pt: "*Good* é irregular: o comparativo é *better*.",
              en: "*Good* is irregular: the comparative is *better*."
            }
          },
          {
            id: "a2-comparatives-superlatives-003",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "order",
            tiles: ["this", "jacket", "is", "more", "expensive", "than", "that", "one"],
            end: ".",
            answers: [
              "This jacket is more expensive than that one",
              "That jacket is more expensive than this one",
              "This one is more expensive than that jacket",
              "That one is more expensive than this jacket"
            ],
            explanation: {
              pt: "*Expensive* é longo, por isso usa-se *more ... than*. *One* evita repetir *jacket*.",
              en: "*Expensive* is long, so we use *more ... than*. *One* avoids repeating *jacket*."
            }
          },
          {
            id: "a2-comparatives-superlatives-004",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "choice",
            prompt: "It's ___ shop in the town. Everyone goes there.",
            options: ["the popularest", "the most popular", "most popular", "the more popular"],
            answers: ["the most popular"],
            explanation: {
              pt: "É o máximo entre todas as lojas da terra, por isso usamos o superlativo com *the*: *the most popular*.",
              en: "It is number one among all the shops, so we use the superlative with *the*: *the most popular*."
            }
          },
          {
            id: "a2-comparatives-superlatives-005",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "gap",
            prompt: "Which is the ___ (big) supermarket in your area?",
            answers: ["biggest"],
            explanation: {
              pt: "*The* pede o superlativo. *Big* dobra a consoante: *biggest*.",
              en: "*The* needs the superlative. *Big* doubles the consonant: *biggest*."
            }
          },
          {
            id: "a2-comparatives-superlatives-006",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "fix",
            prompt: "This bag is more heavy than mine.",
            answers: ["This bag is heavier than mine."],
            explanation: {
              pt: "Adjetivos de duas sílabas terminados em -y mudam para -ier: *heavy, heavier*.",
              en: "Two-syllable adjectives ending in -y change to -ier: *heavy, heavier*."
            }
          },
          {
            id: "a2-comparatives-superlatives-007",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "gap",
            prompt: "The market is ___ (busy) on Saturdays than on weekdays.",
            answers: ["busier"],
            explanation: {
              pt: "*Than* pede o comparativo, e o -y de *busy* muda para -ier.",
              en: "*Than* needs the comparative, and the -y in *busy* changes to -ier."
            }
          },
          {
            id: "a2-comparatives-superlatives-008",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "choice",
            prompt: "Online prices are often lower ___ shop prices.",
            options: ["than", "that", "as", "of"],
            answers: ["than"],
            explanation: {
              pt: "Depois de um comparativo como *lower* usa-se *than*. *That* parece igual, mas significa \"que\" ou \"aquele\".",
              en: "After a comparative like *lower* we use *than*. *That* looks similar but has a different meaning."
            }
          },
          {
            id: "a2-comparatives-superlatives-009",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "order",
            tiles: ["who", "is", "the", "oldest", "person", "in", "your", "family"],
            end: "?",
            answers: ["Who is the oldest person in your family", "Who in your family is the oldest person"],
            explanation: {
              pt: "*The oldest* é o superlativo de *old*. Com grupos como a família usa-se *in*.",
              en: "*The oldest* is the superlative of *old*. We use *in* with groups like a family."
            }
          },
          {
            id: "a2-comparatives-superlatives-010",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "gap",
            prompt: "This is the ___ (bad) coffee in the city! I can't drink it.",
            answers: ["worst"],
            explanation: {
              pt: "*Bad* é irregular: *worse* para comparar dois, *the worst* para o pior de todos.",
              en: "*Bad* is irregular: *worse* to compare two, *the worst* for the lowest of all."
            }
          },
          {
            id: "a2-comparatives-superlatives-011",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "translate",
            prompt: "O meu irmão é mais alto do que eu.",
            answers: ["My brother is taller than me.", "My brother is taller than I am.", "My brother is taller than I."],
            explanation: {
              pt: "*Tall* é curto: *taller than*. No dia a dia diz-se *than me*.",
              en: "*Tall* is short: *taller than*. In everyday English we say *than me*."
            }
          },
          {
            id: "a2-comparatives-superlatives-012",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "choice",
            prompt: "Today is ___ than yesterday.",
            options: ["hoter", "more hot", "the hottest", "hotter"],
            answers: ["hotter"],
            explanation: {
              pt: "*Hot* termina em consoante + vogal + consoante, por isso dobra o t: *hotter*.",
              en: "*Hot* ends in consonant + vowel + consonant, so we double the t: *hotter*."
            }
          },
          {
            id: "a2-comparatives-superlatives-013",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "fix",
            prompt: "She is the better player in the world.",
            answers: ["She is the best player in the world.", "She's the best player in the world."],
            explanation: {
              pt: "Entre todos os jogadores do mundo, usamos o superlativo: *the best*. *Better* compara só dois.",
              en: "Among all the players in the world, we use the superlative: *the best*. *Better* compares only two."
            }
          },
          {
            id: "a2-comparatives-superlatives-014",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "gap",
            prompt: "The blue dress is ___ (beautiful) than the red one.",
            answers: ["more beautiful"],
            explanation: {
              pt: "*Beautiful* é um adjetivo longo, por isso o comparativo faz-se com *more*.",
              en: "*Beautiful* is a long adjective, so we make the comparative with *more*."
            }
          },
          {
            id: "a2-comparatives-superlatives-015",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "order",
            tiles: ["this", "is", "the", "cheapest", "hotel", "in", "the", "city"],
            end: ".",
            answers: ["This is the cheapest hotel in the city"],
            explanation: {
              pt: "*Cheap* é curto: *the cheapest*. Em inglês, o superlativo vem antes do nome.",
              en: "*Cheap* is short: *the cheapest*. The superlative goes before the noun."
            }
          },
          {
            id: "a2-comparatives-superlatives-016",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "choice",
            prompt: "Lucy's flat is ___ from the centre than mine.",
            options: ["furthest", "far", "further", "more far"],
            answers: ["further"],
            explanation: {
              pt: "*Than* pede o comparativo, e *far* é irregular: *further*.",
              en: "*Than* needs the comparative, and *far* is irregular: *further*."
            }
          },
          {
            id: "a2-comparatives-superlatives-017",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "fix",
            prompt: "My car is faster that yours.",
            answers: ["My car is faster than yours."],
            explanation: {
              pt: "Para comparar usa-se *than*, com n no fim. *That* é outra palavra.",
              en: "We use *than* to compare, with an n at the end. *That* is a different word."
            }
          },
          {
            id: "a2-comparatives-superlatives-018",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "gap",
            prompt: "Sunday is the ___ (quiet) day of the week here.",
            answers: ["quietest", "most quiet"],
            explanation: {
              pt: "*The* e *of the week* mostram que é o máximo do grupo: *the quietest*.",
              en: "*The* and *of the week* show it is number one in the group: *the quietest*."
            }
          },
          {
            id: "a2-comparatives-superlatives-019",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "translate",
            prompt: "Esta é a loja mais cara.",
            answers: ["This is the most expensive shop.", "This is the most expensive store."],
            explanation: {
              pt: "*Expensive* é longo: *the most expensive*. Vem antes do nome, ao contrário do português.",
              en: "*Expensive* is long: *the most expensive*. It goes before the noun."
            }
          },
          {
            id: "a2-comparatives-superlatives-020",
            level: "A2",
            area: "grammar",
            topic: "comparatives-superlatives",
            type: "choice",
            prompt: "Of the three shirts, I like this one ___.",
            options: ["gooder", "best", "better", "more good"],
            answers: ["best"],
            explanation: {
              pt: "Comparamos três coisas, por isso usamos o superlativo irregular: *best*.",
              en: "We are comparing three things, so we use the irregular superlative: *best*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "shopping",
        title: { pt: "Compras", en: "Shopping" },
        words: [
          {
            id: "a2-word-receipt",
            en: "receipt",
            pt: "recibo, talão",
            example: "Do you need a receipt?",
            examplePt: "Precisa de talão?"
          },
          {
            id: "a2-word-size",
            en: "size",
            pt: "tamanho",
            example: "What size do you take?",
            examplePt: "Que tamanho veste?"
          },
          {
            id: "a2-word-try-on",
            en: "try on",
            pt: "experimentar (roupa)",
            example: "Try on the jacket before you buy it.",
            examplePt: "Experimenta o casaco antes de o comprares."
          },
          {
            id: "a2-word-changing-room",
            en: "changing room",
            pt: "provador",
            example: "The changing rooms are next to the lift.",
            examplePt: "Os provadores ficam ao lado do elevador."
          },
          {
            id: "a2-word-discount",
            en: "discount",
            pt: "desconto",
            example: "Students get a small discount here.",
            examplePt: "Os estudantes têm um pequeno desconto aqui."
          },
          {
            id: "a2-word-the-sales",
            en: "the sales",
            pt: "os saldos",
            example: "I bought these boots in the sales.",
            examplePt: "Comprei estas botas nos saldos."
          },
          {
            id: "a2-word-pay-by-card",
            en: "pay by card",
            pt: "pagar com cartão",
            example: "Most people pay by card now.",
            examplePt: "A maioria das pessoas agora paga com cartão."
          },
          {
            id: "a2-word-take-back",
            en: "take back",
            pt: "devolver (a uma loja)",
            example: "She took the lamp back to the shop.",
            examplePt: "Ela devolveu o candeeiro à loja."
          },
          {
            id: "a2-word-queue",
            en: "queue",
            pt: "fila",
            example: "There's a long queue at the bakery.",
            examplePt: "Há uma fila grande na padaria."
          },
          {
            id: "a2-word-shop-assistant",
            en: "shop assistant",
            pt: "empregado de loja",
            example: "Ask a shop assistant for help.",
            examplePt: "Pede ajuda a um empregado da loja."
          }
        ],
        exercises: [
          {
            id: "a2-shopping-001",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "match",
            pairsLang: "pt",
            pairs: [["receipt", "talão"], ["queue", "fila"], ["discount", "desconto"], ["size", "tamanho"]],
            explanation: {
              pt: "*Receipt* é o papel da compra. Não confundas com *recipe*, que é uma receita de cozinha.",
              en: "A *receipt* shows what you paid. Don't confuse it with *recipe*, which tells you how to cook something."
            }
          },
          {
            id: "a2-shopping-002",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "choice",
            prompt: "Can I ___ these jeans on, please?",
            options: ["try", "prove", "taste", "test"],
            answers: ["try"],
            explanation: {
              pt: "Experimentar roupa é *try on*. *Taste* é provar comida.",
              en: "We *try on* clothes. We *taste* food."
            }
          },
          {
            id: "a2-shopping-003",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "gap",
            prompt: "The jeans don't fit me. I need a bigger ___.",
            hint: { pt: "Começa por s.", en: "It starts with s." },
            answers: ["size"],
            explanation: { pt: "O tamanho da roupa ou do calçado é *size*.", en: "*Size* tells you how big clothes or shoes are." }
          },
          {
            id: "a2-shopping-004",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "choice",
            prompt: "Excuse me, where are the ___? I want to try this on.",
            options: ["queues", "receipts", "discounts", "changing rooms"],
            answers: ["changing rooms"],
            explanation: {
              pt: "A roupa experimenta-se no provador: *changing room*.",
              en: "You try on clothes in a *changing room*."
            }
          },
          {
            id: "a2-shopping-005",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "order",
            tiles: ["can", "I", "pay", "for", "this", "by", "card"],
            end: "?",
            answers: ["Can I pay for this by card", "Can I pay by card for this"],
            explanation: {
              pt: "Diz-se *pay for* uma coisa e *pay by card*, sem artigo.",
              en: "We *pay for* something and *pay by card*, without an article."
            }
          },
          {
            id: "a2-shopping-006",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "fix",
            prompt: "How much costs this jacket?",
            answers: ["How much does this jacket cost?", "How much is this jacket?"],
            explanation: {
              pt: "*Cost* é um verbo normal, por isso a pergunta precisa de *does*: *How much does ... cost?*",
              en: "*Cost* is a normal verb, so the question needs *does*: *How much does ... cost?*"
            }
          },
          {
            id: "a2-shopping-007",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "gap",
            prompt: "Keep the ___. You need it if you want to take something back.",
            hint: { pt: "Começa por r.", en: "It starts with r." },
            answers: ["receipt"],
            explanation: {
              pt: "O *receipt* prova que pagaste. O p não se pronuncia.",
              en: "The *receipt* shows that you paid. We don't pronounce the p."
            }
          },
          {
            id: "a2-shopping-008",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["shop assistant", "a person who helps customers"],
              ["queue", "a line of people waiting"],
              ["the sales", "a time when shops sell things for less"],
              ["take back", "return something to a shop"]
            ],
            explanation: {
              pt: "Na Grã-Bretanha, uma fila de pessoas é *queue*. Nos Estados Unidos diz-se *line*.",
              en: "In Britain, people wait in a *queue*. In the United States, they say *line*."
            }
          },
          {
            id: "a2-shopping-009",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "choice",
            prompt: "There's a 20% ___ on all coats today.",
            options: ["size", "queue", "discount", "receipt"],
            answers: ["discount"],
            explanation: {
              pt: "Pagar menos 20% é ter um desconto: *a 20% discount*. Usa-se com *on*.",
              en: "If you pay 20% less, you get a *discount*. We use *on* after it."
            }
          },
          {
            id: "a2-shopping-010",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "translate",
            prompt: "Posso pagar com cartão?",
            answers: [
              "Can I pay by card?",
              "Can I pay by credit card?",
              "Can I pay with a card?",
              "Can I pay with card?",
              "Can I pay with my card?",
              "Could I pay by card?",
              "Could I pay by credit card?",
              "Could I pay with a card?",
              "Could I pay with card?",
              "Could I pay with my card?",
              "May I pay by card?",
              "May I pay by credit card?",
              "May I pay with a card?",
              "May I pay with card?",
              "May I pay with my card?"
            ],
            explanation: {
              pt: "O mais natural é *by card*. Para dinheiro diz-se *in cash*.",
              en: "The most natural phrase is *by card*. For notes and coins we say *in cash*."
            }
          },
          {
            id: "a2-shopping-011",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "gap",
            prompt: "There were twenty people in the ___, so we waited a long time to pay.",
            hint: { pt: "Começa por q.", en: "It starts with q." },
            answers: ["queue"],
            explanation: {
              pt: "*Queue* é a fila. Pronuncia-se como a letra Q.",
              en: "A *queue* is a line of people. It sounds like the letter Q."
            }
          },
          {
            id: "a2-shopping-012",
            level: "A2",
            area: "vocabulary",
            topic: "shopping",
            type: "choice",
            prompt: "These shoes are too small. I'm going to ___ them back to the shop.",
            options: ["buy", "take", "try", "pay"],
            answers: ["take"],
            explanation: {
              pt: "Devolver algo a uma loja é *take back*. O objeto pode ficar no meio: *take them back*.",
              en: "To return something to a shop is *take back*. The object can go in the middle: *take them back*."
            }
          }
        ]
      }
    },
    {
      id: "a2-4",
      title: { pt: "Planos e decisões", en: "Plans and decisions" },
      grammar: {
        topic: "future",
        title: {
          pt: "Futuro: going to, will, shall e present continuous",
          en: "Future: going to, will, shall and present continuous"
        },
        lesson: {
          points: [
            {
              pt: "Usa *am / is / are going to* + verbo para planos já pensados e para o que se vê que vai acontecer: *I'm going to see a film*, *Look! It's going to rain*.",
              en: "Use *am / is / are going to* + verb for plans you already have and for things you can see will happen: *I'm going to see a film*, *Look! It's going to rain*."
            },
            {
              pt: "Usa *will* + verbo para decisões tomadas agora, ofertas, promessas e opiniões sobre o futuro: *I'll help you*, *I think it will be good*. A negativa é *won't*. Nunca leva *to*.",
              en: "Use *will* + verb for decisions you make now, offers, promises and opinions about the future: *I'll help you*, *I think it will be good*. The negative is *won't*. Never add *to*."
            },
            {
              pt: "Para algo já combinado, também se usa o present continuous: *We're meeting at six*. Para sugerir ou oferecer, usa *Shall I* ou *Shall we*: *Shall we go?*",
              en: "For things already arranged, we also use the present continuous: *We're meeting at six*. To suggest or offer, use *Shall I* or *Shall we*: *Shall we go?*"
            }
          ],
          examples: [
            {
              en: "I'm going to learn the guitar.",
              pt: "Vou aprender guitarra.",
              note: { pt: "Um plano já pensado.", en: "A plan already made." }
            },
            {
              en: "The bag is heavy. I'll carry it.",
              pt: "O saco é pesado. Eu levo-o.",
              note: { pt: "Uma decisão tomada agora. Em português usamos o presente.", en: "A decision made now." }
            },
            {
              en: "We're having dinner with Yuki on Friday.",
              pt: "Vamos jantar com a Yuki na sexta-feira.",
              note: { pt: "Já está combinado.", en: "It is already arranged." }
            },
            {
              en: "Shall we watch something?",
              pt: "Vamos ver alguma coisa?",
              note: { pt: "Uma sugestão.", en: "A suggestion." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-future-001",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "choice",
            prompt: "\"What are your plans for Saturday?\" \"I ___ a film with Ana.\"",
            options: ["am going to see", "will to see", "go see", "going to see"],
            answers: ["am going to see"],
            explanation: {
              pt: "É um plano já pensado, por isso usamos *going to*, sempre com *am, is* ou *are*.",
              en: "It is a plan already made, so we use *going to*, always with *am, is* or *are*."
            }
          },
          {
            id: "a2-future-002",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "gap",
            prompt: "\"The phone's ringing.\" \"OK, I ___ (answer) it!\"",
            answers: ["will answer", "'ll answer", "I'll answer", "I will answer"],
            explanation: {
              pt: "A pessoa decide neste momento, por isso usa *will*: *I'll answer it*.",
              en: "The person decides at this moment, so they use *will*: *I'll answer it*."
            }
          },
          {
            id: "a2-future-003",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "order",
            tiles: ["are", "you", "going", "to", "watch", "the", "match", "tonight"],
            end: "?",
            answers: ["Are you going to watch the match tonight"],
            explanation: {
              pt: "Na pergunta, *are* passa para antes de *you*: *Are you going to* + verbo.",
              en: "In the question, *are* goes before *you*: *Are you going to* + verb."
            }
          },
          {
            id: "a2-future-004",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "choice",
            prompt: "Look at that queue! We ___ for hours.",
            options: ["wait", "waited", "will waiting", "are going to wait"],
            answers: ["are going to wait"],
            explanation: {
              pt: "Vemos a fila e percebemos o que vai acontecer. Com provas à vista usa-se *going to*.",
              en: "We can see the queue, so we know what will happen. With evidence we use *going to*."
            }
          },
          {
            id: "a2-future-005",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "gap",
            prompt: "My parents ___ (not / be) going to watch the series because they hate horror.",
            answers: ["aren't", "are not"],
            explanation: {
              pt: "A negativa de *going to* faz-se com o verbo *be*: *aren't going to*.",
              en: "We make the negative of *going to* with the verb *be*: *aren't going to*."
            }
          },
          {
            id: "a2-future-006",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "fix",
            prompt: "I going to visit the new gallery tomorrow.",
            answers: ["I'm going to visit the new gallery tomorrow.", "I am going to visit the new gallery tomorrow."],
            explanation: {
              pt: "Falta o verbo *be*. É sempre *am, is* ou *are* + *going to*.",
              en: "The verb *be* is missing. It is always *am, is* or *are* + *going to*."
            }
          },
          {
            id: "a2-future-007",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "choice",
            prompt: "\"I'm thirsty.\" \"I ___ you some water.\"",
            options: ["get", "got", "will get", "am getting"],
            answers: ["will get"],
            explanation: {
              pt: "É uma oferta feita neste momento, por isso usa-se *will*. Não era um plano.",
              en: "It is an offer made at this moment, so we use *will*. It wasn't a plan."
            }
          },
          {
            id: "a2-future-008",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "gap",
            prompt: "I promise I ___ (not / tell) anyone the end of the film.",
            answers: ["won't tell", "will not tell"],
            explanation: {
              pt: "As promessas fazem-se com *will*. A negativa curta é *won't*.",
              en: "We make promises with *will*. The short negative is *won't*."
            }
          },
          {
            id: "a2-future-009",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "order",
            tiles: ["I", "think", "our", "team", "will", "win", "the", "cup"],
            end: ".",
            answers: ["I think our team will win the cup"],
            explanation: {
              pt: "Depois de *I think*, uma opinião sobre o futuro leva *will* + verbo, sem *to*.",
              en: "After *I think*, an opinion about the future takes *will* + verb, without *to*."
            }
          },
          {
            id: "a2-future-010",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "choice",
            prompt: "\"___ we go to the cinema tonight?\" \"Good idea!\"",
            options: ["Have", "Shall", "Did", "Are"],
            answers: ["Shall"],
            explanation: {
              pt: "*Shall we* serve para sugerir algo a fazer em conjunto.",
              en: "We use *Shall we* to suggest doing something together."
            }
          },
          {
            id: "a2-future-011",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "translate",
            prompt: "Vou ver um filme amanhã.",
            answers: [
              "I'm going to watch a film tomorrow.",
              "I'm going to watch a movie tomorrow.",
              "I'm going to see a film tomorrow.",
              "I'm going to see a movie tomorrow.",
              "I'm watching a film tomorrow.",
              "I'm watching a movie tomorrow.",
              "I'm seeing a film tomorrow.",
              "I'm seeing a movie tomorrow.",
              "I'll watch a film tomorrow.",
              "I'll watch a movie tomorrow.",
              "I'll see a film tomorrow.",
              "I'll see a movie tomorrow.",
              "Tomorrow, I'm going to watch a film.",
              "Tomorrow, I'm going to watch a movie.",
              "Tomorrow, I'm going to see a film.",
              "Tomorrow, I'm going to see a movie.",
              "I am going to watch a film tomorrow.",
              "I am going to watch a movie tomorrow.",
              "I am going to see a film tomorrow.",
              "I am going to see a movie tomorrow.",
              "I am watching a film tomorrow.",
              "I am watching a movie tomorrow.",
              "I am seeing a film tomorrow.",
              "I am seeing a movie tomorrow.",
              "I will watch a film tomorrow.",
              "I will watch a movie tomorrow.",
              "I will see a film tomorrow.",
              "I will see a movie tomorrow.",
              "Tomorrow, I am going to watch a film.",
              "Tomorrow I'm going to watch a film.",
              "Tomorrow, I am going to watch a movie.",
              "Tomorrow I'm going to watch a movie.",
              "Tomorrow, I am going to see a film.",
              "Tomorrow I'm going to see a film.",
              "Tomorrow, I am going to see a movie.",
              "Tomorrow I'm going to see a movie.",
              "Tomorrow I am going to watch a film.",
              "Tomorrow I am going to watch a movie.",
              "Tomorrow I am going to see a film.",
              "Tomorrow I am going to see a movie."
            ],
            explanation: {
              pt: "\"Vou ver\" é um plano: *I'm going to watch*. Não se diz *I go to see*.",
              en: "This is a plan, so we say *I'm going to watch*, not *I go to see*."
            }
          },
          {
            id: "a2-future-012",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "gap",
            prompt: "Be careful! That ladder isn't safe. You ___ (fall)!",
            answers: [
              "are going to fall",
              "'re going to fall",
              "will fall",
              "'ll fall",
              "you're going to fall",
              "you'll fall",
              "you are going to fall",
              "you will fall"
            ],
            explanation: {
              pt: "Vemos o perigo, por isso o mais natural é *going to*: *You're going to fall!*",
              en: "We can see the danger, so *going to* is the most natural: *You're going to fall!*"
            }
          },
          {
            id: "a2-future-013",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "fix",
            prompt: "She will to call you after the show.",
            answers: ["She will call you after the show.", "She'll call you after the show."],
            explanation: {
              pt: "Depois de *will* o verbo fica simples, sem *to*: *will call*.",
              en: "After *will* we use the base verb, without *to*: *will call*."
            }
          },
          {
            id: "a2-future-014",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "choice",
            prompt: "I think people ___ more films at home in the future.",
            options: ["will watch", "going to watch", "watching", "will to watch"],
            answers: ["will watch"],
            explanation: {
              pt: "É uma opinião sobre o futuro, com *I think*: *will* + verbo sem *to*.",
              en: "It is an opinion about the future, with *I think*: *will* + verb without *to*."
            }
          },
          {
            id: "a2-future-015",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "order",
            tiles: ["what", "time", "are", "we", "meeting", "tomorrow"],
            end: "?",
            answers: ["What time are we meeting tomorrow", "What time tomorrow are we meeting"],
            explanation: {
              pt: "O encontro já está combinado, por isso usa-se o present continuous. *Are* vem antes de *we*.",
              en: "The meeting is already arranged, so we use the present continuous. *Are* goes before *we*."
            }
          },
          {
            id: "a2-future-016",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "gap",
            prompt: "What ___ (you / do) next weekend? Do you have any plans?",
            answers: ["are you doing", "are you going to do"],
            explanation: {
              pt: "Perguntamos por planos já feitos: *are you doing* ou *are you going to do*.",
              en: "We are asking about plans already made: *are you doing* or *are you going to do*."
            }
          },
          {
            id: "a2-future-017",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "fix",
            prompt: "Do you going to the concert on Friday?",
            answers: ["Are you going to the concert on Friday?"],
            explanation: {
              pt: "Com o verbo em -ing, a pergunta faz-se com *are*, e não com *do*.",
              en: "With an -ing verb, we make the question with *are*, not *do*."
            }
          },
          {
            id: "a2-future-018",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "choice",
            prompt: "I can't come on Friday. I ___ my grandmother in hospital. It's all arranged.",
            options: ["visit", "will visiting", "visited", "am visiting"],
            answers: ["am visiting"],
            explanation: {
              pt: "Já está tudo combinado, por isso usa-se o present continuous com sentido de futuro.",
              en: "It is all arranged, so we use the present continuous with a future meaning."
            }
          },
          {
            id: "a2-future-019",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "translate",
            prompt: "Acho que vai chover.",
            answers: [
              "I think that it's going to rain.",
              "I think it's going to rain.",
              "I think that it will rain.",
              "I think it will rain.",
              "I think that it is going to rain.",
              "I think it is going to rain.",
              "I think that it'll rain.",
              "I think it'll rain."
            ],
            explanation: {
              pt: "Em inglês é preciso o sujeito *it*: *it's going to rain* ou *it will rain*.",
              en: "English needs the subject *it*: *it's going to rain* or *it will rain*."
            }
          },
          {
            id: "a2-future-020",
            level: "A2",
            area: "grammar",
            topic: "future",
            type: "gap",
            prompt: "\"We don't have any milk.\" \"Don't worry, I ___ (buy) some.\"",
            answers: ["will buy", "'ll buy", "I'll buy", "I will buy"],
            explanation: {
              pt: "A pessoa só decide ao ouvir que não há leite. Decisões do momento usam *will*.",
              en: "The person decides when they hear there is no milk. Decisions made now use *will*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "entertainment-media",
        title: { pt: "Entretenimento e media", en: "Entertainment and media" },
        words: [
          {
            id: "a2-word-audience",
            en: "audience",
            pt: "público",
            example: "The audience laughed a lot.",
            examplePt: "O público riu-se muito."
          },
          {
            id: "a2-word-stage",
            en: "stage",
            pt: "palco",
            example: "The singer walked onto the stage.",
            examplePt: "A cantora subiu ao palco."
          },
          {
            id: "a2-word-screen",
            en: "screen",
            pt: "ecrã",
            example: "This laptop has a small screen.",
            examplePt: "Este portátil tem um ecrã pequeno."
          },
          {
            id: "a2-word-series",
            en: "series",
            pt: "série",
            example: "It's a series about a hospital.",
            examplePt: "É uma série sobre um hospital."
          },
          {
            id: "a2-word-the-news",
            en: "the news",
            pt: "as notícias",
            example: "The news is on at eight.",
            examplePt: "As notícias dão às oito."
          },
          {
            id: "a2-word-exhibition",
            en: "exhibition",
            pt: "exposição",
            example: "There's an exhibition of old cameras.",
            examplePt: "Há uma exposição de câmaras antigas."
          },
          {
            id: "a2-word-main-character",
            en: "main character",
            pt: "personagem principal",
            example: "The main character is a young doctor.",
            examplePt: "A personagem principal é uma médica jovem."
          },
          {
            id: "a2-word-review",
            en: "review",
            pt: "crítica (de um filme, livro...)",
            example: "The book got very good reviews.",
            examplePt: "O livro teve críticas muito boas."
          },
          {
            id: "a2-word-play",
            en: "play",
            pt: "peça de teatro",
            example: "Our school is doing a play in June.",
            examplePt: "A nossa escola vai fazer uma peça em junho."
          },
          {
            id: "a2-word-be-on",
            en: "be on",
            pt: "estar a dar, estar em cena",
            example: "What's on at the cinema this week?",
            examplePt: "O que está no cinema esta semana?"
          }
        ],
        exercises: [
          {
            id: "a2-entertainment-media-001",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "match",
            pairsLang: "pt",
            pairs: [["stage", "palco"], ["screen", "ecrã"], ["exhibition", "exposição"], ["audience", "público"]],
            explanation: {
              pt: "*Audience* é o público que assiste. *Stage* é o palco, e não um estágio.",
              en: "The *audience* watches the show, and the actors are on the *stage*."
            }
          },
          {
            id: "a2-entertainment-media-002",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "choice",
            prompt: "The ___ clapped for five minutes at the end of the concert.",
            options: ["screen", "review", "audience", "stage"],
            answers: ["audience"],
            explanation: {
              pt: "Quem bate palmas é o público: *the audience*.",
              en: "The people who watch and clap are the *audience*."
            }
          },
          {
            id: "a2-entertainment-media-003",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "choice",
            prompt: "The news ___ on at eight every evening.",
            options: ["were", "is", "are", "be"],
            answers: ["is"],
            explanation: {
              pt: "*News* termina em -s, mas é singular em inglês: *the news is*.",
              en: "*News* ends in -s, but it is singular: *the news is*."
            }
          },
          {
            id: "a2-entertainment-media-004",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "gap",
            prompt: "I read a good ___ of the film online, so now I want to see it.",
            hint: { pt: "Começa por r.", en: "It starts with r." },
            answers: ["review"],
            explanation: {
              pt: "*Review* é a crítica que diz se um filme é bom. *Critic* é a pessoa que a escreve.",
              en: "A *review* says if a film is good. The person who writes it is a *critic*."
            }
          },
          {
            id: "a2-entertainment-media-005",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "order",
            tiles: ["what", "is", "on", "TV", "tonight"],
            end: "?",
            answers: ["What is on TV tonight"],
            explanation: {
              pt: "*What's on?* pergunta o que está a dar. Diz-se *on TV*, sem artigo.",
              en: "*What's on?* asks which programmes you can watch. We say *on TV*, without an article."
            }
          },
          {
            id: "a2-entertainment-media-006",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "fix",
            prompt: "I saw an interesting film in the TV last night.",
            answers: [
              "I saw an interesting film on TV last night.",
              "I saw an interesting film on the TV last night.",
              "I saw an interesting film on television last night.",
              "I saw an interesting film on the television last night."
            ],
            explanation: {
              pt: "\"Na televisão\" é *on TV*. A preposição é *on*, e não *in*.",
              en: "The correct preposition is *on*: *on TV*."
            }
          },
          {
            id: "a2-entertainment-media-007",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "gap",
            prompt: "Hamlet is a famous ___ by Shakespeare. I saw it at the theatre.",
            hint: { pt: "Começa por p.", en: "It starts with p." },
            answers: ["play"],
            explanation: {
              pt: "Uma peça de teatro é *a play*. É a mesma palavra que \"jogar\" ou \"tocar\", mas aqui é um nome.",
              en: "A story for the theatre is a *play*. Here the word is a noun."
            }
          },
          {
            id: "a2-entertainment-media-008",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["main character", "the most important person in a story"],
              ["series", "a story in several parts on TV"],
              ["review", "an article that says if a film is good"],
              ["play", "a story that actors perform in a theatre"]
            ],
            explanation: {
              pt: "*Series* é igual no singular e no plural: *a series, two series*.",
              en: "*Series* is the same in the singular and plural: *a series, two series*."
            }
          },
          {
            id: "a2-entertainment-media-009",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "choice",
            prompt: "The new ___ at the museum has photos of London in the 1960s.",
            options: ["exhibition", "stage", "audience", "play"],
            answers: ["exhibition"],
            explanation: {
              pt: "Num museu há exposições: *exhibition*. O h não se pronuncia.",
              en: "Museums have *exhibitions*. We don't pronounce the h."
            }
          },
          {
            id: "a2-entertainment-media-010",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "translate",
            prompt: "Este filme é sobre uma família.",
            answers: ["This film is about a family.", "This movie is about a family."],
            explanation: {
              pt: "\"Sobre\" um tema é *about*. *On* ou *over* não servem aqui.",
              en: "We use *about* for the subject of a film or book."
            }
          },
          {
            id: "a2-entertainment-media-011",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "gap",
            prompt: "The actors came back on ___ at the end of the show, and everyone clapped.",
            hint: { pt: "Começa por st.", en: "It starts with st." },
            answers: ["stage"],
            explanation: {
              pt: "*On stage* é \"em palco\", sem artigo.",
              en: "*On stage* means in front of the audience. We don't use an article."
            }
          },
          {
            id: "a2-entertainment-media-012",
            level: "A2",
            area: "vocabulary",
            topic: "entertainment-media",
            type: "choice",
            prompt: "Do you ___ a lot of films at home?",
            options: ["look", "assist", "attend", "watch"],
            answers: ["watch"],
            explanation: {
              pt: "Ver filmes ou televisão é *watch*. *Assist* é um falso amigo: significa \"ajudar\".",
              en: "We *watch* films and TV. *Assist* means help, so it doesn't work here."
            }
          }
        ]
      }
    },
    {
      id: "a2-5",
      title: { pt: "Experiências e novidades", en: "Experiences and news" },
      grammar: {
        topic: "present-perfect",
        title: { pt: "Present perfect", en: "Present perfect" },
        lesson: {
          points: [
            {
              pt: "O present perfect faz-se com *have / has* + particípio passado: *I have eaten*, *she has eaten*. Usa-se para experiências, sem dizer quando: *Have you ever been to Rome? I've never been there*.",
              en: "We make the present perfect with *have / has* + past participle: *I have eaten*, *she has eaten*. Use it for experiences, without saying when: *Have you ever been to Rome? I've never been there*."
            },
            {
              pt: "*Just* é \"acabar de\": *I've just eaten*. *Already* é \"já\" e vem antes do particípio. *Yet* vem no fim das perguntas (\"já\") e das negativas (\"ainda não\").",
              en: "*Just* means a very short time ago: *I've just eaten*. *Already* goes before the participle. *Yet* goes at the end of questions and negatives."
            },
            {
              pt: "Para algo que começou no passado e continua, o português usa o presente, mas o inglês não: \"Vivo aqui há dois anos\" é *I have lived here for two years*. Usa *for* com a duração e *since* com o início.",
              en: "Use it for things that started in the past and continue now: *I have lived here for two years*. Use *for* with a length of time and *since* with the starting point."
            }
          ],
          examples: [
            {
              en: "Have you ever eaten snails?",
              pt: "Já alguma vez comeste caracóis?",
              note: { pt: "Uma experiência, sem dizer quando.", en: "An experience, without saying when." }
            },
            {
              en: "He hasn't called yet.",
              pt: "Ele ainda não ligou.",
              note: { pt: "*Yet* vem no fim.", en: "*Yet* goes at the end." }
            },
            {
              en: "We've known Lars for ten years.",
              pt: "Conhecemos o Lars há dez anos.",
              note: {
                pt: "Continua verdade. Não se diz *we know him for*.",
                en: "It is still true. We don't say *we know him for*."
              }
            },
            {
              en: "She has worked here since March.",
              pt: "Ela trabalha aqui desde março.",
              note: { pt: "*Since* + o momento em que começou.", en: "*Since* + the starting point." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-present-perfect-001",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "choice",
            prompt: "___ you ever eaten Thai food?",
            options: ["Do", "Are", "Have", "Did"],
            answers: ["Have"],
            explanation: {
              pt: "*Eaten* é um particípio, por isso precisa de *have*. *Ever* pergunta por experiências.",
              en: "*Eaten* is a participle, so it needs *have*. *Ever* asks about experiences."
            }
          },
          {
            id: "a2-present-perfect-002",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "gap",
            prompt: "I ___ (never / try) this cheese before.",
            answers: ["have never tried", "'ve never tried", "I've never tried", "I have never tried"],
            explanation: {
              pt: "É uma experiência até agora: *have* + *never* + particípio. *Never* fica no meio.",
              en: "It is an experience up to now: *have* + *never* + participle. *Never* goes in the middle."
            }
          },
          {
            id: "a2-present-perfect-003",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "choice",
            prompt: "We have lived here ___ 2015.",
            options: ["ago", "since", "for", "from"],
            answers: ["since"],
            explanation: {
              pt: "2015 é o momento em que começou, por isso usa-se *since*.",
              en: "2015 is the starting point, so we use *since*."
            }
          },
          {
            id: "a2-present-perfect-004",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "order",
            tiles: ["she", "has", "just", "made", "a", "cake"],
            end: ".",
            answers: ["She has just made a cake"],
            explanation: {
              pt: "*Just* fica entre *has* e o particípio: ela acabou de fazer o bolo.",
              en: "*Just* goes between *has* and the participle: she made it a moment ago."
            }
          },
          {
            id: "a2-present-perfect-005",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "gap",
            prompt: "Dan ___ (not / finish) his soup yet.",
            answers: ["hasn't finished", "has not finished"],
            explanation: {
              pt: "*Yet* numa negativa é \"ainda não\". Com *Dan* (= *he*) usa-se *hasn't*.",
              en: "*Yet* in a negative means up to now. With *Dan* (= *he*) we use *hasn't*."
            }
          },
          {
            id: "a2-present-perfect-006",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "fix",
            prompt: "I have seen that film yesterday.",
            answers: ["I saw that film yesterday.", "I have seen that film."],
            explanation: {
              pt: "*Yesterday* é um momento terminado, por isso pede o past simple: *I saw*.",
              en: "*Yesterday* is a finished time, so it needs the past simple: *I saw*."
            }
          },
          {
            id: "a2-present-perfect-007",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "choice",
            prompt: "Don't cook. I have ___ ordered a pizza.",
            options: ["already", "yet", "ever", "ago"],
            answers: ["already"],
            explanation: {
              pt: "*Already* mostra que a pizza está pedida antes do esperado. *Yet* só viria no fim, em perguntas e negativas.",
              en: "*Already* shows it is done sooner than expected. *Yet* goes at the end, in questions and negatives."
            }
          },
          {
            id: "a2-present-perfect-008",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "gap",
            prompt: "They have known each other ___ ten years.",
            hint: { pt: "Escolhe entre for e since.", en: "Choose for or since." },
            answers: ["for"],
            explanation: {
              pt: "*Ten years* é uma duração, por isso usa-se *for*. Com o ano em que começou seria *since*.",
              en: "*Ten years* is a length of time, so we use *for*. With a starting point we use *since*."
            }
          },
          {
            id: "a2-present-perfect-009",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "choice",
            prompt: "My sister has ___ to Japan twice.",
            options: ["gone", "went", "be", "been"],
            answers: ["been"],
            explanation: {
              pt: "Ela foi e voltou, duas vezes: *been to*. *Gone to* diz que a pessoa ainda lá está.",
              en: "She went and came back, twice: *been to*. *Gone to* means the person is still there."
            }
          },
          {
            id: "a2-present-perfect-010",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "order",
            tiles: ["have", "you", "finished", "your", "homework", "yet"],
            end: "?",
            answers: ["Have you finished your homework yet"],
            explanation: {
              pt: "Nas perguntas, *have* vem antes da pessoa e *yet* fica no fim.",
              en: "In questions, *have* goes before the person and *yet* goes at the end."
            }
          },
          {
            id: "a2-present-perfect-011",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "translate",
            prompt: "Nunca estive em Londres.",
            answers: [
              "I have never been to London.",
              "I have never been in London.",
              "I've never been to London.",
              "I've never been in London."
            ],
            explanation: {
              pt: "É uma experiência de vida: *I have never been*. O mais natural é *been to*.",
              en: "It is a life experience: *I have never been*. The most natural form is *been to*."
            }
          },
          {
            id: "a2-present-perfect-012",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "fix",
            prompt: "I live here since 2020.",
            answers: [
              "I have lived here since 2020.",
              "I've lived here since 2020.",
              "I have been living here since 2020.",
              "I've been living here since 2020."
            ],
            explanation: {
              pt: "Começou em 2020 e continua. O português usa o presente, mas o inglês usa *have lived*.",
              en: "It started in 2020 and continues now, so we use *have lived*, not the present simple."
            }
          },
          {
            id: "a2-present-perfect-013",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "gap",
            prompt: "\"Where's Rita?\" \"She ___ (just / go) out.\"",
            answers: ["has just gone", "'s just gone", "she's just gone", "she has just gone", "just went"],
            explanation: {
              pt: "Ela acabou de sair: *has* + *just* + particípio. O particípio de *go* é *gone*.",
              en: "She left a moment ago: *has* + *just* + participle. The participle of *go* is *gone*."
            }
          },
          {
            id: "a2-present-perfect-014",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "choice",
            prompt: "Have you washed the dishes ___?",
            options: ["never", "since", "yet", "ever"],
            answers: ["yet"],
            explanation: {
              pt: "Para perguntar se algo já está feito, usa-se *yet* no fim.",
              en: "To ask if something is done, we use *yet* at the end."
            }
          },
          {
            id: "a2-present-perfect-015",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "gap",
            prompt: "How long ___ (you / have) this phone?",
            answers: ["have you had"],
            explanation: {
              pt: "\"Há quanto tempo tens\" fala de algo que continua, por isso usa o present perfect: *have you had*.",
              en: "*How long* asks about something that continues now, so we use the present perfect: *have you had*."
            }
          },
          {
            id: "a2-present-perfect-016",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "order",
            tiles: ["we", "have", "never", "eaten", "in", "this", "restaurant"],
            end: ".",
            answers: ["We have never eaten in this restaurant"],
            explanation: {
              pt: "*Never* fica entre *have* e o particípio *eaten*.",
              en: "*Never* goes between *have* and the participle *eaten*."
            }
          },
          {
            id: "a2-present-perfect-017",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "fix",
            prompt: "He has went to the supermarket.",
            answers: [
              "He has gone to the supermarket.",
              "He's gone to the supermarket.",
              "He has been to the supermarket.",
              "He went to the supermarket."
            ],
            explanation: {
              pt: "Depois de *has* vem o particípio, *gone*. *Went* é o past simple e usa-se sozinho.",
              en: "After *has* we need the participle, *gone*. *Went* is the past simple and stands alone."
            }
          },
          {
            id: "a2-present-perfect-018",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "choice",
            prompt: "I've worked in this café ___ three months.",
            options: ["ago", "for", "since", "during"],
            answers: ["for"],
            explanation: {
              pt: "*Three months* é uma duração: *for*. *During* usa-se com um período ou acontecimento, como *during the summer*.",
              en: "*Three months* is a length of time: *for*. We use *during* with a period or event, like *during the summer*."
            }
          },
          {
            id: "a2-present-perfect-019",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "translate",
            prompt: "Ela acabou de chegar.",
            answers: ["She has just arrived.", "She's just arrived.", "She just arrived."],
            explanation: {
              pt: "\"Acabar de\" traduz-se com *just*: *She has just arrived*.",
              en: "For something that happened a moment ago we use *just*: *She has just arrived*."
            }
          },
          {
            id: "a2-present-perfect-020",
            level: "A2",
            area: "grammar",
            topic: "present-perfect",
            type: "gap",
            prompt: "Have you ever ___ (drink) green tea?",
            answers: ["drunk"],
            explanation: {
              pt: "Depois de *have* vem o particípio. *Drink* é irregular: *drink, drank, drunk*.",
              en: "After *have* we need the participle. *Drink* is irregular: *drink, drank, drunk*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "food-drink",
        title: { pt: "Comida e bebida", en: "Food and drink" },
        words: [
          {
            id: "a2-word-menu",
            en: "menu",
            pt: "ementa",
            example: "Is there a children's menu?",
            examplePt: "Há uma ementa para crianças?"
          },
          {
            id: "a2-word-bill",
            en: "bill",
            pt: "conta (para pagar)",
            example: "Let's ask for the bill.",
            examplePt: "Vamos pedir a conta."
          },
          {
            id: "a2-word-starter",
            en: "starter",
            pt: "entrada (prato)",
            example: "I'll have the soup as a starter.",
            examplePt: "Quero a sopa como entrada."
          },
          {
            id: "a2-word-main-course",
            en: "main course",
            pt: "prato principal",
            example: "The main course was fish with rice.",
            examplePt: "O prato principal era peixe com arroz."
          },
          {
            id: "a2-word-dessert",
            en: "dessert",
            pt: "sobremesa",
            example: "I'm too full for dessert.",
            examplePt: "Estou demasiado cheio para a sobremesa."
          },
          {
            id: "a2-word-order",
            en: "order",
            pt: "pedir (num restaurante)",
            example: "Have you ordered yet?",
            examplePt: "Já pediram?"
          },
          {
            id: "a2-word-waiter",
            en: "waiter",
            pt: "empregado de mesa",
            example: "The waiter forgot our drinks.",
            examplePt: "O empregado esqueceu-se das nossas bebidas."
          },
          {
            id: "a2-word-book-a-table",
            en: "book a table",
            pt: "reservar uma mesa",
            example: "I booked a table for seven o'clock.",
            examplePt: "Reservei uma mesa para as sete."
          },
          {
            id: "a2-word-spicy",
            en: "spicy",
            pt: "picante",
            example: "Is this sauce spicy?",
            examplePt: "Este molho é picante?"
          },
          {
            id: "a2-word-recipe",
            en: "recipe",
            pt: "receita (de cozinha)",
            example: "It's an easy recipe with eggs.",
            examplePt: "É uma receita fácil com ovos."
          }
        ],
        exercises: [
          {
            id: "a2-food-drink-001",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "match",
            pairsLang: "pt",
            pairs: [["starter", "entrada"], ["dessert", "sobremesa"], ["bill", "conta"], ["recipe", "receita"]],
            explanation: {
              pt: "*Starter* é a entrada de uma refeição. A entrada de um edifício é *entrance*.",
              en: "A *starter* is the first part of a meal. A *recipe* tells you how to cook something."
            }
          },
          {
            id: "a2-food-drink-002",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "choice",
            prompt: "Could we have the ___, please? We're ready to pay.",
            options: ["bill", "menu", "recipe", "waiter"],
            answers: ["bill"],
            explanation: {
              pt: "Para pagar, pede-se a conta: *the bill*. Nos Estados Unidos diz-se *the check*.",
              en: "When you want to pay, you ask for the *bill*. In the United States, people say *check*."
            }
          },
          {
            id: "a2-food-drink-003",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "gap",
            prompt: "This curry is very ___! My mouth is hot and I need some water.",
            hint: { pt: "Começa por sp.", en: "It starts with sp." },
            answers: ["spicy"],
            explanation: {
              pt: "Comida picante é *spicy*. *Hot* também pode ter este sentido.",
              en: "Food that burns your mouth is *spicy*. *Hot* can also have this meaning."
            }
          },
          {
            id: "a2-food-drink-004",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "choice",
            prompt: "\"Are you ready to ___?\" \"Yes, I'd like the fish, please.\"",
            options: ["ask", "book", "serve", "order"],
            answers: ["order"],
            explanation: {
              pt: "Fazer o pedido num restaurante é *order*. *Ask* precisaria de *for*: *ask for the fish*.",
              en: "To say what you want in a restaurant is *order*. *Ask* would need *for*: *ask for the fish*."
            }
          },
          {
            id: "a2-food-drink-005",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "order",
            tiles: ["I", "would", "like", "to", "book", "a", "table", "for", "four"],
            end: ".",
            answers: ["I would like to book a table for four"],
            explanation: {
              pt: "*I would like to* + verbo é uma forma educada de pedir. *Book a table* é reservar mesa.",
              en: "*I would like to* + verb is a polite way to ask. *Book a table* means reserve one."
            }
          },
          {
            id: "a2-food-drink-006",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "fix",
            prompt: "Could I have a glass water, please?",
            answers: ["Could I have a glass of water, please?", "Could I have a glass of water please?"],
            explanation: {
              pt: "Entre a quantidade e o líquido é preciso *of*: *a glass of water, a cup of tea*.",
              en: "We need *of* between the container and the drink: *a glass of water, a cup of tea*."
            }
          },
          {
            id: "a2-food-drink-007",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "gap",
            prompt: "My grandmother gave me her ___ for chocolate cake.",
            hint: { pt: "Começa por r.", en: "It starts with r." },
            answers: ["recipe"],
            explanation: {
              pt: "A receita de cozinha é *recipe*. O talão de compra é *receipt*.",
              en: "A *recipe* tells you how to cook something. A *receipt* shows what you paid."
            }
          },
          {
            id: "a2-food-drink-008",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["waiter", "the person who brings your food"],
              ["starter", "a small dish before the main course"],
              ["order", "ask for food in a restaurant"],
              ["menu", "a list of the food you can choose"]
            ],
            explanation: {
              pt: "*Waiter* é um homem; uma mulher é *waitress*. *Server* serve para ambos.",
              en: "A *waiter* is a man and a *waitress* is a woman. *Server* works for both."
            }
          },
          {
            id: "a2-food-drink-009",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "choice",
            prompt: "For ___, I had apple pie and ice cream.",
            options: ["starter", "main course", "dessert", "desert"],
            answers: ["dessert"],
            explanation: {
              pt: "A sobremesa é *dessert*, com dois s. *Desert*, com um s, é um deserto.",
              en: "The sweet food after a meal is *dessert*, with two s's. A *desert* is a hot, dry place."
            }
          },
          {
            id: "a2-food-drink-010",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "translate",
            prompt: "A conta, por favor.",
            answers: [
              "The bill, please.",
              "The check, please.",
              "Can I have the bill, please?",
              "Can I have the check, please?",
              "Can we have the bill, please?",
              "Can we have the check, please?",
              "Could I have the bill, please?",
              "Could I have the check, please?",
              "Could we have the bill, please?",
              "Could we have the check, please?",
              "The bill please.",
              "The check please.",
              "Can I have the bill please?",
              "Can I have the check please?",
              "Can we have the bill please?",
              "Can we have the check please?",
              "Could I have the bill please?",
              "Could I have the check please?",
              "Could we have the bill please?",
              "Could we have the check please?"
            ],
            explanation: {
              pt: "A conta de um restaurante é *the bill*. Não uses *account*, que é uma conta bancária ou online.",
              en: "In a restaurant we ask for *the bill*. An *account* is for a bank or a website."
            }
          },
          {
            id: "a2-food-drink-011",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "gap",
            prompt: "The ___ was very friendly and brought our drinks quickly.",
            hint: { pt: "Começa por w.", en: "It starts with w." },
            answers: ["waiter", "waitress"],
            explanation: {
              pt: "Quem serve à mesa é o *waiter* ou a *waitress*.",
              en: "The person who serves you is a *waiter* or a *waitress*."
            }
          },
          {
            id: "a2-food-drink-012",
            level: "A2",
            area: "vocabulary",
            topic: "food-drink",
            type: "choice",
            prompt: "Let's ___ a table for Saturday. The restaurant is always full.",
            options: ["serve", "book", "order", "pay"],
            answers: ["book"],
            explanation: {
              pt: "Reservar uma mesa é *book a table*. *Order* usa-se para pedir comida.",
              en: "We *book* a table and *order* food."
            }
          }
        ]
      }
    },
    {
      id: "a2-6",
      headline: undefined,
      title: { pt: "Perguntar e responder", en: "Asking and answering" },
      grammar: {
        topic: "questions-negatives",
        title: { pt: "Perguntas, negativas e respostas curtas", en: "Questions, negatives and short answers" },
        lesson: {
          points: [
            {
              pt: "Com *be* e *can*, troca a ordem para perguntar e junta *not* para negar: *Are you ready? Can she swim? He isn't here*. Não se usa *do*.",
              en: "With *be* and *can*, change the order to ask and add *not* to say no: *Are you ready? Can she swim? He isn't here*. We don't use *do*."
            },
            {
              pt: "Com os outros verbos, usa *do, does* ou *did* + verbo na forma base: *Where do you live? She doesn't smoke. Did they win?* Em inglês não basta mudar a voz, como em \"Gostas de café?\".",
              en: "With other verbs, use *do, does* or *did* + base verb: *Where do you live? She doesn't smoke. Did they win?*"
            },
            {
              pt: "Nas respostas curtas, repete o auxiliar: *Yes, I do. No, she isn't. Yes, they can*. E usa só uma negativa por frase: *I don't know anything*.",
              en: "In short answers, repeat the auxiliary: *Yes, I do. No, she isn't. Yes, they can*. And use only one negative in a sentence: *I don't know anything*."
            }
          ],
          examples: [
            {
              en: "Are they brothers?",
              pt: "Eles são irmãos?",
              note: { pt: "*Be*: basta trocar a ordem.", en: "*Be*: just change the order." }
            },
            {
              en: "Do you play chess?",
              pt: "Jogas xadrez?",
              note: { pt: "Outro verbo: precisa de *do*.", en: "Another verb: it needs *do*." }
            },
            {
              en: "He didn't answer my message.",
              pt: "Ele não respondeu à minha mensagem.",
              note: { pt: "Depois de *didn't*, forma base.", en: "After *didn't*, the base form." }
            },
            {
              en: "\"Is it cold?\" \"No, it isn't.\"",
              pt: "\"Está frio?\" \"Não.\"",
              note: { pt: "A resposta curta repete *is*.", en: "The short answer repeats *is*." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-questions-negatives-001",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "choice",
            prompt: "___ you from Spain?",
            options: ["Are", "Do", "Is", "Does"],
            answers: ["Are"],
            explanation: {
              pt: "Falamos de origem com o verbo *be*. Com *you*, é *are*, e a pergunta começa por ele.",
              en: "We talk about origin with *be*. With *you* it is *are*, and it starts the question."
            }
          },
          {
            id: "a2-questions-negatives-002",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "choice",
            prompt: "\"Do you like jazz?\" \"Yes, I ___.\"",
            options: ["like", "am", "does", "do"],
            answers: ["do"],
            explanation: {
              pt: "A resposta curta repete o auxiliar da pergunta. A pergunta tem *do*, a resposta também.",
              en: "The short answer repeats the auxiliary in the question. The question has *do*, so the answer does too."
            }
          },
          {
            id: "a2-questions-negatives-003",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "gap",
            prompt: "Where ___ (your sister / live)?",
            answers: ["does your sister live"],
            explanation: {
              pt: "*Your sister* corresponde a *she*, por isso usa-se *does* antes da pessoa e *live* sem -s.",
              en: "*Your sister* is the same as *she*, so we use *does* before the person and *live* without -s."
            }
          },
          {
            id: "a2-questions-negatives-004",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "order",
            tiles: ["can", "you", "help", "me", "with", "this", "bag"],
            end: "?",
            answers: ["Can you help me with this bag"],
            explanation: {
              pt: "Com *can* não se usa *do*: basta pôr *can* antes de *you*.",
              en: "We don't use *do* with *can*: just put *can* before *you*."
            }
          },
          {
            id: "a2-questions-negatives-005",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "fix",
            prompt: "You like this song?",
            answers: ["Do you like this song?", "Did you like this song?"],
            explanation: {
              pt: "Em português basta mudar a entoação, mas em inglês a pergunta precisa de *do*.",
              en: "Changing your voice isn't enough in standard English: the question needs *do*."
            }
          },
          {
            id: "a2-questions-negatives-006",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "choice",
            prompt: "\"Is Paul at home?\" \"No, he ___.\"",
            options: ["not", "don't", "isn't", "doesn't"],
            answers: ["isn't"],
            explanation: {
              pt: "A pergunta usa *is*, por isso a resposta curta negativa é *isn't*.",
              en: "The question uses *is*, so the negative short answer is *isn't*."
            }
          },
          {
            id: "a2-questions-negatives-007",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "gap",
            prompt: "I ___ (not / be) hungry, thanks.",
            answers: ["am not", "'m not", "I'm not", "I am not"],
            explanation: {
              pt: "Com *I*, a negativa de *be* é *am not* ou *'m not*. Não existe *amn't*.",
              en: "With *I*, the negative of *be* is *am not* or *'m not*."
            }
          },
          {
            id: "a2-questions-negatives-008",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "translate",
            prompt: "Onde trabalhas?",
            answers: ["Where do you work?"],
            explanation: {
              pt: "*Work* é um verbo normal, por isso a pergunta precisa de *do*: *Where do you work?*",
              en: "*Work* is a normal verb, so the question needs *do*: *Where do you work?*"
            }
          },
          {
            id: "a2-questions-negatives-009",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "fix",
            prompt: "I don't know nothing about cars.",
            answers: ["I don't know anything about cars.", "I know nothing about cars.", "I do not know anything about cars."],
            explanation: {
              pt: "Em inglês usa-se só uma negativa. Com *don't*, \"nada\" passa a *anything*.",
              en: "Standard English uses only one negative. After *don't*, we say *anything*."
            }
          },
          {
            id: "a2-questions-negatives-010",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "choice",
            prompt: "\"___ did you call?\" \"Because I needed help.\"",
            options: ["When", "Why", "Who", "What"],
            answers: ["Why"],
            explanation: {
              pt: "A resposta começa por *because*, que dá uma razão. Por isso, a pergunta é *Why*.",
              en: "The answer starts with *because*, which gives a reason. So the question is *Why*."
            }
          },
          {
            id: "a2-questions-negatives-011",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "gap",
            prompt: "\"Did they win?\" \"No, they ___.\"",
            answers: ["didn't", "did not"],
            explanation: {
              pt: "A pergunta usa *did*, por isso a resposta curta negativa é *didn't*.",
              en: "The question uses *did*, so the negative short answer is *didn't*."
            }
          },
          {
            id: "a2-questions-negatives-012",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "order",
            tiles: ["how", "much", "does", "this", "ticket", "cost"],
            end: "?",
            answers: ["How much does this ticket cost"],
            explanation: {
              pt: "*This ticket* corresponde a *it*: usa-se *does*, e *cost* fica sem -s.",
              en: "*This ticket* is the same as *it*: we use *does*, and *cost* has no -s."
            }
          },
          {
            id: "a2-questions-negatives-013",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "choice",
            prompt: "Who ___ in that house?",
            options: ["lives", "does live", "do live", "live"],
            answers: ["lives"],
            explanation: {
              pt: "Aqui *who* é o sujeito: perguntamos que pessoa vive lá. Nesse caso não se usa *does*.",
              en: "Here *who* is the subject: we are asking which person lives there. In this case we don't use *does*."
            }
          },
          {
            id: "a2-questions-negatives-014",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "fix",
            prompt: "Are you like coffee?",
            answers: ["Do you like coffee?", "Would you like coffee?"],
            explanation: {
              pt: "*Like* é um verbo normal, por isso a pergunta faz-se com *do*, e não com *are*.",
              en: "*Like* is a normal verb, so we make the question with *do*, not *are*."
            }
          },
          {
            id: "a2-questions-negatives-015",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "gap",
            prompt: "We ___ (not / can) find the station. Are you from here?",
            answers: ["can't", "can not", "cannot"],
            explanation: {
              pt: "A negativa de *can* é *can't*, sem *don't*.",
              en: "The negative of *can* is *can't*, without *don't*."
            }
          },
          {
            id: "a2-questions-negatives-016",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "order",
            tiles: ["they", "aren't", "at", "work", "today"],
            end: ".",
            answers: ["They aren't at work today", "Today they aren't at work"],
            explanation: {
              pt: "Com *be*, a negativa faz-se com *not*: *aren't*. Diz-se *at work*, sem artigo.",
              en: "With *be*, we make the negative with *not*: *aren't*. We say *at work*, without an article."
            }
          },
          {
            id: "a2-questions-negatives-017",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "choice",
            prompt: "\"Can your brother drive?\" \"No, he ___.\"",
            options: ["doesn't", "isn't", "don't", "can't"],
            answers: ["can't"],
            explanation: {
              pt: "A resposta curta repete o auxiliar: a pergunta tem *can*, a resposta tem *can't*.",
              en: "The short answer repeats the auxiliary: *can* in the question, *can't* in the answer."
            }
          },
          {
            id: "a2-questions-negatives-018",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "gap",
            prompt: "What time ___ (the film / start) tonight?",
            answers: ["does the film start", "is the film starting"],
            explanation: {
              pt: "É um horário: *does* + *the film* + *start*, sem -s no verbo.",
              en: "This is a timetable: *does* + *the film* + *start*, without -s on the verb."
            }
          },
          {
            id: "a2-questions-negatives-019",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "translate",
            prompt: "Ele não fala inglês.",
            answers: ["He doesn't speak English.", "He does not speak English."],
            explanation: {
              pt: "Com *he*, a negativa é *doesn't* + forma base. As línguas escrevem-se com maiúscula.",
              en: "With *he*, the negative is *doesn't* + base verb. Languages take a capital letter."
            }
          },
          {
            id: "a2-questions-negatives-020",
            level: "A2",
            area: "grammar",
            topic: "questions-negatives",
            type: "choice",
            prompt: "\"___ were you born?\" \"In Dublin.\"",
            options: ["Who", "What", "Where", "When"],
            answers: ["Where"],
            explanation: {
              pt: "A resposta é um lugar, por isso a pergunta é *Where*. \"Nascer\" é *be born*.",
              en: "The answer is a place, so the question is *Where*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "people",
        title: { pt: "Pessoas", en: "People" },
        words: [
          {
            id: "a2-word-friendly",
            en: "friendly",
            pt: "simpático",
            example: "Our new neighbours are friendly.",
            examplePt: "Os nossos novos vizinhos são simpáticos."
          },
          {
            id: "a2-word-kind",
            en: "kind",
            pt: "amável, bondoso",
            example: "It was kind of you to wait.",
            examplePt: "Foi amável da tua parte esperares."
          },
          {
            id: "a2-word-funny",
            en: "funny",
            pt: "engraçado",
            example: "Your cousin is so funny!",
            examplePt: "O teu primo é tão engraçado!"
          },
          {
            id: "a2-word-lazy",
            en: "lazy",
            pt: "preguiçoso",
            example: "I feel lazy on Sundays.",
            examplePt: "Sinto-me preguiçoso aos domingos."
          },
          {
            id: "a2-word-quiet",
            en: "quiet",
            pt: "calado, sossegado",
            example: "She's quiet, but she has good ideas.",
            examplePt: "Ela é calada, mas tem boas ideias."
          },
          {
            id: "a2-word-polite",
            en: "polite",
            pt: "educado, bem-educado",
            example: "Be polite to the customers.",
            examplePt: "Sê educado com os clientes."
          },
          {
            id: "a2-word-beard",
            en: "beard",
            pt: "barba",
            example: "My uncle has a red beard.",
            examplePt: "O meu tio tem barba ruiva."
          },
          {
            id: "a2-word-curly-hair",
            en: "curly hair",
            pt: "cabelo encaracolado",
            example: "Both sisters have curly hair.",
            examplePt: "As duas irmãs têm cabelo encaracolado."
          },
          {
            id: "a2-word-parents",
            en: "parents",
            pt: "pais (pai e mãe)",
            example: "I live with my parents.",
            examplePt: "Vivo com os meus pais."
          },
          {
            id: "a2-word-relatives",
            en: "relatives",
            pt: "familiares, parentes",
            example: "We have relatives in France.",
            examplePt: "Temos familiares em França."
          }
        ],
        exercises: [
          {
            id: "a2-people-001",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "match",
            pairsLang: "pt",
            pairs: [["lazy", "preguiçoso"], ["quiet", "calado"], ["kind", "amável"], ["beard", "barba"]],
            explanation: {
              pt: "*Quiet* é \"calado\" ou \"sossegado\". Não confundas com *quite*, que significa \"bastante\".",
              en: "A *quiet* person doesn't talk much. Don't confuse it with *quite*, which means fairly."
            }
          },
          {
            id: "a2-people-002",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "choice",
            prompt: "My ___ are from Braga. My mum is a nurse and my dad is a cook.",
            options: ["couples", "parents", "fathers", "brothers"],
            answers: ["parents"],
            explanation: {
              pt: "O pai e a mãe são *parents*. *Fathers* seriam vários pais, só homens.",
              en: "Your mother and father are your *parents*. *Fathers* means only men."
            }
          },
          {
            id: "a2-people-003",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "gap",
            prompt: "He never helps at home and stays in bed all day. He's very ___.",
            hint: { pt: "Começa por l.", en: "It starts with l." },
            answers: ["lazy"],
            explanation: {
              pt: "Quem não gosta de trabalhar nem de se mexer é *lazy*.",
              en: "Someone who doesn't like working or moving is *lazy*."
            }
          },
          {
            id: "a2-people-004",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "choice",
            prompt: "She always says \"please\" and \"thank you\". She's very ___.",
            options: ["polite", "educated", "lazy", "curly"],
            answers: ["polite"],
            explanation: {
              pt: "Bem-educado é *polite*. *Educated* é um falso amigo: fala de estudos.",
              en: "Someone with good manners is *polite*. *Educated* is about school and studies."
            }
          },
          {
            id: "a2-people-005",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "order",
            tiles: ["what", "does", "your", "best", "friend", "look", "like"],
            end: "?",
            answers: ["What does your best friend look like"],
            explanation: {
              pt: "*What does ... look like?* pergunta pelo aspeto físico. Para a personalidade é *What is ... like?*",
              en: "*What does ... look like?* asks about appearance. For personality we ask *What is ... like?*"
            }
          },
          {
            id: "a2-people-006",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "fix",
            prompt: "My brother has the hair curly.",
            answers: ["My brother has curly hair."],
            explanation: {
              pt: "O adjetivo vem antes do nome, e aqui não se usa *the*: *curly hair*.",
              en: "The adjective goes before the noun, and we don't use *the* here: *curly hair*."
            }
          },
          {
            id: "a2-people-007",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "gap",
            prompt: "Everyone laughs at his jokes. He's really ___.",
            hint: { pt: "São cinco letras e começa por f.", en: "Five letters, starting with f." },
            answers: ["funny"],
            explanation: {
              pt: "Quem faz rir é *funny*. *Fun* é \"divertido\": *a fun day*.",
              en: "Someone who makes you laugh is *funny*. *Fun* means enjoyable: *a fun day*."
            }
          },
          {
            id: "a2-people-008",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["relatives", "people in your family, like aunts and cousins"],
              ["friendly", "nice and easy to talk to"],
              ["beard", "hair on a man's chin"],
              ["quiet", "not talking very much"]
            ],
            explanation: {
              pt: "*Friendly* termina em -ly, mas é um adjetivo: *a friendly person*.",
              en: "*Friendly* ends in -ly, but it is an adjective: *a friendly person*."
            }
          },
          {
            id: "a2-people-009",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "choice",
            prompt: "All my ___ came to my grandmother's birthday: aunts, uncles and cousins.",
            options: ["parents", "neighbours", "classmates", "relatives"],
            answers: ["relatives"],
            explanation: {
              pt: "Tios e primos são *relatives*. *Parents* é só o pai e a mãe.",
              en: "Aunts and cousins are your *relatives*. Your *parents* are only your mother and father."
            }
          },
          {
            id: "a2-people-010",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "translate",
            prompt: "Os meus pais são simpáticos.",
            answers: ["My parents are friendly.", "My parents are nice.", "My parents are kind."],
            explanation: {
              pt: "\"Pais\" é *parents*. *Sympathetic* é um falso amigo: significa \"compreensivo\".",
              en: "We say *parents* for mother and father. *Sympathetic* means understanding, not friendly."
            }
          },
          {
            id: "a2-people-011",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "gap",
            prompt: "My grandfather has a long white ___.",
            hint: { pt: "Começa por b.", en: "It starts with b." },
            answers: ["beard"],
            explanation: {
              pt: "Os pelos no queixo são *beard*. Usa-se com *a*: *a beard*.",
              en: "The hair on a man's chin is a *beard*. We use it with *a*."
            }
          },
          {
            id: "a2-people-012",
            level: "A2",
            area: "vocabulary",
            topic: "people",
            type: "choice",
            prompt: "\"What ___ your new teacher like?\" \"She's kind and funny.\"",
            options: ["has", "do", "is", "does"],
            answers: ["is"],
            explanation: {
              pt: "*What is she like?* pergunta como é a pessoa. Com *does*, perguntaria do que ela gosta.",
              en: "*What is she like?* asks about personality. With *does*, it would ask what she enjoys."
            }
          }
        ]
      }
    },
    {
      id: "a2-7",
      headline: undefined,
      title: { pt: "Quantidades em casa", en: "Quantities at home" },
      grammar: {
        topic: "countable-uncountable",
        title: {
          pt: "Contáveis e incontáveis: some, any, much, many",
          en: "Countable and uncountable: some, any, much, many"
        },
        lesson: {
          points: [
            {
              pt: "Há nomes que se contam (*one egg, two eggs*) e nomes que não se contam (*milk, money, bread*). Estes não levam *a* nem -s. Atenção: *advice, information, furniture* e *homework* não se contam em inglês.",
              en: "Some nouns can be counted (*one egg, two eggs*) and some can't (*milk, money, bread*). These don't take *a* or -s. Careful: *advice, information, furniture* and *homework* are uncountable."
            },
            {
              pt: "Usa *some* em afirmações e quando ofereces ou pedes algo: *I have some bread. Would you like some tea?* Usa *any* em negativas e na maioria das perguntas: *There isn't any milk*.",
              en: "Use *some* in positive sentences and to offer or ask for things: *I have some bread. Would you like some tea?* Use *any* in negatives and most questions: *There isn't any milk*."
            },
            {
              pt: "*Many* e *a few* usam-se com o que se conta; *much* e *a little* com o que não se conta: *many chairs, much time, a few eggs, a little sugar*. *A lot of* serve para os dois.",
              en: "Use *many* and *a few* with things you can count; *much* and *a little* with things you can't: *many chairs, much time, a few eggs, a little sugar*. *A lot of* works with both."
            }
          ],
          examples: [
            {
              en: "There are some apples on the table.",
              pt: "Há umas maçãs na mesa.",
              note: { pt: "Conta-se: plural.", en: "Countable: plural." }
            },
            {
              en: "We need some rice.",
              pt: "Precisamos de arroz.",
              note: { pt: "Não se conta: sem -s.", en: "Uncountable: no -s." }
            },
            {
              en: "How much coffee do you drink?",
              pt: "Quanto café bebes?",
              note: { pt: "*Much* com o que não se conta.", en: "*Much* with uncountable nouns." }
            },
            {
              en: "I have a few questions.",
              pt: "Tenho algumas perguntas.",
              note: { pt: "*A few*: um pequeno número.", en: "*A few*: a small number." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-countable-uncountable-001",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "choice",
            prompt: "How ___ eggs do we need?",
            options: ["a lot", "many", "much", "any"],
            answers: ["many"],
            explanation: {
              pt: "Os ovos contam-se, por isso pergunta-se com *How many*.",
              en: "We can count eggs, so we ask *How many*."
            }
          },
          {
            id: "a2-countable-uncountable-002",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "gap",
            prompt: "There isn't ___ milk in the fridge.",
            hint: { pt: "Escolhe entre some e any.", en: "Choose some or any." },
            answers: ["any"],
            explanation: { pt: "Numa frase negativa usa-se *any*.", en: "In a negative sentence we use *any*." }
          },
          {
            id: "a2-countable-uncountable-003",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "choice",
            prompt: "Can I have ___ information, please?",
            options: ["some", "an", "many", "a few"],
            answers: ["some"],
            explanation: {
              pt: "*Information* não se conta em inglês, por isso não leva *an* nem *many*. Num pedido usa-se *some*.",
              en: "*Information* is uncountable, so it doesn't take *an* or *many*. In a request we use *some*."
            }
          },
          {
            id: "a2-countable-uncountable-004",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "fix",
            prompt: "I need an advice.",
            answers: ["I need some advice.", "I need advice.", "I need a piece of advice."],
            explanation: {
              pt: "*Advice* não se conta em inglês, por isso não leva *an*. Diz-se *some advice*.",
              en: "*Advice* is uncountable, so it doesn't take *an*. We say *some advice*."
            }
          },
          {
            id: "a2-countable-uncountable-005",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "order",
            tiles: ["there", "are", "a", "lot", "of", "people", "in", "the", "park"],
            end: ".",
            answers: ["There are a lot of people in the park", "In the park there are a lot of people"],
            explanation: {
              pt: "*People* é plural em inglês, por isso é *there are*. *A lot of* serve para tudo.",
              en: "*People* is plural, so we say *there are*. *A lot of* works with any noun."
            }
          },
          {
            id: "a2-countable-uncountable-006",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "choice",
            prompt: "We don't have ___ time. Let's go!",
            options: ["many", "a few", "some", "much"],
            answers: ["much"],
            explanation: {
              pt: "O tempo, neste sentido, não se conta: *much time*. Em negativas não se usa *some*.",
              en: "Time, in this sense, is uncountable: *much time*. We don't use *some* in negatives like this."
            }
          },
          {
            id: "a2-countable-uncountable-007",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "gap",
            prompt: "Would you like ___ tea?",
            hint: { pt: "Escolhe entre some e any.", en: "Choose some or any." },
            answers: ["some"],
            explanation: {
              pt: "É uma pergunta, mas é uma oferta. Quando se oferece algo, usa-se *some*.",
              en: "It is a question, but it is an offer. When we offer something, we use *some*."
            }
          },
          {
            id: "a2-countable-uncountable-008",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "fix",
            prompt: "How many money do you have?",
            answers: ["How much money do you have?"],
            explanation: {
              pt: "*Money* não se conta em inglês (contam-se euros ou moedas), por isso usa-se *much*.",
              en: "*Money* is uncountable (we count euros or coins), so we use *much*."
            }
          },
          {
            id: "a2-countable-uncountable-009",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "choice",
            prompt: "I've got ___ friends in Cardiff, maybe three or four.",
            options: ["much", "any", "a few", "a little"],
            answers: ["a few"],
            explanation: {
              pt: "Os amigos contam-se: *a few*. *A little* é para o que não se conta.",
              en: "We can count friends: *a few*. *A little* is for uncountable nouns."
            }
          },
          {
            id: "a2-countable-uncountable-010",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "translate",
            prompt: "Há pão na cozinha.",
            answers: [
              "There is some bread in the kitchen.",
              "There is bread in the kitchen.",
              "There's some bread in the kitchen.",
              "There's bread in the kitchen."
            ],
            explanation: {
              pt: "*Bread* não se conta, por isso é *There is*, no singular, e não leva *a*.",
              en: "*Bread* is uncountable, so we say *There is* and don't use *a*."
            }
          },
          {
            id: "a2-countable-uncountable-011",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "gap",
            prompt: "Do you have ___ brothers or sisters?",
            hint: { pt: "Escolhe entre some e any.", en: "Choose some or any." },
            answers: ["any"],
            explanation: {
              pt: "Numa pergunta normal, em que não se oferece nada, usa-se *any*.",
              en: "In a normal question, when we aren't offering anything, we use *any*."
            }
          },
          {
            id: "a2-countable-uncountable-012",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "order",
            tiles: ["how", "much", "sugar", "do", "you", "want"],
            end: "?",
            answers: ["How much sugar do you want"],
            explanation: {
              pt: "*Sugar* não se conta: *how much*. Depois vem a ordem normal da pergunta: *do you want*.",
              en: "*Sugar* is uncountable: *how much*. Then we use normal question order: *do you want*."
            }
          },
          {
            id: "a2-countable-uncountable-013",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "choice",
            prompt: "There ___ some cheese in the fridge.",
            options: ["be", "is", "are", "have"],
            answers: ["is"],
            explanation: {
              pt: "*Cheese* não se conta, por isso o verbo fica no singular: *there is*.",
              en: "*Cheese* is uncountable, so the verb is singular: *there is*."
            }
          },
          {
            id: "a2-countable-uncountable-014",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "fix",
            prompt: "I have many homeworks today.",
            answers: ["I have a lot of homework today.", "I have lots of homework today."],
            explanation: {
              pt: "*Homework* não se conta: não leva -s nem *many*. Diz-se *a lot of homework*.",
              en: "*Homework* is uncountable: it takes no -s and no *many*. We say *a lot of homework*."
            }
          },
          {
            id: "a2-countable-uncountable-015",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "gap",
            prompt: "There aren't ___ chairs in this room.",
            hint: { pt: "Escolhe entre much e many.", en: "Choose much or many." },
            answers: ["many"],
            explanation: { pt: "As cadeiras contam-se, por isso usa-se *many*.", en: "We can count chairs, so we use *many*." }
          },
          {
            id: "a2-countable-uncountable-016",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "choice",
            prompt: "The ___ in this flat is very old.",
            options: ["furniture", "furnitures", "chairs", "beds"],
            answers: ["furniture"],
            explanation: {
              pt: "O verbo *is* pede um singular. *Furniture* não se conta e nunca leva -s.",
              en: "The verb *is* needs a singular noun. *Furniture* is uncountable and never takes -s."
            }
          },
          {
            id: "a2-countable-uncountable-017",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "gap",
            prompt: "I only have ___ money, so I can't buy lunch.",
            hint: { pt: "Escolhe entre a few e a little.", en: "Choose a few or a little." },
            answers: ["a little"],
            explanation: {
              pt: "*Money* não se conta, por isso \"um pouco\" é *a little*.",
              en: "*Money* is uncountable, so for a small amount we say *a little*."
            }
          },
          {
            id: "a2-countable-uncountable-018",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "order",
            tiles: ["there", "aren't", "any", "glasses", "on", "the", "table"],
            end: ".",
            answers: ["There aren't any glasses on the table", "On the table there aren't any glasses"],
            explanation: {
              pt: "Numa negativa com plural usa-se *aren't any*.",
              en: "In a negative with a plural noun we use *aren't any*."
            }
          },
          {
            id: "a2-countable-uncountable-019",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "translate",
            prompt: "Não temos leite.",
            answers: [
              "We don't have any milk.",
              "We don't have milk.",
              "We haven't got any milk.",
              "We haven't got milk.",
              "We have no milk.",
              "We do not have any milk.",
              "We do not have milk.",
              "We have not got any milk.",
              "We have not got milk."
            ],
            explanation: {
              pt: "Numa negativa usa-se *any*: *We don't have any milk*.",
              en: "In a negative we use *any*: *We don't have any milk*."
            }
          },
          {
            id: "a2-countable-uncountable-020",
            level: "A2",
            area: "grammar",
            topic: "countable-uncountable",
            type: "choice",
            prompt: "I bought ___ tomatoes for the salad.",
            options: ["any", "a", "much", "some"],
            answers: ["some"],
            explanation: {
              pt: "É uma afirmação e um plural: *some tomatoes*.",
              en: "It is a positive sentence with a plural noun: *some tomatoes*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "house-home",
        title: { pt: "Casa", en: "House and home" },
        words: [
          {
            id: "a2-word-furniture",
            en: "furniture",
            pt: "mobília, móveis",
            example: "We need furniture for the new flat.",
            examplePt: "Precisamos de móveis para o apartamento novo."
          },
          {
            id: "a2-word-fridge",
            en: "fridge",
            pt: "frigorífico",
            example: "There's some juice in the fridge.",
            examplePt: "Há sumo no frigorífico."
          },
          {
            id: "a2-word-sink",
            en: "sink",
            pt: "lava-loiça, lavatório",
            example: "The sink is full of dirty plates.",
            examplePt: "O lava-loiça está cheio de pratos sujos."
          },
          {
            id: "a2-word-wardrobe",
            en: "wardrobe",
            pt: "roupeiro",
            example: "My coats are in the wardrobe.",
            examplePt: "Os meus casacos estão no roupeiro."
          },
          {
            id: "a2-word-curtains",
            en: "curtains",
            pt: "cortinados",
            example: "She opened the curtains.",
            examplePt: "Ela abriu os cortinados."
          },
          {
            id: "a2-word-pillow",
            en: "pillow",
            pt: "almofada (de cama)",
            example: "This pillow is too hard.",
            examplePt: "Esta almofada é demasiado dura."
          },
          {
            id: "a2-word-upstairs",
            en: "upstairs",
            pt: "no andar de cima",
            example: "The bedrooms are upstairs.",
            examplePt: "Os quartos são no andar de cima."
          },
          {
            id: "a2-word-tidy",
            en: "tidy",
            pt: "arrumado",
            example: "Her desk is always tidy.",
            examplePt: "A secretária dela está sempre arrumada."
          },
          {
            id: "a2-word-rent",
            en: "rent",
            pt: "arrendar",
            example: "They rent a house near the river.",
            examplePt: "Eles arrendam uma casa perto do rio."
          },
          {
            id: "a2-word-neighbour",
            en: "neighbour",
            pt: "vizinho",
            example: "Our neighbour has three cats.",
            examplePt: "O nosso vizinho tem três gatos."
          }
        ],
        exercises: [
          {
            id: "a2-house-home-001",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "match",
            pairsLang: "pt",
            pairs: [["wardrobe", "roupeiro"], ["pillow", "almofada"], ["curtains", "cortinados"], ["sink", "lava-loiça"]],
            explanation: {
              pt: "*Pillow* é a almofada da cama. A do sofá é *cushion*.",
              en: "A *pillow* is for your bed. On a sofa, you have a *cushion*."
            }
          },
          {
            id: "a2-house-home-002",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "choice",
            prompt: "Put the milk in the ___, please. It needs to be cold.",
            options: ["wardrobe", "pillow", "fridge", "sink"],
            answers: ["fridge"],
            explanation: {
              pt: "O leite guarda-se no frigorífico: *fridge*, a forma curta de *refrigerator*.",
              en: "We keep milk cold in the *fridge*, the short form of *refrigerator*."
            }
          },
          {
            id: "a2-house-home-003",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "gap",
            prompt: "I hung my shirts in the ___.",
            hint: { pt: "Começa por w.", en: "It starts with w." },
            answers: ["wardrobe"],
            explanation: {
              pt: "O móvel onde se pendura a roupa é *wardrobe*. Nos Estados Unidos diz-se *closet*.",
              en: "You hang clothes in a *wardrobe*. In the United States, people often say *closet*."
            }
          },
          {
            id: "a2-house-home-004",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "choice",
            prompt: "We don't want to buy a house now, so we ___ a small flat.",
            options: ["sell", "rent", "borrow", "lend"],
            answers: ["rent"],
            explanation: {
              pt: "Pagar todos os meses para viver numa casa é *rent*. *Borrow* é pedir emprestado, sem pagar.",
              en: "To pay every month to live somewhere is *rent*. When you *borrow*, you don't pay."
            }
          },
          {
            id: "a2-house-home-005",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "order",
            tiles: ["the", "bathroom", "is", "upstairs", "next", "to", "my", "bedroom"],
            end: ".",
            answers: [
              "The bathroom is upstairs next to my bedroom",
              "The bathroom is next to my bedroom upstairs",
              "My bedroom is upstairs next to the bathroom",
              "My bedroom is next to the bathroom upstairs"
            ],
            explanation: {
              pt: "*Upstairs* não leva preposição. \"Ao lado de\" é *next to*.",
              en: "*Upstairs* takes no preposition. *Next to* means beside."
            }
          },
          {
            id: "a2-house-home-006",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "fix",
            prompt: "My bedroom is in upstairs.",
            answers: ["My bedroom is upstairs."],
            explanation: {
              pt: "*Upstairs* já significa \"no andar de cima\", por isso não leva *in*.",
              en: "*Upstairs* already means on a higher floor, so it doesn't take *in*."
            }
          },
          {
            id: "a2-house-home-007",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "gap",
            prompt: "The sun is very strong. Can you close the ___?",
            hint: { pt: "Começa por c.", en: "It starts with c." },
            answers: ["curtains", "curtain"],
            explanation: {
              pt: "Os cortinados são *curtains*, quase sempre no plural.",
              en: "*Curtains* cover a window. We nearly always use the plural."
            }
          },
          {
            id: "a2-house-home-008",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["neighbour", "someone who lives near you"],
              ["tidy", "with everything in the right place"],
              ["furniture", "chairs, tables, beds and similar things"],
              ["upstairs", "on a higher floor"]
            ],
            explanation: {
              pt: "*Tidy* é arrumado; *clean* é limpo. Um quarto pode estar limpo e desarrumado.",
              en: "*Tidy* means everything is in its place. *Clean* means not dirty."
            }
          },
          {
            id: "a2-house-home-009",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "choice",
            prompt: "Your room is never ___! There are clothes everywhere.",
            options: ["tidy", "tidily", "untidy", "upstairs"],
            answers: ["tidy"],
            explanation: {
              pt: "Depois de *is* usa-se o adjetivo: *tidy*. *Untidy* seria o contrário, \"desarrumado\".",
              en: "After *is* we use the adjective: *tidy*. *Untidy* has the opposite meaning."
            }
          },
          {
            id: "a2-house-home-010",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "translate",
            prompt: "O frigorífico está vazio.",
            answers: ["The fridge is empty.", "The refrigerator is empty."],
            explanation: {
              pt: "\"Está\" é *is*. *Fridge* escreve-se com d, ao contrário de *refrigerator*.",
              en: "*Fridge* has a d, but *refrigerator* doesn't."
            }
          },
          {
            id: "a2-house-home-011",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "gap",
            prompt: "I can't sleep well without a soft ___ under my head.",
            hint: { pt: "Começa por p.", en: "It starts with p." },
            answers: ["pillow"],
            explanation: { pt: "A almofada onde se dorme é *pillow*.", en: "You put your head on a *pillow* when you sleep." }
          },
          {
            id: "a2-house-home-012",
            level: "A2",
            area: "vocabulary",
            topic: "house-home",
            type: "choice",
            prompt: "The plates are dirty. I'll wash them in the ___.",
            options: ["fridge", "curtains", "wardrobe", "sink"],
            answers: ["sink"],
            explanation: { pt: "A loiça lava-se no *sink*, o lava-loiça.", en: "We wash plates in the *sink*." }
          }
        ]
      }
    },
    {
      id: "a2-8",
      headline: undefined,
      title: { pt: "Quando e onde", en: "When and where" },
      grammar: {
        topic: "prepositions",
        title: { pt: "Preposições de tempo, lugar e direção", en: "Prepositions of time, place and direction" },
        lesson: {
          points: [
            {
              pt: "Tempo: *at* com horas e com *night* (*at six, at night*); *on* com dias e datas (*on Monday, on 5 June*); *in* com meses, anos, estações e partes do dia (*in May, in 2020, in summer, in the morning*).",
              en: "Time: *at* with clock times and *night* (*at six, at night*); *on* with days and dates (*on Monday, on 5 June*); *in* with months, years, seasons and parts of the day (*in May, in 2020, in summer, in the morning*)."
            },
            {
              pt: "Lugar: *in* dentro de um espaço, cidade ou país (*in the box, in Porto*); *on* numa superfície (*on the table, on the wall*); *at* num ponto ou acontecimento (*at the bus stop, at a party, at home*).",
              en: "Place: *in* inside a space, city or country (*in the box, in Porto*); *on* a surface (*on the table, on the wall*); *at* a point or event (*at the bus stop, at a party, at home*)."
            },
            {
              pt: "Direção: usa *to* com movimento (*go to school*), mas nunca antes de *home*: *go home*. Com *arrive* não se usa *to*: diz-se *arrive at the station* e *arrive in Rome*.",
              en: "Direction: use *to* with movement (*go to school*), but never before *home*: *go home*. We don't use *to* after *arrive*: we say *arrive at the station* and *arrive in Rome*."
            }
          ],
          examples: [
            {
              en: "The shop closes at eight on Fridays.",
              pt: "A loja fecha às oito à sexta-feira.",
              note: { pt: "Horas com *at*, dias com *on*.", en: "Times with *at*, days with *on*." }
            },
            {
              en: "We moved here in March.",
              pt: "Mudámo-nos para cá em março.",
              note: { pt: "Meses com *in*.", en: "Months with *in*." }
            },
            {
              en: "There's a spider on the wall!",
              pt: "Há uma aranha na parede!",
              note: { pt: "Uma superfície: *on*.", en: "A surface: *on*." }
            },
            {
              en: "What time did you get home?",
              pt: "A que horas chegaste a casa?",
              note: { pt: "Antes de *home* não se usa *to*.", en: "We don't use *to* before *home*." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-prepositions-001",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "choice",
            prompt: "The lesson starts ___ nine o'clock.",
            options: ["at", "in", "on", "to"],
            answers: ["at"],
            explanation: { pt: "Com as horas usa-se sempre *at*.", en: "We always use *at* with clock times." }
          },
          {
            id: "a2-prepositions-002",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "gap",
            prompt: "My birthday is ___ 12 May.",
            answers: ["on"],
            explanation: {
              pt: "Com uma data completa, com dia, usa-se *on*. Só com o mês seria *in May*.",
              en: "With a full date we use *on*. With only the month, it is *in May*."
            }
          },
          {
            id: "a2-prepositions-003",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "choice",
            prompt: "We always go skiing ___ winter.",
            options: ["on", "at", "to", "in"],
            answers: ["in"],
            explanation: { pt: "Com as estações do ano usa-se *in*.", en: "We use *in* with seasons." }
          },
          {
            id: "a2-prepositions-004",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "order",
            tiles: ["she", "works", "at", "home", "on", "Fridays"],
            end: ".",
            answers: ["She works at home on Fridays", "On Fridays she works at home", "She works on Fridays at home"],
            explanation: { pt: "\"Em casa\" é *at home*, e os dias levam *on*.", en: "We say *at home*, and days take *on*." }
          },
          {
            id: "a2-prepositions-005",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "gap",
            prompt: "I was born ___ 2004.",
            answers: ["in"],
            explanation: { pt: "Com os anos usa-se *in*.", en: "We use *in* with years." }
          },
          {
            id: "a2-prepositions-006",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "fix",
            prompt: "I arrived to the airport at six.",
            answers: ["I arrived at the airport at six.", "I got to the airport at six."],
            explanation: {
              pt: "*Arrive* nunca leva *to*. Com edifícios e locais usa-se *arrive at*.",
              en: "*Arrive* never takes *to*. With buildings and places we say *arrive at*."
            }
          },
          {
            id: "a2-prepositions-007",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "choice",
            prompt: "Your phone is ___ the table, next to the lamp.",
            options: ["at", "to", "on", "in"],
            answers: ["on"],
            explanation: {
              pt: "O telemóvel está sobre uma superfície: *on the table*.",
              en: "The phone is on a surface: *on the table*."
            }
          },
          {
            id: "a2-prepositions-008",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "gap",
            prompt: "We're going ___ Italy next week.",
            answers: ["to"],
            explanation: {
              pt: "Há movimento para um lugar, por isso usa-se *to*.",
              en: "There is movement towards a place, so we use *to*."
            }
          },
          {
            id: "a2-prepositions-009",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "fix",
            prompt: "What do you usually do in Saturdays?",
            answers: ["What do you usually do on Saturdays?"],
            explanation: { pt: "Com os dias da semana usa-se *on*.", en: "We use *on* with days of the week." }
          },
          {
            id: "a2-prepositions-010",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "choice",
            prompt: "I'm tired. I want to go ___.",
            options: ["in home", "home", "to home", "at home"],
            answers: ["home"],
            explanation: {
              pt: "Com verbos de movimento, *home* não leva preposição: *go home*.",
              en: "With verbs of movement, *home* takes no preposition: *go home*."
            }
          },
          {
            id: "a2-prepositions-011",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "translate",
            prompt: "O museu fica ao lado da escola.",
            answers: ["The museum is next to the school.", "The museum is beside the school.", "The museum is by the school."],
            explanation: {
              pt: "\"Ao lado de\" é *next to*. *Near* significa apenas \"perto de\".",
              en: "Immediately at the side is *next to*. *Near* only means not far."
            }
          },
          {
            id: "a2-prepositions-012",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "gap",
            prompt: "The café is ___ the bank and the library: the bank is on its left and the library is on its right.",
            answers: ["between"],
            explanation: { pt: "\"Entre\" duas coisas é *between*.", en: "With one thing on each side, we use *between*." }
          },
          {
            id: "a2-prepositions-013",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "order",
            tiles: ["walk", "along", "this", "street", "and", "turn", "left"],
            end: ".",
            answers: ["Walk along this street and turn left", "Turn left and walk along this street"],
            explanation: {
              pt: "*Along* é \"ao longo de\". \"Virar à esquerda\" é *turn left*, sem preposição.",
              en: "*Along* means from one part to another of a street. We say *turn left*, without a preposition."
            }
          },
          {
            id: "a2-prepositions-014",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "choice",
            prompt: "The children ran ___ the road without looking.",
            options: ["across", "between", "at", "among"],
            answers: ["across"],
            explanation: { pt: "Passar de um lado para o outro é *across*.", en: "To go from one side to the other is *across*." }
          },
          {
            id: "a2-prepositions-015",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "gap",
            prompt: "I don't like driving ___ night.",
            answers: ["at"],
            explanation: {
              pt: "Diz-se *at night*, mas *in the morning* e *in the evening*.",
              en: "We say *at night*, but *in the morning* and *in the evening*."
            }
          },
          {
            id: "a2-prepositions-016",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "fix",
            prompt: "My sister lives at London.",
            answers: ["My sister lives in London."],
            explanation: { pt: "Com cidades e países usa-se *in*.", en: "We use *in* with cities and countries." }
          },
          {
            id: "a2-prepositions-017",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "choice",
            prompt: "We met ___ a party last year.",
            options: ["on", "to", "into", "at"],
            answers: ["at"],
            explanation: {
              pt: "Com acontecimentos, como festas e concertos, usa-se *at*.",
              en: "We use *at* with events, like parties and concerts."
            }
          },
          {
            id: "a2-prepositions-018",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "gap",
            prompt: "There's a picture of my family ___ the wall.",
            answers: ["on"],
            explanation: { pt: "A parede é uma superfície: *on the wall*.", en: "The wall is a surface: *on the wall*." }
          },
          {
            id: "a2-prepositions-019",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "translate",
            prompt: "A reunião é na segunda-feira.",
            answers: ["The meeting is on Monday."],
            explanation: { pt: "Os dias levam *on* e escrevem-se com maiúscula.", en: "Days take *on* and a capital letter." }
          },
          {
            id: "a2-prepositions-020",
            level: "A2",
            area: "grammar",
            topic: "prepositions",
            type: "choice",
            prompt: "Go ___ the tunnel and you'll see the beach on the other side.",
            options: ["on", "at", "through", "between"],
            answers: ["through"],
            explanation: {
              pt: "Entrar por um lado e sair pelo outro é *through*.",
              en: "To go in one end and out the other is *through*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "places-buildings",
        title: { pt: "Lugares e edifícios", en: "Places and buildings" },
        words: [
          {
            id: "a2-word-chemist",
            en: "chemist",
            pt: "farmácia",
            example: "The chemist is open until ten.",
            examplePt: "A farmácia está aberta até às dez."
          },
          {
            id: "a2-word-post-office",
            en: "post office",
            pt: "correios",
            example: "Is there a post office in this village?",
            examplePt: "Há correios nesta aldeia?"
          },
          {
            id: "a2-word-bakery",
            en: "bakery",
            pt: "padaria",
            example: "The bakery opens at six.",
            examplePt: "A padaria abre às seis."
          },
          {
            id: "a2-word-town-centre",
            en: "town centre",
            pt: "centro da cidade",
            example: "We live near the town centre.",
            examplePt: "Vivemos perto do centro da cidade."
          },
          {
            id: "a2-word-police-station",
            en: "police station",
            pt: "esquadra",
            example: "The police station is on this street.",
            examplePt: "A esquadra fica nesta rua."
          },
          {
            id: "a2-word-corner",
            en: "corner",
            pt: "esquina, canto",
            example: "Wait for me at the corner.",
            examplePt: "Espera por mim na esquina."
          },
          {
            id: "a2-word-traffic-lights",
            en: "traffic lights",
            pt: "semáforo",
            example: "Stop! The traffic lights are red.",
            examplePt: "Para! O semáforo está vermelho."
          },
          {
            id: "a2-word-roundabout",
            en: "roundabout",
            pt: "rotunda",
            example: "Go left at the roundabout.",
            examplePt: "Vira à esquerda na rotunda."
          },
          {
            id: "a2-word-opposite",
            en: "opposite",
            pt: "em frente a (do outro lado)",
            example: "My house is opposite the park.",
            examplePt: "A minha casa fica em frente ao parque."
          },
          {
            id: "a2-word-building",
            en: "building",
            pt: "edifício, prédio",
            example: "This building is very old.",
            examplePt: "Este edifício é muito antigo."
          }
        ],
        exercises: [
          {
            id: "a2-places-buildings-001",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "match",
            pairsLang: "pt",
            pairs: [["bakery", "padaria"], ["post office", "correios"], ["roundabout", "rotunda"], ["corner", "esquina"]],
            explanation: {
              pt: "*Corner* é a esquina de uma rua ou o canto de uma sala.",
              en: "A *corner* is where two streets or two walls meet."
            }
          },
          {
            id: "a2-places-buildings-002",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "choice",
            prompt: "I need some medicine for my cold. Is there a ___ near here?",
            options: ["police station", "chemist", "bakery", "post office"],
            answers: ["chemist"],
            explanation: {
              pt: "Os medicamentos compram-se na farmácia: *chemist*. Nos Estados Unidos diz-se *pharmacy* ou *drugstore*.",
              en: "You buy medicine at a *chemist*. In the United States, people say *pharmacy* or *drugstore*."
            }
          },
          {
            id: "a2-places-buildings-003",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "gap",
            prompt: "I want to send this parcel. Where's the post ___?",
            hint: { pt: "Começa por o.", en: "It starts with o." },
            answers: ["office"],
            explanation: {
              pt: "Os correios são *the post office*: literalmente, o escritório do correio.",
              en: "You send letters and parcels from the *post office*."
            }
          },
          {
            id: "a2-places-buildings-004",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "choice",
            prompt: "The bank is ___ the cinema, on the other side of the street.",
            options: ["opposite", "next", "front", "in front"],
            answers: ["opposite"],
            explanation: {
              pt: "Do outro lado da rua, virado para o cinema, é *opposite*. *In front* precisaria de *of*.",
              en: "On the other side, facing it, is *opposite*. *In front* would need *of*."
            }
          },
          {
            id: "a2-places-buildings-005",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "order",
            tiles: ["turn", "right", "at", "the", "traffic", "lights"],
            end: ".",
            answers: ["Turn right at the traffic lights", "At the traffic lights turn right"],
            explanation: {
              pt: "*Traffic lights* é quase sempre plural. Para o local da curva usa-se *at*.",
              en: "*Traffic lights* is usually plural. We use *at* for the place where you turn."
            }
          },
          {
            id: "a2-places-buildings-006",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "fix",
            prompt: "The hotel is in the corner of the street.",
            answers: ["The hotel is on the corner of the street.", "The hotel is at the corner of the street."],
            explanation: {
              pt: "Numa esquina de rua usa-se *on* ou *at*. *In the corner* é o canto de uma sala.",
              en: "For a street we say *on* or *at the corner*. *In the corner* is for a room."
            }
          },
          {
            id: "a2-places-buildings-007",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "gap",
            prompt: "This bread is from the new ___ in our street.",
            hint: { pt: "Começa por b.", en: "It starts with b." },
            answers: ["bakery", "baker's", "bakers"],
            explanation: {
              pt: "O pão compra-se na *bakery*. Vem de *bake*, cozer no forno.",
              en: "You buy bread at a *bakery*. The word comes from *bake*."
            }
          },
          {
            id: "a2-places-buildings-008",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["police station", "where you go to report a crime"],
              ["town centre", "the middle of a town, with many shops"],
              ["traffic lights", "red, orange and green signals for cars"],
              ["opposite", "on the other side, facing something"]
            ],
            explanation: {
              pt: "*Opposite* não leva *of* nem *to* aqui: *opposite the bank*.",
              en: "*Opposite* takes no *of* or *to* here: *opposite the bank*."
            }
          },
          {
            id: "a2-places-buildings-009",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "choice",
            prompt: "Drive around the ___ and take the second exit.",
            options: ["traffic lights", "pavement", "town centre", "roundabout"],
            answers: ["roundabout"],
            explanation: {
              pt: "Contorna-se uma rotunda e escolhe-se uma saída: *roundabout*.",
              en: "You drive around a *roundabout* and choose an exit."
            }
          },
          {
            id: "a2-places-buildings-010",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "translate",
            prompt: "Há uma farmácia na esquina.",
            answers: [
              "There is a chemist on the corner.",
              "There is a chemist at the corner.",
              "There is a chemist's on the corner.",
              "There is a chemist's at the corner.",
              "There is a pharmacy on the corner.",
              "There is a pharmacy at the corner.",
              "There is a drugstore on the corner.",
              "There is a drugstore at the corner.",
              "There's a chemist on the corner.",
              "There's a chemist at the corner.",
              "There's a chemist's on the corner.",
              "There's a chemist's at the corner.",
              "There's a pharmacy on the corner.",
              "There's a pharmacy at the corner.",
              "There's a drugstore on the corner.",
              "There's a drugstore at the corner."
            ],
            explanation: {
              pt: "\"Há\" é *There is*, e na esquina é *on the corner* ou *at the corner*.",
              en: "We say *There is*, and *on the corner* or *at the corner*."
            }
          },
          {
            id: "a2-places-buildings-011",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "gap",
            prompt: "Someone stole my bag, so I went to the police ___.",
            hint: { pt: "Começa por s.", en: "It starts with s." },
            answers: ["station"],
            explanation: {
              pt: "A esquadra é *police station*. *Station* também é estação de comboios.",
              en: "The place where police officers work is a *police station*."
            }
          },
          {
            id: "a2-places-buildings-012",
            level: "A2",
            area: "vocabulary",
            topic: "places-buildings",
            type: "choice",
            prompt: "That tall ___ has thirty floors.",
            options: ["corner", "roundabout", "building", "construction"],
            answers: ["building"],
            explanation: {
              pt: "Um prédio é *building*. *Construction* é a atividade de construir.",
              en: "A house or tower is a *building*. *Construction* is the activity."
            }
          }
        ]
      }
    },
    {
      id: "a2-9",
      headline: undefined,
      title: { pt: "Conselhos e obrigações", en: "Advice and rules" },
      grammar: {
        topic: "obligation-advice",
        title: { pt: "must, have to, need, should", en: "must, have to, need, should" },
        lesson: {
          points: [
            {
              pt: "Para obrigações, usa *must* ou *have to*: *You must stop. I have to work*. *Must* é igual para todas as pessoas; *have to* muda: *she has to*. No passado, os dois passam a *had to*.",
              en: "For obligations, use *must* or *have to*: *You must stop. I have to work*. *Must* is the same for every person; *have to* changes: *she has to*. In the past, both become *had to*."
            },
            {
              pt: "Atenção à diferença: *mustn't* é \"é proibido\"; *don't have to, don't need to* e *needn't* são \"não é preciso\".",
              en: "Be careful: *mustn't* means it is not allowed; *don't have to, don't need to* and *needn't* mean it isn't necessary."
            },
            {
              pt: "Para conselhos, usa *should* e *shouldn't*: *You should rest*. Depois de *must* e *should*, o verbo vem sem *to*.",
              en: "For advice, use *should* and *shouldn't*: *You should rest*. After *must* and *should*, the verb has no *to*."
            }
          ],
          examples: [
            {
              en: "You mustn't smoke here.",
              pt: "Não podes fumar aqui.",
              note: { pt: "É proibido.", en: "It isn't allowed." }
            },
            {
              en: "You don't have to come.",
              pt: "Não tens de vir.",
              note: { pt: "Não é preciso, mas podes.", en: "It isn't necessary, but you can." }
            },
            {
              en: "She has to get up at five.",
              pt: "Ela tem de se levantar às cinco.",
              note: { pt: "Com *she*: *has to*.", en: "With *she*: *has to*." }
            },
            {
              en: "You should call your mum.",
              pt: "Devias ligar à tua mãe.",
              note: { pt: "Um conselho, sem *to*.", en: "Advice, without *to*." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-obligation-advice-001",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "choice",
            prompt: "You look ill. You ___ see a doctor.",
            options: ["needn't", "should", "shouldn't", "mustn't"],
            answers: ["should"],
            explanation: {
              pt: "É um conselho para quem parece doente: *should*.",
              en: "It is advice for someone who looks ill: *should*."
            }
          },
          {
            id: "a2-obligation-advice-002",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "choice",
            prompt: "In this library you ___ eat. It isn't allowed.",
            options: ["mustn't", "don't have to", "needn't", "must"],
            answers: ["mustn't"],
            explanation: {
              pt: "Se não é permitido, usa-se *mustn't*. *Don't have to* diria só que não é preciso.",
              en: "If it isn't allowed, we use *mustn't*. *Don't have to* only means it isn't necessary."
            }
          },
          {
            id: "a2-obligation-advice-003",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "gap",
            prompt: "My sister ___ (have to) wear a uniform at work.",
            answers: ["has to"],
            explanation: { pt: "Com *she*, *have to* passa a *has to*.", en: "With *she*, *have to* becomes *has to*." }
          },
          {
            id: "a2-obligation-advice-004",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "order",
            tiles: ["you", "should", "drink", "more", "water"],
            end: ".",
            answers: ["You should drink more water"],
            explanation: {
              pt: "*Should* dá um conselho e o verbo a seguir vem sem *to*.",
              en: "*Should* gives advice, and the next verb has no *to*."
            }
          },
          {
            id: "a2-obligation-advice-005",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "fix",
            prompt: "You must to wear a seat belt.",
            answers: ["You must wear a seat belt.", "You have to wear a seat belt."],
            explanation: {
              pt: "Depois de *must* não se usa *to*. Com *have* é que se diz *have to*.",
              en: "We don't use *to* after *must*. We do say *have to*."
            }
          },
          {
            id: "a2-obligation-advice-006",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "choice",
            prompt: "It's Sunday, so I ___ get up early. I can sleep until ten.",
            options: ["mustn't", "have to", "must", "don't have to"],
            answers: ["don't have to"],
            explanation: {
              pt: "Não é preciso, mas também não é proibido: *don't have to*.",
              en: "It isn't necessary, but it isn't forbidden: *don't have to*."
            }
          },
          {
            id: "a2-obligation-advice-007",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "gap",
            prompt: "___ (we / have to) pay now or later?",
            answers: ["do we have to"],
            explanation: {
              pt: "*Have to* faz as perguntas com *do*: *Do we have to*.",
              en: "*Have to* makes questions with *do*: *Do we have to*."
            }
          },
          {
            id: "a2-obligation-advice-008",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "translate",
            prompt: "Devias descansar.",
            answers: [
              "You should rest.",
              "You should relax.",
              "You should have a rest.",
              "You should get some rest.",
              "You should take a rest.",
              "You ought to rest."
            ],
            explanation: {
              pt: "\"Devias\" é um conselho: *You should*, sem *to* a seguir.",
              en: "This is advice: *You should*, without *to* after it."
            }
          },
          {
            id: "a2-obligation-advice-009",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "fix",
            prompt: "He have to work on Saturday.",
            answers: ["He has to work on Saturday.", "He had to work on Saturday."],
            explanation: { pt: "Com *he*, usa-se *has to*.", en: "With *he*, we use *has to*." }
          },
          {
            id: "a2-obligation-advice-010",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "choice",
            prompt: "Yesterday I ___ go to the dentist.",
            options: ["have to", "should", "had to", "must"],
            answers: ["had to"],
            explanation: {
              pt: "*Must* não tem passado. Para ontem usa-se *had to*.",
              en: "*Must* has no past form. For yesterday we use *had to*."
            }
          },
          {
            id: "a2-obligation-advice-011",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "gap",
            prompt: "You ___ (not / need) to bring any food. We have lots.",
            answers: ["don't need", "do not need"],
            explanation: {
              pt: "Não é preciso: *don't need to*. Também se podia dizer *needn't bring*.",
              en: "It isn't necessary: *don't need to*. We can also say *needn't bring*."
            }
          },
          {
            id: "a2-obligation-advice-012",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "order",
            tiles: ["you", "don't", "have", "to", "wait", "for", "me"],
            end: ".",
            answers: ["You don't have to wait for me"],
            explanation: {
              pt: "*Don't have to* é \"não é preciso\". *Wait* leva *for*.",
              en: "*Don't have to* means it isn't necessary. *Wait* takes *for*."
            }
          },
          {
            id: "a2-obligation-advice-013",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "choice",
            prompt: "What do you think? ___ I buy the red one or the blue one?",
            options: ["Have", "Should", "Do", "Am"],
            answers: ["Should"],
            explanation: { pt: "Para pedir um conselho usa-se *Should I...?*", en: "To ask for advice we use *Should I...?*" }
          },
          {
            id: "a2-obligation-advice-014",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "fix",
            prompt: "You should to go to bed earlier.",
            answers: ["You should go to bed earlier."],
            explanation: {
              pt: "Depois de *should*, o verbo vem sem *to*: *should go*.",
              en: "After *should*, the verb has no *to*: *should go*."
            }
          },
          {
            id: "a2-obligation-advice-015",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "gap",
            prompt: "There isn't any milk. We ___ (need) to buy some.",
            answers: ["need"],
            explanation: {
              pt: "*Need to* + verbo diz que é preciso. Com *we* não leva -s.",
              en: "*Need to* + verb says something is necessary. With *we* it has no -s."
            }
          },
          {
            id: "a2-obligation-advice-016",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "choice",
            prompt: "You ___ forget your passport! You can't travel without it.",
            options: ["mustn't", "don't have to", "needn't", "should"],
            answers: ["mustn't"],
            explanation: { pt: "É muito importante não esquecer: *mustn't*.", en: "It is very important not to forget: *mustn't*." }
          },
          {
            id: "a2-obligation-advice-017",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "order",
            tiles: ["do", "you", "have", "to", "work", "tomorrow"],
            end: "?",
            answers: ["Do you have to work tomorrow"],
            explanation: {
              pt: "*Have to* faz a pergunta com *do*, como os outros verbos.",
              en: "*Have to* makes the question with *do*, like other verbs."
            }
          },
          {
            id: "a2-obligation-advice-018",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "translate",
            prompt: "Não tens de pagar.",
            answers: [
              "You don't have to pay.",
              "You don't need to pay.",
              "You needn't pay.",
              "You do not have to pay.",
              "You do not need to pay."
            ],
            explanation: {
              pt: "\"Não tens de\" é *don't have to*. *Mustn't pay* seria \"estás proibido de pagar\".",
              en: "It isn't necessary: *don't have to*. *Mustn't pay* would mean it isn't allowed."
            }
          },
          {
            id: "a2-obligation-advice-019",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "choice",
            prompt: "She ___ to study tonight because she has a test tomorrow.",
            options: ["must", "should", "can", "needs"],
            answers: ["needs"],
            explanation: {
              pt: "A seguir há *to*, por isso só serve *needs*. *Must, should* e *can* não levam *to*.",
              en: "There is *to* after the gap, so only *needs* works. *Must, should* and *can* don't take *to*."
            }
          },
          {
            id: "a2-obligation-advice-020",
            level: "A2",
            area: "grammar",
            topic: "obligation-advice",
            type: "gap",
            prompt: "I ___ (not / have to) work last Monday because it was a holiday.",
            answers: ["didn't have to", "did not have to"],
            explanation: {
              pt: "No passado, \"não tive de\" é *didn't have to*.",
              en: "In the past, the negative is *didn't have to*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "health-exercise",
        title: { pt: "Saúde e exercício", en: "Health and exercise" },
        words: [
          {
            id: "a2-word-have-a-cold",
            en: "have a cold",
            pt: "estar constipado",
            example: "Stay away, I have a cold!",
            examplePt: "Não te aproximes, estou constipado!"
          },
          {
            id: "a2-word-cough",
            en: "cough",
            pt: "tosse, tossir",
            example: "This cough doesn't stop.",
            examplePt: "Esta tosse não passa."
          },
          {
            id: "a2-word-toothache",
            en: "toothache",
            pt: "dor de dentes",
            example: "He can't eat because he has toothache.",
            examplePt: "Ele não consegue comer porque tem dor de dentes."
          },
          {
            id: "a2-word-stomach-ache",
            en: "stomach ache",
            pt: "dor de barriga",
            example: "Too many sweets give me a stomach ache.",
            examplePt: "Doces a mais dão-me dor de barriga."
          },
          {
            id: "a2-word-feel-sick",
            en: "feel sick",
            pt: "estar enjoado",
            example: "I feel sick in the back of the car.",
            examplePt: "Fico enjoado no banco de trás do carro."
          },
          {
            id: "a2-word-healthy",
            en: "healthy",
            pt: "saudável",
            example: "Fruit is a healthy snack.",
            examplePt: "A fruta é um lanche saudável."
          },
          {
            id: "a2-word-do-exercise",
            en: "do exercise",
            pt: "fazer exercício",
            example: "My dad does exercise every morning.",
            examplePt: "O meu pai faz exercício todas as manhãs."
          },
          {
            id: "a2-word-rest",
            en: "rest",
            pt: "descansar",
            example: "You need to rest after the match.",
            examplePt: "Precisas de descansar depois do jogo."
          },
          {
            id: "a2-word-tablet",
            en: "tablet",
            pt: "comprimido",
            example: "Take this tablet before bed.",
            examplePt: "Toma este comprimido antes de dormir."
          },
          {
            id: "a2-word-nurse",
            en: "nurse",
            pt: "enfermeiro",
            example: "The nurse was very kind.",
            examplePt: "O enfermeiro foi muito simpático."
          }
        ],
        exercises: [
          {
            id: "a2-health-exercise-001",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "match",
            pairsLang: "pt",
            pairs: [["cough", "tosse"], ["toothache", "dor de dentes"], ["tablet", "comprimido"], ["nurse", "enfermeiro"]],
            explanation: {
              pt: "*Tooth* é um dente e o plural é *teeth*. *Ache* é uma dor que dura.",
              en: "One *tooth*, two *teeth*. An *ache* is a pain that continues."
            }
          },
          {
            id: "a2-health-exercise-002",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "choice",
            prompt: "I have a ___. My nose is red and I need a tissue.",
            options: ["toothache", "tablet", "cold", "constipation"],
            answers: ["cold"],
            explanation: {
              pt: "\"Estar constipado\" é *have a cold*. *Constipation* é um falso amigo: é prisão de ventre.",
              en: "When your nose is red and wet, you have a *cold*. *Constipation* is a different problem, in the stomach."
            }
          },
          {
            id: "a2-health-exercise-003",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "gap",
            prompt: "I ate too much cake, and now I have a stomach ___.",
            hint: { pt: "Começa por a.", en: "It starts with a." },
            answers: ["ache"],
            explanation: {
              pt: "Dor de barriga é *stomach ache*. *Ache* junta-se a outras partes do corpo: *headache, toothache*.",
              en: "A pain in your stomach is a *stomach ache*. We also say *headache* and *toothache*."
            }
          },
          {
            id: "a2-health-exercise-004",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "choice",
            prompt: "Walking every day is good for you. It's a ___ habit.",
            options: ["tired", "healthy", "health", "sick"],
            answers: ["healthy"],
            explanation: {
              pt: "Antes do nome *habit* é preciso o adjetivo: *healthy*. *Health* é o nome: \"saúde\".",
              en: "Before the noun *habit* we need the adjective: *healthy*. *Health* is the noun."
            }
          },
          {
            id: "a2-health-exercise-005",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "order",
            tiles: ["the", "doctor", "told", "me", "to", "rest", "for", "two", "days"],
            end: ".",
            answers: ["The doctor told me to rest for two days"],
            explanation: {
              pt: "*Rest* é descansar. O resto de alguma coisa também é *the rest*.",
              en: "To *rest* is to stop and relax."
            }
          },
          {
            id: "a2-health-exercise-006",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "fix",
            prompt: "I make exercise twice a week.",
            answers: [
              "I do exercise twice a week.",
              "I get exercise twice a week.",
              "I take exercise twice a week.",
              "I exercise twice a week."
            ],
            explanation: {
              pt: "\"Fazer exercício\" é *do exercise*, e não *make*.",
              en: "The correct verb is *do*: *do exercise*, not *make*."
            }
          },
          {
            id: "a2-health-exercise-007",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "gap",
            prompt: "Take one ___ with water after lunch.",
            hint: { pt: "Começa por t.", en: "It starts with t." },
            answers: ["tablet"],
            explanation: {
              pt: "Um comprimido é *tablet* ou *pill*. É a mesma palavra que o aparelho.",
              en: "A small, solid piece of medicine is a *tablet* or a *pill*."
            }
          },
          {
            id: "a2-health-exercise-008",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["feel sick", "have a bad feeling in your stomach"],
              ["rest", "stop working and relax"],
              ["nurse", "a person who looks after people in hospital"],
              ["healthy", "strong and not ill"]
            ],
            explanation: {
              pt: "No inglês britânico, *feel sick* é estar enjoado. Estar doente é *be ill*.",
              en: "In British English, *feel sick* is about your stomach. *Be ill* means not healthy."
            }
          },
          {
            id: "a2-health-exercise-009",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "choice",
            prompt: "I have ___. I need to see a dentist.",
            options: ["toothache", "a headache", "a cough", "a cold"],
            answers: ["toothache"],
            explanation: { pt: "O dentista trata dos dentes: *toothache*.", en: "A dentist looks after your teeth: *toothache*." }
          },
          {
            id: "a2-health-exercise-010",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "translate",
            prompt: "Estou constipado.",
            answers: ["I have a cold.", "I've got a cold.", "I have got a cold."],
            explanation: {
              pt: "Em inglês \"tem-se\" uma constipação: *I have a cold*. *I'm cold* seria \"tenho frio\".",
              en: "We say *I have a cold*. *I'm cold* means you need a jacket."
            }
          },
          {
            id: "a2-health-exercise-011",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "gap",
            prompt: "He smokes a lot and has a terrible ___. You can hear him at night.",
            hint: { pt: "Começa por cou.", en: "It starts with cou." },
            answers: ["cough"],
            explanation: {
              pt: "Tosse é *cough*. Pronuncia-se \"cof\", apesar da escrita.",
              en: "The noise from your throat when you are ill is a *cough*. It sounds like *off* with a c."
            }
          },
          {
            id: "a2-health-exercise-012",
            level: "A2",
            area: "vocabulary",
            topic: "health-exercise",
            type: "choice",
            prompt: "I ___ sick on this boat. Can we go back?",
            options: ["have", "do", "hurt", "feel"],
            answers: ["feel"],
            explanation: { pt: "Estar enjoado é *feel sick*.", en: "When your stomach feels bad, you *feel sick*." }
          }
        ]
      }
    },
    {
      id: "a2-10",
      headline: undefined,
      title: { pt: "O que estava a acontecer", en: "What was happening" },
      grammar: {
        topic: "past-continuous",
        title: { pt: "Past continuous e past simple", en: "Past continuous and past simple" },
        lesson: {
          points: [
            {
              pt: "O past continuous faz-se com *was / were* + verbo com -ing. É o nosso \"estava a fazer\": *At ten, I was sleeping* = às dez, eu estava a dormir.",
              en: "We make the past continuous with *was / were* + verb with -ing. Use it for an action in progress at a past moment: *At ten, I was sleeping*."
            },
            {
              pt: "Muitas vezes, uma ação longa é interrompida por uma curta. A longa vai para o past continuous e a curta para o past simple: *I was cooking when the phone rang*.",
              en: "Often, a short action interrupts a long one. The long action is in the past continuous and the short one in the past simple: *I was cooking when the phone rang*."
            },
            {
              pt: "*While* costuma vir antes da ação longa e *when* antes da curta. Verbos de estado, como *know, want* e *like*, ficam no past simple: *I knew the answer*.",
              en: "We often use *while* before the long action and *when* before the short one. State verbs, like *know, want* and *like*, stay in the past simple: *I knew the answer*."
            }
          ],
          examples: [
            {
              en: "It was snowing when we woke up.",
              pt: "Estava a nevar quando acordámos.",
              note: { pt: "A neve já caía antes.", en: "The snow started before that." }
            },
            {
              en: "What were you doing at six?",
              pt: "O que estavas a fazer às seis?",
              note: { pt: "Num momento do passado.", en: "At one moment in the past." }
            },
            {
              en: "He fell while he was running.",
              pt: "Ele caiu enquanto corria.",
              note: { pt: "*Fell* é a ação curta.", en: "*Fell* is the short action." }
            },
            {
              en: "They weren't listening.",
              pt: "Eles não estavam a ouvir.",
              note: { pt: "Negativa: *wasn't, weren't*.", en: "Negative: *wasn't, weren't*." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-past-continuous-001",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "choice",
            prompt: "At eight o'clock last night, I ___ dinner.",
            options: ["was having", "were having", "am having", "have"],
            answers: ["was having"],
            explanation: {
              pt: "A ação estava a decorrer às oito: *was* + -ing. Com *I* usa-se *was*.",
              en: "The action was in progress at eight: *was* + -ing. With *I* we use *was*."
            }
          },
          {
            id: "a2-past-continuous-002",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "gap",
            prompt: "They ___ (play) football when it started to rain.",
            answers: ["were playing"],
            explanation: {
              pt: "O jogo já decorria quando começou a chover: *were playing*.",
              en: "The game was in progress when the rain started: *were playing*."
            }
          },
          {
            id: "a2-past-continuous-003",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "choice",
            prompt: "I was walking home when I ___ an old friend.",
            options: ["was meeting", "meet", "have met", "met"],
            answers: ["met"],
            explanation: {
              pt: "O encontro é a ação curta, que interrompe: past simple, *met*.",
              en: "Meeting is the short action that interrupts: past simple, *met*."
            }
          },
          {
            id: "a2-past-continuous-004",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "order",
            tiles: ["what", "were", "you", "doing", "at", "nine", "o'clock"],
            end: "?",
            answers: ["What were you doing at nine o'clock", "At nine o'clock what were you doing"],
            explanation: {
              pt: "Na pergunta, *were* vem antes de *you*: *What were you doing?*",
              en: "In the question, *were* goes before *you*: *What were you doing?*"
            }
          },
          {
            id: "a2-past-continuous-005",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "fix",
            prompt: "She were reading when I arrived.",
            answers: ["She was reading when I arrived."],
            explanation: {
              pt: "Com *she* usa-se *was*. *Were* é para *you, we, they*.",
              en: "With *she* we use *was*. *Were* is for *you, we, they*."
            }
          },
          {
            id: "a2-past-continuous-006",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "gap",
            prompt: "The phone rang while I ___ (have) a shower.",
            answers: ["was having"],
            explanation: {
              pt: "Depois de *while* vem a ação longa: *was having*.",
              en: "After *while* comes the long action: *was having*."
            }
          },
          {
            id: "a2-past-continuous-007",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "choice",
            prompt: "___ I was cooking, the lights went out.",
            options: ["Until", "Then", "While", "During"],
            answers: ["While"],
            explanation: {
              pt: "Antes de sujeito e verbo usa-se *while*. *During* vem antes de um nome: *during dinner*.",
              en: "Before a subject and verb we use *while*. *During* goes before a noun: *during dinner*."
            }
          },
          {
            id: "a2-past-continuous-008",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "translate",
            prompt: "Estava a chover.",
            answers: ["It was raining."],
            explanation: {
              pt: "\"Estava a\" + verbo é *was* + -ing. O sujeito *It* é obrigatório.",
              en: "For an action in progress in the past we use *was* + -ing. The subject *It* is necessary."
            }
          },
          {
            id: "a2-past-continuous-009",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "gap",
            prompt: "We ___ (not / sleep) when you called. We were watching a film.",
            answers: ["weren't sleeping", "were not sleeping"],
            explanation: { pt: "A negativa é *weren't* + -ing.", en: "The negative is *weren't* + -ing." }
          },
          {
            id: "a2-past-continuous-010",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "choice",
            prompt: "Why ___ when I saw you?",
            options: ["was you crying", "were you crying", "you were crying", "did you crying"],
            answers: ["were you crying"],
            explanation: { pt: "Na pergunta, *were* passa para antes de *you*.", en: "In the question, *were* moves before *you*." }
          },
          {
            id: "a2-past-continuous-011",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "fix",
            prompt: "I was seeing a snake and I ran away.",
            answers: ["I saw a snake and I ran away.", "I saw a snake and ran away."],
            explanation: {
              pt: "Ver a cobra foi um momento curto: *saw*. *See* raramente se usa com -ing.",
              en: "Seeing the snake was a short moment: *saw*. We rarely use *see* with -ing."
            }
          },
          {
            id: "a2-past-continuous-012",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "order",
            tiles: ["he", "was", "driving", "too", "fast", "when", "he", "crashed"],
            end: ".",
            answers: [
              "He was driving too fast when he crashed",
              "When he crashed he was driving too fast",
              "He crashed when he was driving too fast",
              "When he was driving too fast he crashed"
            ],
            explanation: {
              pt: "A ação longa é *was driving* e a curta, que a interrompe, é *crashed*.",
              en: "The long action is *was driving*, and the short one that ends it is *crashed*."
            }
          },
          {
            id: "a2-past-continuous-013",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "gap",
            prompt: "Nina ___ (break) her leg while she was skiing.",
            answers: ["broke"],
            explanation: {
              pt: "Partir a perna é a ação curta: past simple, *broke*.",
              en: "Breaking her leg is the short action: past simple, *broke*."
            }
          },
          {
            id: "a2-past-continuous-014",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "choice",
            prompt: "\"Were they working?\" \"No, they ___.\"",
            options: ["weren't", "didn't", "wasn't", "aren't"],
            answers: ["weren't"],
            explanation: {
              pt: "A resposta curta repete o auxiliar da pergunta: *were*, *weren't*.",
              en: "The short answer repeats the auxiliary in the question: *were*, *weren't*."
            }
          },
          {
            id: "a2-past-continuous-015",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "gap",
            prompt: "What ___ (you / do) at midnight last night? I called, but you didn't answer.",
            answers: ["were you doing"],
            explanation: {
              pt: "Pergunta-se o que decorria naquele momento: *were you doing*.",
              en: "We are asking what was in progress at that moment: *were you doing*."
            }
          },
          {
            id: "a2-past-continuous-016",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "order",
            tiles: ["I", "read", "a", "magazine", "while", "I", "was", "waiting"],
            end: ".",
            answers: [
              "I read a magazine while I was waiting",
              "While I was waiting I read a magazine",
              "I was waiting while I read a magazine",
              "While I read a magazine I was waiting"
            ],
            explanation: {
              pt: "*While* vem antes da ação que estava a decorrer: *I was waiting*.",
              en: "*While* goes before the action in progress: *I was waiting*."
            }
          },
          {
            id: "a2-past-continuous-017",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "fix",
            prompt: "When I got up this morning, the sun shining.",
            answers: ["When I got up this morning, the sun was shining.", "When I got up this morning the sun was shining."],
            explanation: {
              pt: "Falta o verbo *be*: *was shining*. O -ing sozinho não chega.",
              en: "The verb *be* is missing: *was shining*. The -ing form isn't enough alone."
            }
          },
          {
            id: "a2-past-continuous-018",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "translate",
            prompt: "O que estavas a fazer?",
            answers: ["What were you doing?"],
            explanation: { pt: "Com *you* usa-se *were*, antes do sujeito.", en: "With *you* we use *were*, before the subject." }
          },
          {
            id: "a2-past-continuous-019",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "choice",
            prompt: "I ___ the answer, so I put up my hand.",
            options: ["was knowing", "am knowing", "were knowing", "knew"],
            answers: ["knew"],
            explanation: {
              pt: "*Know* é um estado, por isso não se usa com -ing: *knew*.",
              en: "*Know* is a state, so we don't use it with -ing: *knew*."
            }
          },
          {
            id: "a2-past-continuous-020",
            level: "A2",
            area: "grammar",
            topic: "past-continuous",
            type: "gap",
            prompt: "It was a lovely day. People were swimming and children ___ (build) sandcastles.",
            answers: ["were building"],
            explanation: {
              pt: "Descreve-se o que estava a acontecer. O plural de *child* é *children*, por isso *were*.",
              en: "We are describing what was in progress. *Children* is plural, so we use *were*."
            }
          }
        ]
      },
      vocabulary: {
        topic: "weather",
        title: { pt: "Tempo", en: "Weather" },
        words: [
          {
            id: "a2-word-cloudy",
            en: "cloudy",
            pt: "nublado",
            example: "It's cloudy, but it isn't cold.",
            examplePt: "Está nublado, mas não está frio."
          },
          {
            id: "a2-word-foggy",
            en: "foggy",
            pt: "com nevoeiro",
            example: "Drive slowly when it's foggy.",
            examplePt: "Conduz devagar quando há nevoeiro."
          },
          {
            id: "a2-word-windy",
            en: "windy",
            pt: "ventoso",
            example: "It's always windy on this beach.",
            examplePt: "Está sempre vento nesta praia."
          },
          {
            id: "a2-word-storm",
            en: "storm",
            pt: "tempestade",
            example: "The storm broke two windows.",
            examplePt: "A tempestade partiu duas janelas."
          },
          {
            id: "a2-word-lightning",
            en: "lightning",
            pt: "relâmpagos",
            example: "My dog is afraid of lightning.",
            examplePt: "O meu cão tem medo dos relâmpagos."
          },
          {
            id: "a2-word-wet",
            en: "wet",
            pt: "molhado",
            example: "Don't sit there, the chair is wet.",
            examplePt: "Não te sentes aí, a cadeira está molhada."
          },
          {
            id: "a2-word-dry",
            en: "dry",
            pt: "seco",
            example: "The summer was hot and dry.",
            examplePt: "O verão foi quente e seco."
          },
          {
            id: "a2-word-ice",
            en: "ice",
            pt: "gelo",
            example: "There was ice on the lake.",
            examplePt: "Havia gelo no lago."
          },
          {
            id: "a2-word-degrees",
            en: "degrees",
            pt: "graus",
            example: "It was minus five degrees last night.",
            examplePt: "Estiveram cinco graus negativos ontem à noite."
          },
          {
            id: "a2-word-umbrella",
            en: "umbrella",
            pt: "guarda-chuva",
            example: "I left my umbrella on the bus.",
            examplePt: "Deixei o guarda-chuva no autocarro."
          }
        ],
        exercises: [
          {
            id: "a2-weather-001",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "match",
            pairsLang: "pt",
            pairs: [["cloudy", "nublado"], ["dry", "seco"], ["storm", "tempestade"], ["ice", "gelo"]],
            explanation: {
              pt: "Muitos adjetivos do tempo fazem-se com -y: *cloud, cloudy; wind, windy; sun, sunny*.",
              en: "Many weather adjectives end in -y: *cloud, cloudy; wind, windy; sun, sunny*."
            }
          },
          {
            id: "a2-weather-002",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "choice",
            prompt: "I couldn't see the road because it was very ___.",
            options: ["dry", "warm", "foggy", "windy"],
            answers: ["foggy"],
            explanation: { pt: "O que não deixa ver é o nevoeiro: *foggy*.", en: "You can't see well when it is *foggy*." }
          },
          {
            id: "a2-weather-003",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "gap",
            prompt: "It's going to rain. Take your ___ with you.",
            hint: { pt: "Começa por u.", en: "It starts with u." },
            answers: ["umbrella"],
            explanation: {
              pt: "O guarda-chuva é *umbrella*. Começa por som de vogal: *an umbrella*.",
              en: "You use an *umbrella* in the rain. It starts with a vowel sound: *an umbrella*."
            }
          },
          {
            id: "a2-weather-004",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "choice",
            prompt: "It ___ a lot in this part of the country.",
            options: ["raining", "rains", "rain", "is rain"],
            answers: ["rains"],
            explanation: {
              pt: "É um facto habitual: present simple. Com *it*, o verbo leva -s.",
              en: "It is a general fact: present simple. With *it*, the verb takes -s."
            }
          },
          {
            id: "a2-weather-005",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "order",
            tiles: ["what", "is", "the", "weather", "like", "today"],
            end: "?",
            answers: ["What is the weather like today"],
            explanation: {
              pt: "*What is ... like?* pergunta como está. Não se diz *How is the weather like?*",
              en: "*What is ... like?* asks for a description. We don't say *How is the weather like?*"
            }
          },
          {
            id: "a2-weather-006",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "fix",
            prompt: "It makes very cold in January.",
            answers: ["It is very cold in January.", "It gets very cold in January.", "It's very cold in January."],
            explanation: {
              pt: "Em português \"faz frio\", mas em inglês usa-se *be*: *It is cold*.",
              en: "We use *be* for the weather, not *make*: *It is cold*."
            }
          },
          {
            id: "a2-weather-007",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "gap",
            prompt: "My hat flew away because it was so ___.",
            hint: { pt: "Começa por w.", en: "It starts with w." },
            answers: ["windy"],
            explanation: { pt: "Quem levou o chapéu foi o vento: *windy*.", en: "The wind took the hat, so it was *windy*." }
          },
          {
            id: "a2-weather-008",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["lightning", "a bright light in the sky during a storm"],
              ["foggy", "with thick cloud near the ground"],
              ["wet", "covered with water"],
              ["degrees", "the units we use for temperature"]
            ],
            explanation: {
              pt: "*Lightning* é o clarão; o trovão, o barulho, é *thunder*.",
              en: "*Lightning* is the light, and *thunder* is the noise."
            }
          },
          {
            id: "a2-weather-009",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "choice",
            prompt: "It's 30 ___ today. Let's go to the beach!",
            options: ["degrees", "grades", "temperatures", "heats"],
            answers: ["degrees"],
            explanation: {
              pt: "Os graus de temperatura são *degrees*. *Grades* são notas ou classificações.",
              en: "We measure temperature in *degrees*. *Grades* are for school results."
            }
          },
          {
            id: "a2-weather-010",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "translate",
            prompt: "Está muito vento hoje.",
            answers: [
              "It's very windy today.",
              "It's really windy today.",
              "There's a lot of wind today.",
              "Today, it's very windy.",
              "Today, it's really windy.",
              "Today it's very windy.",
              "Today it's really windy."
            ],
            explanation: {
              pt: "O mais natural é *It's very windy*, com o adjetivo e o sujeito *It*.",
              en: "The most natural sentence is *It's very windy*, with the adjective and the subject *It*."
            }
          },
          {
            id: "a2-weather-011",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "gap",
            prompt: "My shoes are ___ because I walked in the rain.",
            hint: { pt: "Começa por w.", en: "It starts with w." },
            answers: ["wet"],
            explanation: {
              pt: "\"Molhado\" é *wet*. O contrário é *dry*.",
              en: "Something covered with water is *wet*. The opposite is *dry*."
            }
          },
          {
            id: "a2-weather-012",
            level: "A2",
            area: "vocabulary",
            topic: "weather",
            type: "choice",
            prompt: "Be careful! There's ___ on the road and cars can't stop easily.",
            options: ["an ice", "icy", "lightning", "ice"],
            answers: ["ice"],
            explanation: {
              pt: "Depois de *There's* é preciso um nome. *Ice* não se conta, por isso não leva *an*.",
              en: "After *There's* we need a noun. *Ice* is uncountable, so it doesn't take *an*."
            }
          }
        ]
      }
    },
    {
      id: "a2-11",
      headline: undefined,
      title: { pt: "Gostos e planos", en: "Likes and plans" },
      grammar: {
        topic: "gerund-infinitive",
        title: { pt: "Gerúndio e infinitivo", en: "Gerund and infinitive" },
        lesson: {
          points: [
            {
              pt: "Depois de alguns verbos usa-se -ing: *enjoy, finish, mind, stop, hate, love*. Por exemplo: *I enjoy reading*. Também se usa em *go swimming, go shopping*.",
              en: "After some verbs we use -ing: *enjoy, finish, mind, stop, hate, love*. For example: *I enjoy reading*. We also use it in *go swimming, go shopping*."
            },
            {
              pt: "Depois de outros usa-se *to* + verbo: *want, need, decide, hope, learn, would like*. Por exemplo: *I want to go*. Atenção: *I like swimming*, mas *I would like to swim now*.",
              en: "After others we use *to* + verb: *want, need, decide, hope, learn, would like*. For example: *I want to go*. Careful: *I like swimming*, but *I would like to swim now*."
            },
            {
              pt: "Depois de uma preposição usa-se -ing: *good at drawing, thanks for coming*. Para dizer com que objetivo, usa *to* + verbo, e nunca *for*: *I went out to buy bread*.",
              en: "After a preposition we use -ing: *good at drawing, thanks for coming*. To give a purpose, use *to* + verb, never *for*: *I went out to buy bread*."
            }
          ],
          examples: [
            {
              en: "We enjoy walking in the hills.",
              pt: "Gostamos de caminhar nos montes.",
              note: { pt: "*Enjoy* + -ing.", en: "*Enjoy* + -ing." }
            },
            {
              en: "She wants to be a vet.",
              pt: "Ela quer ser veterinária.",
              note: { pt: "*Want* + *to*.", en: "*Want* + *to*." }
            },
            {
              en: "Thanks for waiting.",
              pt: "Obrigado por esperares.",
              note: { pt: "Preposição + -ing.", en: "Preposition + -ing." }
            },
            {
              en: "He called to say sorry.",
              pt: "Ele ligou para pedir desculpa.",
              note: { pt: "\"Para\" + verbo é só *to*.", en: "Purpose: only *to*." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-gerund-infinitive-001",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "choice",
            prompt: "I enjoy ___ to music.",
            options: ["listen", "to listening", "listening", "to listen"],
            answers: ["listening"],
            explanation: { pt: "Depois de *enjoy* usa-se sempre -ing.", en: "After *enjoy* we always use -ing." }
          },
          {
            id: "a2-gerund-infinitive-002",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "gap",
            prompt: "We want ___ (visit) the castle.",
            answers: ["to visit"],
            explanation: { pt: "Depois de *want* usa-se *to* + verbo.", en: "After *want* we use *to* + verb." }
          },
          {
            id: "a2-gerund-infinitive-003",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "choice",
            prompt: "She's very good at ___.",
            options: ["drew", "drawing", "draw", "to draw"],
            answers: ["drawing"],
            explanation: {
              pt: "*At* é uma preposição, e depois de uma preposição usa-se -ing.",
              en: "*At* is a preposition, and after a preposition we use -ing."
            }
          },
          {
            id: "a2-gerund-infinitive-004",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "fix",
            prompt: "I would like going to Japan one day.",
            answers: ["I would like to go to Japan one day.", "I'd like to go to Japan one day."],
            explanation: {
              pt: "*Would like* é um desejo e pede *to* + verbo: *would like to go*.",
              en: "*Would like* is a wish, and it takes *to* + verb: *would like to go*."
            }
          },
          {
            id: "a2-gerund-infinitive-005",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "order",
            tiles: ["he", "decided", "to", "learn", "the", "violin"],
            end: ".",
            answers: ["He decided to learn the violin"],
            explanation: { pt: "Depois de *decide* usa-se *to* + verbo.", en: "After *decide* we use *to* + verb." }
          },
          {
            id: "a2-gerund-infinitive-006",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "gap",
            prompt: "Have you finished ___ (do) your homework?",
            answers: ["doing"],
            explanation: {
              pt: "Depois de *finish* usa-se -ing: *finished doing*.",
              en: "After *finish* we use -ing: *finished doing*."
            }
          },
          {
            id: "a2-gerund-infinitive-007",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "choice",
            prompt: "I went to the shop ___ some milk.",
            options: ["to buy", "for buy", "for to buy", "buy"],
            answers: ["to buy"],
            explanation: {
              pt: "Para dizer o objetivo usa-se só *to* + verbo. O nosso \"para\" não é *for* antes de um verbo.",
              en: "To give a purpose we only use *to* + verb, never *for* + verb."
            }
          },
          {
            id: "a2-gerund-infinitive-008",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "translate",
            prompt: "Eu gosto de nadar.",
            answers: ["I like swimming.", "I like to swim.", "I enjoy swimming."],
            explanation: {
              pt: "*Like* pode levar -ing ou *to*. O mais comum, no inglês britânico, é *I like swimming*.",
              en: "*Like* can take -ing or *to*. In British English, *I like swimming* is the most common."
            }
          },
          {
            id: "a2-gerund-infinitive-009",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "gap",
            prompt: "I hope ___ (see) you soon.",
            answers: ["to see"],
            explanation: { pt: "Depois de *hope* usa-se *to* + verbo.", en: "After *hope* we use *to* + verb." }
          },
          {
            id: "a2-gerund-infinitive-010",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "fix",
            prompt: "She wants that I help her.",
            answers: ["She wants me to help her."],
            explanation: {
              pt: "Em português \"quer que eu ajude\", mas em inglês é *want* + pessoa + *to* + verbo.",
              en: "We don't use *that* after *want*. We say *want* + person + *to* + verb."
            }
          },
          {
            id: "a2-gerund-infinitive-011",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "choice",
            prompt: "Let's go ___ this weekend.",
            options: ["to cycling", "for cycle", "cycled", "cycling"],
            answers: ["cycling"],
            explanation: {
              pt: "Com atividades usa-se *go* + -ing: *go cycling*.",
              en: "With activities we use *go* + -ing: *go cycling*."
            }
          },
          {
            id: "a2-gerund-infinitive-012",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "order",
            tiles: ["would", "you", "like", "to", "come", "with", "us"],
            end: "?",
            answers: ["Would you like to come with us"],
            explanation: {
              pt: "*Would you like to* + verbo serve para convidar alguém.",
              en: "We use *Would you like to* + verb to invite someone."
            }
          },
          {
            id: "a2-gerund-infinitive-013",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "gap",
            prompt: "Thank you for ___ (help) me.",
            answers: ["helping"],
            explanation: {
              pt: "*For* é uma preposição, por isso o verbo vai para -ing.",
              en: "*For* is a preposition, so the verb takes -ing."
            }
          },
          {
            id: "a2-gerund-infinitive-014",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "fix",
            prompt: "I stopped to smoke last year, and I feel much better now.",
            answers: [
              "I stopped smoking last year, and I feel much better now.",
              "I stopped smoking last year and I feel much better now."
            ],
            explanation: {
              pt: "Deixar de fazer algo é *stop* + -ing. *Stop to smoke* seria parar para fumar.",
              en: "To end a habit is *stop* + -ing. *Stop to smoke* means pause in order to smoke."
            }
          },
          {
            id: "a2-gerund-infinitive-015",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "choice",
            prompt: "I don't mind ___ early.",
            options: ["get up", "got up", "getting up", "to get up"],
            answers: ["getting up"],
            explanation: {
              pt: "*I don't mind* é \"não me importo de\" e leva -ing.",
              en: "*I don't mind* means it isn't a problem for me, and it takes -ing."
            }
          },
          {
            id: "a2-gerund-infinitive-016",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "gap",
            prompt: "It's difficult ___ (understand) this teacher.",
            answers: ["to understand"],
            explanation: {
              pt: "Depois de *It's* + adjetivo usa-se *to* + verbo.",
              en: "After *It's* + adjective we use *to* + verb."
            }
          },
          {
            id: "a2-gerund-infinitive-017",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "order",
            tiles: ["my", "sister", "hates", "washing", "the", "dishes"],
            end: ".",
            answers: ["My sister hates washing the dishes"],
            explanation: { pt: "Depois de *hate* usa-se normalmente -ing.", en: "After *hate* we normally use -ing." }
          },
          {
            id: "a2-gerund-infinitive-018",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "choice",
            prompt: "My cousin is learning ___ a car.",
            options: ["for drive", "to drive", "to driving", "drive"],
            answers: ["to drive"],
            explanation: { pt: "Depois de *learn* usa-se *to* + verbo.", en: "After *learn* we use *to* + verb." }
          },
          {
            id: "a2-gerund-infinitive-019",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "translate",
            prompt: "Preciso de dormir.",
            answers: ["I need to sleep.", "I need to get some sleep.", "I need some sleep."],
            explanation: { pt: "Depois de *need* usa-se *to* + verbo. \"De\" não se traduz.", en: "After *need* we use *to* + verb." }
          },
          {
            id: "a2-gerund-infinitive-020",
            level: "A2",
            area: "grammar",
            topic: "gerund-infinitive",
            type: "gap",
            prompt: "___ (swim) is good for your back.",
            answers: ["Swimming", "To swim"],
            explanation: {
              pt: "Quando o verbo é o sujeito da frase, usa-se normalmente -ing.",
              en: "When a verb is the subject of a sentence, we normally use -ing."
            }
          }
        ]
      },
      vocabulary: {
        topic: "hobbies",
        title: { pt: "Passatempos", en: "Hobbies" },
        words: [
          {
            id: "a2-word-drawing",
            en: "drawing",
            pt: "desenho, desenhar",
            example: "Drawing helps me relax.",
            examplePt: "Desenhar ajuda-me a descontrair."
          },
          {
            id: "a2-word-gardening",
            en: "gardening",
            pt: "jardinagem",
            example: "My parents love gardening.",
            examplePt: "Os meus pais adoram jardinagem."
          },
          {
            id: "a2-word-fishing",
            en: "fishing",
            pt: "pesca",
            example: "We went fishing on the river.",
            examplePt: "Fomos à pesca no rio."
          },
          {
            id: "a2-word-chess",
            en: "chess",
            pt: "xadrez",
            example: "She learnt chess when she was six.",
            examplePt: "Ela aprendeu xadrez aos seis anos."
          },
          {
            id: "a2-word-sewing",
            en: "sewing",
            pt: "costura",
            example: "Sewing is slow but fun.",
            examplePt: "A costura é demorada, mas divertida."
          },
          {
            id: "a2-word-take-photos",
            en: "take photos",
            pt: "tirar fotografias",
            example: "Can I take photos in here?",
            examplePt: "Posso tirar fotografias aqui dentro?"
          },
          {
            id: "a2-word-play-the-guitar",
            en: "play the guitar",
            pt: "tocar guitarra",
            example: "He's learning to play the guitar.",
            examplePt: "Ele está a aprender a tocar guitarra."
          },
          {
            id: "a2-word-spend-time",
            en: "spend time",
            pt: "passar tempo",
            example: "I like to spend time with my cousins.",
            examplePt: "Gosto de passar tempo com os meus primos."
          },
          {
            id: "a2-word-be-interested-in",
            en: "be interested in",
            pt: "interessar-se por",
            example: "Are you interested in art?",
            examplePt: "Interessas-te por arte?"
          },
          {
            id: "a2-word-free-time",
            en: "free time",
            pt: "tempo livre",
            example: "I don't have much free time.",
            examplePt: "Não tenho muito tempo livre."
          }
        ],
        exercises: [
          {
            id: "a2-hobbies-001",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "match",
            pairsLang: "pt",
            pairs: [["sewing", "costura"], ["gardening", "jardinagem"], ["fishing", "pesca"], ["chess", "xadrez"]],
            explanation: {
              pt: "Muitos passatempos são verbos com -ing usados como nomes: *sew, sewing; fish, fishing*.",
              en: "Many hobbies are verbs with -ing that we use as nouns: *sew, sewing; fish, fishing*."
            }
          },
          {
            id: "a2-hobbies-002",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "choice",
            prompt: "My brother ___ the drums in a band.",
            options: ["plays", "touches", "makes", "does"],
            answers: ["plays"],
            explanation: {
              pt: "Tocar um instrumento é *play*. *Touch* é tocar com a mão.",
              en: "We *play* an instrument. *Touch* means put your hand on something."
            }
          },
          {
            id: "a2-hobbies-003",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "gap",
            prompt: "What do you like doing in your free ___?",
            hint: { pt: "Começa por t.", en: "It starts with t." },
            answers: ["time"],
            explanation: { pt: "Tempo livre é *free time*.", en: "The hours when you don't work or study are your *free time*." }
          },
          {
            id: "a2-hobbies-004",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "choice",
            prompt: "She ___ beautiful photos with her phone.",
            options: ["does", "draws", "plays", "takes"],
            answers: ["takes"],
            explanation: { pt: "Tirar uma fotografia é *take a photo*.", en: "The correct verb is *take*: *take a photo*." }
          },
          {
            id: "a2-hobbies-005",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "order",
            tiles: ["I", "spend", "a", "lot", "of", "time", "reading"],
            end: ".",
            answers: ["I spend a lot of time reading"],
            explanation: {
              pt: "*Spend time* + -ing: passar tempo a fazer algo.",
              en: "*Spend time* + -ing says how you use your time."
            }
          },
          {
            id: "a2-hobbies-006",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "fix",
            prompt: "I'm very interested on history.",
            answers: ["I'm very interested in history.", "I am very interested in history."],
            explanation: { pt: "A preposição é *in*: *interested in*.", en: "The preposition is *in*: *interested in*." }
          },
          {
            id: "a2-hobbies-007",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "gap",
            prompt: "My grandmother loves ___. She grows flowers and tomatoes.",
            hint: { pt: "Começa por g.", en: "It starts with g." },
            answers: ["gardening"],
            explanation: {
              pt: "Tratar de um jardim ou de uma horta é *gardening*.",
              en: "Looking after plants and flowers is *gardening*."
            }
          },
          {
            id: "a2-hobbies-008",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["drawing", "making pictures with a pencil"],
              ["sewing", "making or repairing clothes with a needle"],
              ["fishing", "trying to catch fish"],
              ["chess", "a board game with kings and queens"]
            ],
            explanation: {
              pt: "*Drawing* é desenhar com lápis; *painting* é pintar com tintas.",
              en: "We use a pencil for *drawing* and paint for *painting*."
            }
          },
          {
            id: "a2-hobbies-009",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "choice",
            prompt: "I usually ___ Sundays with my family.",
            options: ["make", "take", "spend", "pass"],
            answers: ["spend"],
            explanation: {
              pt: "Passar tempo é *spend*. *Pass* é passar por um sítio ou num exame.",
              en: "We *spend* time. We *pass* an exam or a place."
            }
          },
          {
            id: "a2-hobbies-010",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "translate",
            prompt: "Ela toca piano.",
            answers: ["She plays the piano.", "She plays piano."],
            explanation: {
              pt: "\"Tocar\" é *play*. Com instrumentos usa-se normalmente *the*.",
              en: "We *play* an instrument, and we normally use *the* before it."
            }
          },
          {
            id: "a2-hobbies-011",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "gap",
            prompt: "Do you want to play ___? You can have the white king and queen.",
            hint: { pt: "São cinco letras e começa por c.", en: "Five letters, starting with c." },
            answers: ["chess"],
            explanation: {
              pt: "Um jogo com rei e rainha, brancas e pretas, é xadrez: *chess*.",
              en: "The board game with white and black kings and queens is *chess*."
            }
          },
          {
            id: "a2-hobbies-012",
            level: "A2",
            area: "vocabulary",
            topic: "hobbies",
            type: "choice",
            prompt: "My hobby is ___. I've made three dresses this year.",
            options: ["chess", "sewing", "fishing", "gardening"],
            answers: ["sewing"],
            explanation: { pt: "Para fazer vestidos é preciso coser: *sewing*.", en: "You make dresses by *sewing*." }
          }
        ]
      }
    },
    {
      id: "a2-12",
      headline: undefined,
      title: { pt: "Com ou sem artigo", en: "With or without an article" },
      grammar: {
        topic: "articles",
        title: { pt: "Artigos: a, an, the", en: "Articles: a, an, the" },
        lesson: {
          points: [
            {
              pt: "Usa *a* ou *an* quando falas de uma coisa pela primeira vez e com profissões: *I bought a hat. She's a vet*. O que conta é o som: *an hour*, porque o h não se ouve, mas *a university*.",
              en: "Use *a* or *an* when you mention one thing for the first time and with jobs: *I bought a hat. She's a vet*. The sound decides: *an hour*, because the h is silent, but *a university*."
            },
            {
              pt: "Usa *the* quando se sabe de que coisa se fala, ou quando só há uma: *Close the door. The sun is hot. The best shop in town*.",
              en: "Use *the* when we know which thing you mean, or when there is only one: *Close the door. The sun is hot. The best shop in town*."
            },
            {
              pt: "Não uses artigo quando falas em geral (*I like music. Life is short*), nem com refeições, línguas e desportos (*have lunch, speak French, play tennis*), nem antes de *my, your, his*: *my car*, e nunca *the my car*.",
              en: "Don't use an article when you speak in general (*I like music. Life is short*), with meals, languages and sports (*have lunch, speak French, play tennis*), or before *my, your, his*: *my car*, never *the my car*."
            }
          ],
          examples: [
            {
              en: "He's an actor.",
              pt: "Ele é ator.",
              note: { pt: "Profissão: em inglês leva artigo.", en: "A job: we use an article." }
            },
            {
              en: "I saw a dog. The dog was lost.",
              pt: "Vi um cão. O cão estava perdido.",
              note: { pt: "Primeiro *a*, depois *the*.", en: "First *a*, then *the*." }
            },
            {
              en: "Cats sleep a lot.",
              pt: "Os gatos dormem muito.",
              note: { pt: "Os gatos em geral: sem artigo.", en: "Cats in general: no article." }
            },
            {
              en: "What time is dinner?",
              pt: "A que horas é o jantar?",
              note: { pt: "Refeições: sem artigo.", en: "Meals: no article." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-articles-001",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "choice",
            prompt: "My aunt is ___ engineer.",
            options: ["an", "a", "the", "some"],
            answers: ["an"],
            explanation: {
              pt: "Com profissões usa-se artigo. *Engineer* começa por som de vogal: *an*.",
              en: "We use an article with jobs. *Engineer* starts with a vowel sound: *an*."
            }
          },
          {
            id: "a2-articles-002",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "choice",
            prompt: "I'm not a cat person. I love ___.",
            options: ["the dogs", "a dogs", "dog", "dogs"],
            answers: ["dogs"],
            explanation: {
              pt: "Fala-se dos cães em geral: plural, sem artigo.",
              en: "We mean dogs in general: plural, without an article."
            }
          },
          {
            id: "a2-articles-003",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "gap",
            prompt: "We waited for ___ hour.",
            hint: { pt: "Escolhe entre a e an.", en: "Choose a or an." },
            answers: ["an"],
            explanation: {
              pt: "O h de *hour* não se pronuncia, por isso começa por som de vogal: *an hour*.",
              en: "The h in *hour* is silent, so it starts with a vowel sound: *an hour*."
            }
          },
          {
            id: "a2-articles-004",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "order",
            tiles: ["she", "wants", "to", "be", "a", "nurse"],
            end: ".",
            answers: ["She wants to be a nurse"],
            explanation: {
              pt: "Em português diz-se \"ser enfermeira\", mas em inglês a profissão leva *a*.",
              en: "In English, a job takes *a*: *be a nurse*."
            }
          },
          {
            id: "a2-articles-005",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "fix",
            prompt: "The my phone is broken.",
            answers: ["My phone is broken."],
            explanation: {
              pt: "Antes de *my* não se usa artigo: \"o meu telemóvel\" é só *my phone*.",
              en: "We don't use an article before *my*: we just say *my phone*."
            }
          },
          {
            id: "a2-articles-006",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "gap",
            prompt: "I bought a shirt and a hat. ___ hat was very cheap.",
            hint: { pt: "Escolhe entre a e the.", en: "Choose a or the." },
            answers: ["the"],
            explanation: {
              pt: "Já se sabe de que chapéu se fala, por isso é *the*.",
              en: "We already know which hat we mean, so we use *the*."
            }
          },
          {
            id: "a2-articles-007",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "choice",
            prompt: "We had ___ at one o'clock.",
            options: ["a lunch", "lunches", "lunch", "the lunch"],
            answers: ["lunch"],
            explanation: { pt: "As refeições não levam artigo: *have lunch*.", en: "Meals don't take an article: *have lunch*." }
          },
          {
            id: "a2-articles-008",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "fix",
            prompt: "He is student at this school.",
            answers: ["He is a student at this school.", "He's a student at this school."],
            explanation: {
              pt: "Com um nome singular que se conta é preciso artigo: *a student*.",
              en: "A singular countable noun needs an article: *a student*."
            }
          },
          {
            id: "a2-articles-009",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "gap",
            prompt: "Be careful! ___ sun is very strong today.",
            hint: { pt: "Escolhe entre a e the.", en: "Choose a or the." },
            answers: ["the"],
            explanation: { pt: "Só há um sol, por isso usa-se *the*.", en: "There is only one sun, so we use *the*." }
          },
          {
            id: "a2-articles-010",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "choice",
            prompt: "Do you speak ___?",
            options: ["Portugueses", "Portuguese", "the Portuguese", "a Portuguese"],
            answers: ["Portuguese"],
            explanation: {
              pt: "As línguas não levam artigo e escrevem-se com maiúscula.",
              en: "Languages take no article, and they start with a capital letter."
            }
          },
          {
            id: "a2-articles-011",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "translate",
            prompt: "O Pedro é professor.",
            answers: ["Pedro is a teacher."],
            explanation: {
              pt: "Os nomes de pessoas não levam artigo, mas as profissões levam: *a teacher*.",
              en: "People's names take no article, but jobs do: *a teacher*."
            }
          },
          {
            id: "a2-articles-012",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "order",
            tiles: ["can", "you", "close", "the", "door", "behind", "you"],
            end: "?",
            answers: ["Can you close the door behind you"],
            explanation: { pt: "Sabe-se de que porta se fala: *the door*.", en: "We know which door it is: *the door*." }
          },
          {
            id: "a2-articles-013",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "gap",
            prompt: "It's ___ university with 5,000 students.",
            hint: { pt: "Escolhe entre a e an.", en: "Choose a or an." },
            answers: ["a"],
            explanation: {
              pt: "*University* começa por letra de vogal, mas pelo som \"iú\", que conta como consoante: *a*.",
              en: "*University* starts with a vowel letter but a *you* sound, so we use *a*."
            }
          },
          {
            id: "a2-articles-014",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "choice",
            prompt: "It's ___ restaurant in the town. Everything is delicious.",
            options: ["the best", "a best", "best", "an best"],
            answers: ["the best"],
            explanation: {
              pt: "Os superlativos levam *the*: só há um que é o melhor.",
              en: "Superlatives take *the*: only one is number one."
            }
          },
          {
            id: "a2-articles-015",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "fix",
            prompt: "I play the football every Saturday.",
            answers: ["I play football every Saturday."],
            explanation: {
              pt: "Os desportos não levam artigo: *play football*. Os instrumentos é que costumam levar.",
              en: "Sports take no article: *play football*. Instruments usually do."
            }
          },
          {
            id: "a2-articles-016",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "gap",
            prompt: "Can I have ___ apple, please?",
            hint: { pt: "Escolhe entre a e an.", en: "Choose a or an." },
            answers: ["an"],
            explanation: { pt: "*Apple* começa por som de vogal: *an apple*.", en: "*Apple* starts with a vowel sound: *an apple*." }
          },
          {
            id: "a2-articles-017",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "choice",
            prompt: "She goes to ___ by bus.",
            options: ["the work", "a work", "works", "work"],
            answers: ["work"],
            explanation: {
              pt: "Em expressões como *go to work* e *go to school* não se usa artigo.",
              en: "In phrases like *go to work* and *go to school* we don't use an article."
            }
          },
          {
            id: "a2-articles-018",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "fix",
            prompt: "The life is beautiful.",
            answers: ["Life is beautiful."],
            explanation: {
              pt: "Fala-se da vida em geral, por isso não leva *the*.",
              en: "We mean life in general, so there is no *the*."
            }
          },
          {
            id: "a2-articles-019",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "order",
            tiles: ["the", "moon", "is", "beautiful", "tonight"],
            end: ".",
            answers: ["The moon is beautiful tonight", "Tonight the moon is beautiful"],
            explanation: { pt: "Só há uma lua: *the moon*.", en: "There is only one moon: *the moon*." }
          },
          {
            id: "a2-articles-020",
            level: "A2",
            area: "grammar",
            topic: "articles",
            type: "translate",
            prompt: "Gosto de música.",
            answers: ["I like music.", "I enjoy music."],
            explanation: {
              pt: "Música em geral: sem artigo. O sujeito *I* é obrigatório.",
              en: "Music in general: no article. The subject *I* is necessary."
            }
          }
        ]
      },
      vocabulary: {
        topic: "clothes",
        title: { pt: "Roupa", en: "Clothes" },
        words: [
          {
            id: "a2-word-trousers",
            en: "trousers",
            pt: "calças",
            example: "These trousers are new.",
            examplePt: "Estas calças são novas."
          },
          {
            id: "a2-word-jumper",
            en: "jumper",
            pt: "camisola (de lã)",
            example: "My gran made this jumper.",
            examplePt: "A minha avó fez esta camisola."
          },
          {
            id: "a2-word-trainers",
            en: "trainers",
            pt: "ténis (calçado)",
            example: "I run in old trainers.",
            examplePt: "Corro com uns ténis velhos."
          },
          {
            id: "a2-word-socks",
            en: "socks",
            pt: "meias",
            example: "One of my socks has a hole.",
            examplePt: "Uma das minhas meias tem um buraco."
          },
          {
            id: "a2-word-gloves",
            en: "gloves",
            pt: "luvas",
            example: "Whose gloves are these?",
            examplePt: "De quem são estas luvas?"
          },
          {
            id: "a2-word-scarf",
            en: "scarf",
            pt: "cachecol, lenço",
            example: "This scarf is from Peru.",
            examplePt: "Este cachecol é do Peru."
          },
          {
            id: "a2-word-belt",
            en: "belt",
            pt: "cinto",
            example: "He wears a brown belt.",
            examplePt: "Ele usa um cinto castanho."
          },
          {
            id: "a2-word-wear",
            en: "wear",
            pt: "usar, vestir (ter vestido)",
            example: "We don't wear shoes in the house.",
            examplePt: "Não usamos sapatos em casa."
          },
          {
            id: "a2-word-put-on",
            en: "put on",
            pt: "vestir, calçar, pôr",
            example: "Put on your coat, please.",
            examplePt: "Veste o casaco, por favor."
          },
          {
            id: "a2-word-take-off",
            en: "take off",
            pt: "tirar, despir, descalçar",
            example: "She took off her hat.",
            examplePt: "Ela tirou o chapéu."
          }
        ],
        exercises: [
          {
            id: "a2-clothes-001",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "match",
            pairsLang: "pt",
            pairs: [["belt", "cinto"], ["scarf", "cachecol"], ["socks", "meias"], ["jumper", "camisola"]],
            explanation: {
              pt: "*Jumper* é a palavra britânica. Nos Estados Unidos diz-se *sweater*.",
              en: "*Jumper* is the British word. In the United States, people say *sweater*."
            }
          },
          {
            id: "a2-clothes-002",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "choice",
            prompt: "These trousers ___ too long for me.",
            options: ["be", "has", "are", "is"],
            answers: ["are"],
            explanation: {
              pt: "*Trousers* é sempre plural em inglês: *These trousers are*.",
              en: "*Trousers* is always plural: *These trousers are*."
            }
          },
          {
            id: "a2-clothes-003",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "gap",
            prompt: "My hands are cold. I need some ___.",
            hint: { pt: "Começa por g.", en: "It starts with g." },
            answers: ["gloves"],
            explanation: { pt: "Nas mãos usam-se luvas: *gloves*.", en: "We wear *gloves* on our hands." }
          },
          {
            id: "a2-clothes-004",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "choice",
            prompt: "He always ___ a suit to work.",
            options: ["puts", "wears", "uses", "dresses"],
            answers: ["wears"],
            explanation: {
              pt: "Usar roupa é *wear*. *Use* é para ferramentas e objetos.",
              en: "We *wear* clothes. We *use* tools and objects."
            }
          },
          {
            id: "a2-clothes-005",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "order",
            tiles: ["please", "take", "off", "your", "shoes", "at", "the", "door"],
            end: ".",
            answers: [
              "Please take off your shoes at the door",
              "Please take your shoes off at the door",
              "Take off your shoes at the door please",
              "Take your shoes off at the door please",
              "At the door please take off your shoes",
              "At the door please take your shoes off"
            ],
            explanation: {
              pt: "*Take off* é descalçar ou despir. Pode separar-se: *take your shoes off*.",
              en: "To *take off* is to remove clothes or shoes. We can separate it: *take your shoes off*."
            }
          },
          {
            id: "a2-clothes-006",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "fix",
            prompt: "I need a new trousers.",
            answers: ["I need some new trousers.", "I need new trousers.", "I need a new pair of trousers."],
            explanation: {
              pt: "*Trousers* é plural, por isso não leva *a*. Podes dizer *a pair of trousers*.",
              en: "*Trousers* is plural, so it doesn't take *a*. We can say *a pair of trousers*."
            }
          },
          {
            id: "a2-clothes-007",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "gap",
            prompt: "I can't go running today. I left my ___ at home, and I only have sandals.",
            hint: { pt: "Começa por tr.", en: "It starts with tr." },
            answers: ["trainers"],
            explanation: {
              pt: "O calçado para correr é *trainers*. Nos Estados Unidos diz-se *sneakers*.",
              en: "Shoes for sport are *trainers*. In the United States, people say *sneakers*."
            }
          },
          {
            id: "a2-clothes-008",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["scarf", "something warm that you wear around your neck"],
              ["belt", "it goes around the top of your trousers"],
              ["put on", "start wearing something"],
              ["take off", "stop wearing something"]
            ],
            explanation: {
              pt: "*Put on* é o momento de vestir. *Wear* é ter vestido.",
              en: "*Put on* is the moment you start. *Wear* is for the whole time."
            }
          },
          {
            id: "a2-clothes-009",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "choice",
            prompt: "It's cold in here. I'm going to put ___ my jumper.",
            options: ["on", "in", "up", "to"],
            answers: ["on"],
            explanation: { pt: "Vestir algo é *put on*.", en: "To start wearing something is *put on*." }
          },
          {
            id: "a2-clothes-010",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "translate",
            prompt: "Ela está a usar um vestido vermelho.",
            answers: [
              "She is wearing a red dress.",
              "She has a red dress on.",
              "She has got a red dress on.",
              "She's got a red dress on.",
              "She's wearing a red dress."
            ],
            explanation: {
              pt: "Para o que alguém tem vestido agora usa-se *is wearing*.",
              en: "For clothes on someone's body now, we use *is wearing*."
            }
          },
          {
            id: "a2-clothes-011",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "gap",
            prompt: "My trousers are falling down! I need a ___.",
            hint: { pt: "Começa por b.", en: "It starts with b." },
            answers: ["belt"],
            explanation: { pt: "O que segura as calças é o cinto: *belt*.", en: "A *belt* keeps your trousers up." }
          },
          {
            id: "a2-clothes-012",
            level: "A2",
            area: "vocabulary",
            topic: "clothes",
            type: "choice",
            prompt: "In winter I wear a ___ around my neck.",
            options: ["belt", "sock", "jumper", "scarf"],
            answers: ["scarf"],
            explanation: {
              pt: "À volta do pescoço usa-se um cachecol: *scarf*. O plural é *scarves*.",
              en: "You wear a *scarf* around your neck. The plural is *scarves*."
            }
          }
        ]
      }
    },
    {
      id: "a2-13",
      headline: undefined,
      title: { pt: "Pedir e poder", en: "Asking and being able" },
      grammar: {
        topic: "can-could-may-would",
        title: { pt: "can, could, may, would", en: "can, could, may, would" },
        lesson: {
          points: [
            {
              pt: "*Can* diz o que alguém sabe ou consegue fazer: *She can drive*. No passado é *could*: *I could read when I was five*. A forma é igual para todas as pessoas e o verbo a seguir nunca leva *to*.",
              en: "*Can* says what someone is able to do: *She can drive*. The past is *could*: *I could read when I was five*. The form is the same for every person, and the next verb never takes *to*."
            },
            {
              pt: "Para pedir algo a alguém, usa *Can you...?* ou, com mais educação, *Could you...?* Para pedir autorização, usa *Can I, Could I* ou *May I*. Para oferecer, *Would you like...?*",
              en: "To ask someone to do something, use *Can you...?* or, more politely, *Could you...?* To ask for permission, use *Can I, Could I* or *May I*. To offer, use *Would you like...?*"
            },
            {
              pt: "Para dizer que algo é possível, mas não certo, usa *may* ou *might*: *It may rain*. É o nosso \"talvez\" ou \"é capaz de\".",
              en: "To say something is possible but not certain, use *may* or *might*: *It may rain*."
            }
          ],
          examples: [
            {
              en: "I can't hear you.",
              pt: "Não te consigo ouvir.",
              note: { pt: "Capacidade, agora.", en: "Ability, now." }
            },
            {
              en: "Could you speak more slowly, please?",
              pt: "Podia falar mais devagar, por favor?",
              note: { pt: "Um pedido educado.", en: "A polite request." }
            },
            {
              en: "May I use your phone?",
              pt: "Posso usar o seu telefone?",
              note: { pt: "Autorização, num tom formal.", en: "Permission, quite formal." }
            },
            {
              en: "We may be late.",
              pt: "É capaz de nos atrasarmos.",
              note: { pt: "Possível, mas não certo.", en: "Possible, but not certain." }
            }
          ]
        },
        exercises: [
          {
            id: "a2-can-could-may-would-001",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "choice",
            prompt: "My sister ___ speak three languages.",
            options: ["can to", "is can", "can", "cans"],
            answers: ["can"],
            explanation: {
              pt: "*Can* é igual para todas as pessoas: nunca leva -s nem *to*.",
              en: "*Can* is the same for every person: it never takes -s or *to*."
            }
          },
          {
            id: "a2-can-could-may-would-002",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "gap",
            prompt: "When I was five, I ___ (can) already swim.",
            answers: ["could"],
            explanation: { pt: "O passado de *can* é *could*.", en: "The past of *can* is *could*." }
          },
          {
            id: "a2-can-could-may-would-003",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "choice",
            prompt: "___ you open the door, please?",
            options: ["Are", "Could", "May", "Do"],
            answers: ["Could"],
            explanation: {
              pt: "É um pedido educado: *Could you*. *May* só se usa com *I* ou *we*.",
              en: "It is a polite request: *Could you*. In requests, we only use *may* with *I* or *we*."
            }
          },
          {
            id: "a2-can-could-may-would-004",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "order",
            tiles: ["could", "I", "have", "a", "glass", "of", "water", "please"],
            end: "?",
            answers: ["Could I have a glass of water please", "Please could I have a glass of water"],
            explanation: {
              pt: "*Could I have* é a forma educada de pedir algo para ti.",
              en: "*Could I have* is a polite way to ask for something."
            }
          },
          {
            id: "a2-can-could-may-would-005",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "fix",
            prompt: "She can to play the piano.",
            answers: ["She can play the piano."],
            explanation: { pt: "Depois de *can*, o verbo vem sem *to*.", en: "After *can*, the verb has no *to*." }
          },
          {
            id: "a2-can-could-may-would-006",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "gap",
            prompt: "Take an umbrella. It ___ rain later.",
            hint: { pt: "Começa por m.", en: "It starts with m." },
            answers: ["may", "might"],
            explanation: {
              pt: "É possível, mas não certo: *may* ou *might*.",
              en: "It is possible but not certain: *may* or *might*."
            }
          },
          {
            id: "a2-can-could-may-would-007",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "choice",
            prompt: "\"___ I sit here?\" \"Yes, of course.\"",
            options: ["May", "Would", "Will", "Am"],
            answers: ["May"],
            explanation: {
              pt: "Pede-se autorização: *May I*. Também se diz *Can I* ou *Could I*.",
              en: "We are asking for permission: *May I*. We also say *Can I* or *Could I*."
            }
          },
          {
            id: "a2-can-could-may-would-008",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "translate",
            prompt: "Podes ajudar-me?",
            answers: ["Can you help me?", "Could you help me?"],
            explanation: {
              pt: "*Can* vem antes de *you*, sem *do*. *Could* é mais educado.",
              en: "*Can* goes before *you*, without *do*. *Could* is more polite."
            }
          },
          {
            id: "a2-can-could-may-would-009",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "fix",
            prompt: "Do you can drive?",
            answers: ["Can you drive?"],
            explanation: {
              pt: "Com *can* não se usa *do*: basta trocar a ordem.",
              en: "We don't use *do* with *can*: just change the order."
            }
          },
          {
            id: "a2-can-could-may-would-010",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "choice",
            prompt: "I ___ sleep last night because of the noise.",
            options: ["can't", "mustn't", "may not", "couldn't"],
            answers: ["couldn't"],
            explanation: {
              pt: "*Last night* é passado, por isso usa-se *couldn't*.",
              en: "*Last night* is in the past, so we use *couldn't*."
            }
          },
          {
            id: "a2-can-could-may-would-011",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "gap",
            prompt: "I ___ (not / can) find my keys. Have you seen them?",
            answers: ["can't", "cannot"],
            explanation: { pt: "Falamos de agora: *can't* + verbo.", en: "We mean now: *can't* + verb." }
          },
          {
            id: "a2-can-could-may-would-012",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "order",
            tiles: ["would", "you", "like", "something", "to", "drink"],
            end: "?",
            answers: ["Would you like something to drink"],
            explanation: { pt: "*Would you like* é a forma educada de oferecer.", en: "*Would you like* is a polite way to offer." }
          },
          {
            id: "a2-can-could-may-would-013",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "choice",
            prompt: "I'm not sure, but Anna ___ be at home now.",
            options: ["must", "cans", "may", "can"],
            answers: ["may"],
            explanation: {
              pt: "Não há certeza, por isso é *may*. *Must* mostraria quase certeza.",
              en: "The person isn't sure, so we use *may*. *Must* would show they are almost sure."
            }
          },
          {
            id: "a2-can-could-may-would-014",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "fix",
            prompt: "He could swam when he was four.",
            answers: ["He could swim when he was four."],
            explanation: {
              pt: "O passado já está em *could*, por isso o verbo fica na forma base: *swim*.",
              en: "The past is already in *could*, so the verb stays in its base form: *swim*."
            }
          },
          {
            id: "a2-can-could-may-would-015",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "gap",
            prompt: "___ you like a cup of coffee? I've just made some.",
            hint: { pt: "Começa por w.", en: "It starts with w." },
            answers: ["would"],
            explanation: {
              pt: "É uma oferta: *Would you like*. *Do you like* perguntaria pelos gostos.",
              en: "It is an offer: *Would you like*. *Do you like* would ask about your tastes."
            }
          },
          {
            id: "a2-can-could-may-would-016",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "choice",
            prompt: "\"Can they come?\" \"No, they ___.\"",
            options: ["doesn't", "can't", "don't", "aren't"],
            answers: ["can't"],
            explanation: {
              pt: "A resposta curta repete o auxiliar da pergunta: *can't*.",
              en: "The short answer repeats the auxiliary in the question: *can't*."
            }
          },
          {
            id: "a2-can-could-may-would-017",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "order",
            tiles: ["you", "can't", "park", "your", "car", "here"],
            end: ".",
            answers: ["You can't park your car here"],
            explanation: { pt: "*Can't* também diz que algo não é permitido.", en: "*Can't* also says that something isn't allowed." }
          },
          {
            id: "a2-can-could-may-would-018",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "translate",
            prompt: "Posso abrir a janela?",
            answers: ["Can I open the window?", "Could I open the window?", "May I open the window?"],
            explanation: {
              pt: "Para pedir autorização usa-se *Can I*, *Could I* ou *May I*.",
              en: "To ask for permission we use *Can I*, *Could I* or *May I*."
            }
          },
          {
            id: "a2-can-could-may-would-019",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "gap",
            prompt: "Excuse me, ___ (you / can) take a photo of us, please?",
            answers: ["can you", "could you"],
            explanation: { pt: "Na pergunta, *can* vem antes de *you*.", en: "In the question, *can* goes before *you*." }
          },
          {
            id: "a2-can-could-may-would-020",
            level: "A2",
            area: "grammar",
            topic: "can-could-may-would",
            type: "fix",
            prompt: "It may to snow tomorrow.",
            answers: ["It may snow tomorrow."],
            explanation: { pt: "Depois de *may*, o verbo vem sem *to*.", en: "After *may*, the verb has no *to*." }
          }
        ]
      },
      vocabulary: {
        topic: "services",
        title: { pt: "Serviços", en: "Services" },
        words: [
          {
            id: "a2-word-cash-machine",
            en: "cash machine",
            pt: "caixa automática, multibanco",
            example: "The cash machine isn't working.",
            examplePt: "A caixa automática não funciona."
          },
          {
            id: "a2-word-parcel",
            en: "parcel",
            pt: "encomenda, embrulho",
            example: "Your parcel is in the kitchen.",
            examplePt: "A tua encomenda está na cozinha."
          },
          {
            id: "a2-word-stamp",
            en: "stamp",
            pt: "selo",
            example: "How much is a stamp for Brazil?",
            examplePt: "Quanto custa um selo para o Brasil?"
          },
          {
            id: "a2-word-repair",
            en: "repair",
            pt: "arranjar, reparar",
            example: "They repaired the lift yesterday.",
            examplePt: "Repararam o elevador ontem."
          },
          {
            id: "a2-word-hairdresser",
            en: "hairdresser",
            pt: "cabeleireiro",
            example: "My hairdresser is from Cuba.",
            examplePt: "A minha cabeleireira é de Cuba."
          },
          {
            id: "a2-word-petrol-station",
            en: "petrol station",
            pt: "bomba de gasolina",
            example: "The next petrol station is 20 km away.",
            examplePt: "A próxima bomba de gasolina fica a 20 km."
          },
          {
            id: "a2-word-garage",
            en: "garage",
            pt: "oficina, garagem",
            example: "The car is still at the garage.",
            examplePt: "O carro ainda está na oficina."
          },
          {
            id: "a2-word-customer",
            en: "customer",
            pt: "cliente",
            example: "The first customer comes at eight.",
            examplePt: "O primeiro cliente chega às oito."
          },
          {
            id: "a2-word-opening-hours",
            en: "opening hours",
            pt: "horário de abertura",
            example: "The opening hours are on the door.",
            examplePt: "O horário de abertura está na porta."
          },
          {
            id: "a2-word-receptionist",
            en: "receptionist",
            pt: "rececionista",
            example: "Ask the receptionist for a map.",
            examplePt: "Pede um mapa à rececionista."
          }
        ],
        exercises: [
          {
            id: "a2-services-001",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "match",
            pairsLang: "pt",
            pairs: [["stamp", "selo"], ["customer", "cliente"], ["parcel", "encomenda"], ["hairdresser", "cabeleireiro"]],
            explanation: {
              pt: "*Customer* é o cliente de uma loja. *Costume* é um traje ou disfarce.",
              en: "A *customer* buys things. A *costume* is special clothes."
            }
          },
          {
            id: "a2-services-002",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "choice",
            prompt: "I need some money. Is there a ___ near here?",
            options: ["cash machine", "petrol station", "parcel", "stamp"],
            answers: ["cash machine"],
            explanation: {
              pt: "Para levantar dinheiro usa-se uma *cash machine*. Também se diz *ATM*.",
              en: "You get money from a *cash machine*. People also say *ATM*."
            }
          },
          {
            id: "a2-services-003",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "gap",
            prompt: "The car is nearly empty. We need to stop at a ___ station.",
            hint: { pt: "Começa por pet.", en: "It starts with pet." },
            answers: ["petrol"],
            explanation: {
              pt: "A gasolina é *petrol* no inglês britânico e *gas* no americano.",
              en: "British people say *petrol*. Americans say *gas*."
            }
          },
          {
            id: "a2-services-004",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "choice",
            prompt: "My car was making a strange noise, so I took it to the ___.",
            options: ["hairdresser", "library", "receptionist", "garage"],
            answers: ["garage"],
            explanation: { pt: "Os carros arranjam-se na oficina: *garage*.", en: "People repair cars at a *garage*." }
          },
          {
            id: "a2-services-005",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "order",
            tiles: ["can", "you", "repair", "my", "phone", "today"],
            end: "?",
            answers: ["Can you repair my phone today", "Today can you repair my phone"],
            explanation: {
              pt: "*Repair* é arranjar. No dia a dia também se diz *fix*.",
              en: "To *repair* is to make something work again. We also say *fix*."
            }
          },
          {
            id: "a2-services-006",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "fix",
            prompt: "The bank open at nine every day.",
            answers: ["The bank opens at nine every day."],
            explanation: {
              pt: "É um horário habitual, e *the bank* corresponde a *it*: *opens*.",
              en: "It is a regular timetable, and *the bank* is the same as *it*: *opens*."
            }
          },
          {
            id: "a2-services-007",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "gap",
            prompt: "You need to put a ___ on the letter before you post it.",
            hint: { pt: "Começa por s.", en: "It starts with s." },
            answers: ["stamp"],
            explanation: { pt: "Numa carta cola-se um selo: *stamp*.", en: "A letter needs a *stamp*." }
          },
          {
            id: "a2-services-008",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "match",
            pairsLang: "en",
            pairs: [
              ["receptionist", "the person who welcomes you at a hotel"],
              ["repair", "make something work again"],
              ["opening hours", "the times when a shop is open"],
              ["customer", "a person who buys something"]
            ],
            explanation: {
              pt: "*Reception* é a receção; *receptionist* é a pessoa.",
              en: "*Reception* is the place, and the *receptionist* is the person."
            }
          },
          {
            id: "a2-services-009",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "choice",
            prompt: "The ___ said our room was ready.",
            options: ["customer", "stamp", "receptionist", "reception desk"],
            answers: ["receptionist"],
            explanation: { pt: "Quem fala é uma pessoa: *receptionist*.", en: "A person said it: the *receptionist*." }
          },
          {
            id: "a2-services-010",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "translate",
            prompt: "O banco está fechado.",
            answers: ["The bank is closed.", "The bank is shut."],
            explanation: {
              pt: "\"Está fechado\" é *is closed*. *Bank* é só o banco do dinheiro; para sentar é *bench*.",
              en: "We say *is closed*. A *bank* is for money, and a *bench* is for sitting."
            }
          },
          {
            id: "a2-services-011",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "gap",
            prompt: "A man brought a big ___ for you. I think it's the lamp you ordered.",
            hint: { pt: "Começa por pa.", en: "It starts with pa." },
            answers: ["parcel", "package"],
            explanation: {
              pt: "Uma encomenda é *parcel*. Também se diz *package*.",
              en: "Something sent to you in a box is a *parcel* or *package*."
            }
          },
          {
            id: "a2-services-012",
            level: "A2",
            area: "vocabulary",
            topic: "services",
            type: "choice",
            prompt: "What are the museum's ___? I want to go on Sunday.",
            options: ["opens", "opening hours", "hours open", "opened times"],
            answers: ["opening hours"],
            explanation: {
              pt: "O horário de funcionamento é *opening hours*.",
              en: "The times when a place is open are its *opening hours*."
            }
          }
        ]
      }
    }
  ]
});
