# Professor de Inglês: app de treino A2 e B1

Este ficheiro descreve a app a construir. Lê-o todo antes de escrever código.

## 1. Como trabalhar comigo

- Não tenho experiência de programação. Explica tudo em português de Portugal, sem jargão.
- Trabalha **uma fase de cada vez** (secção 11). No fim de cada fase, para, diz-me como testar no telemóvel e espera pela minha confirmação.
- Se algo não estiver definido aqui, escolhe a opção mais simples e diz-me qual foi. Pergunta só quando a escolha mudar muito o resultado.
- Não acrescentes funcionalidades que não estejam neste ficheiro. Podes sugeri-las.

## 2. Objetivo

App web para telemóvel que ajuda jovens e adultos portugueses a praticar **gramática e vocabulário** em inglês. A primeira versão cobre A2 e B1, os níveis do A2 Key e do B1 Preliminary.

A primeira utilizadora ou utilizador está entre o A2 e o B1. Quer sobretudo exercícios, em sessões de até 30 minutos.

## 3. Regras obrigatórias

1. **Custo zero.** Sem serviços pagos, períodos experimentais, APIs com chave ou cartão de crédito.
2. **Sem IA dentro da app.** Todo o conteúdo e todas as correções estão preparados de antemão.
3. **Sem contas, publicidade ou recolha de dados.** O progresso fica só no telemóvel.
4. **Precisa de internet para abrir.** Não construir modo offline nem usar service worker.
5. **Conteúdo original.** Os documentos da Cambridge servem para saber o que ensinar. Não copiar exercícios, textos ou áudios.
6. **Sem aparência oficial.** Não usar logótipos nem dar a entender ligação à Cambridge. Texto permitido: "Alinhada com os níveis A2 e B1".

## 4. Ecrãs

### Início
- Escolha do nível: A2 ou B1. B2, C1 e C2 aparecem como "em breve".
- Botão principal: **Sessão guiada**. Botão secundário: **Eu escolho**.
- Acesso ao caderno de erros, ao progresso e às definições.
- Se houver uma sessão a meio, mostrar "Continuar".

### Teste de nível (opcional)
- 20 perguntas, 10 de A2 e 10 de B1, sobre gramática e vocabulário.
- No fim, sugere um nível e indica as matérias a reforçar. A pessoa pode ignorar a sugestão.
- Explicar que é uma orientação e não uma classificação oficial.

### Sessão guiada
A pessoa escolhe 10, 20 ou 30 minutos. A app escolhe o conteúdo.

| Bloco | 10 min | 20 min | 30 min |
|---|---|---|---|
| Revisão | 3 | 4 | 5 |
| Gramática | 6 | 8 | 13 |
| Vocabulário | não tem | 7 | 10 |
| Resumo | 1 | 1 | 2 |

- Os tempos são estimativas para escolher o número de exercícios. Não há cronómetro a pressionar.
- Nas sessões de 10 minutos, o bloco principal roda entre gramática e vocabulário.
- Na primeira sessão não há nada para rever, por isso esse tempo passa para o bloco seguinte.
- Pode-se sair a qualquer momento e continuar depois.

### Eu escolho
- Escolher uma ou mais áreas (gramática, vocabulário), depois as matérias ou temas, e a duração.
- Mostrar só matérias que já têm exercícios. As restantes aparecem como "em breve".

### Exercício
- Uma pergunta por ecrã, com barra de progresso.
- Depois de responder: certo ou errado, a resposta correta e uma explicação curta do **porquê**.
- O tom é calmo e encorajador, sem ser infantil.
- Nos exercícios de gramática, "Ver explicação" abre a explicação da matéria sem sair da pergunta. No vocabulário não existe, porque a lista de palavras daria a resposta.

### Resumo da sessão
- Número de respostas certas, matérias que correram bem, matérias a rever e quando voltam a aparecer.

### Caderno de erros
- Lista dos exercícios falhados, por matéria, com botão para treinar só esses.
- Um exercício sai do caderno depois de duas respostas certas em dias diferentes.

### Progresso
- Cada matéria tem um estado:
  - **Por ver:** menos de 5 respostas
  - **Fraco:** menos de 60% certas nas últimas 10 respostas
  - **A melhorar:** de 60% a 84%
  - **Forte:** 85% ou mais
- Mostrar também os dias em que houve treino. Não usar rankings, moedas ou vidas.

### Definições
- Língua das explicações: português (predefinição) ou inglês.
- Tema claro, escuro ou automático.
- **Guardar cópia** e **Repor cópia** do progresso, através de um ficheiro.
- Apagar todo o progresso, com pedido de confirmação.

## 5. Tipos de exercício

1. **Escolha múltipla**, com 3 ou 4 opções
2. **Completar a frase**, escrevendo a resposta
3. **Ordenar palavras** para formar uma frase, tocando nelas
4. **Corrigir o erro**, com uma frase que tem um só erro
5. **Associar pares**, palavra e definição ou tradução
6. **Traduzir** uma frase curta de português para inglês, só quando as respostas aceites forem previsíveis

### Correção das respostas escritas
- Ignorar maiúsculas, espaços a mais e pontuação final.
- Tratar os apóstrofos `'` e `’` como iguais.
- Cada exercício tem uma lista de respostas aceites, incluindo formas contraídas e completas (*don't* e *do not*) e grafia britânica e americana.
- Desligar a correção automática e as sugestões do teclado nesses campos.
- Depois de uma resposta errada, haver a opção "A minha resposta também estava certa". Regista o caso para revisão do conteúdo e retira-o do caderno de erros.

## 6. Sem áudio

A app não tem áudio: nem exercícios de listening, nem leitura das palavras em voz alta.

## 7. Matérias

Listas baseadas nos handbooks oficiais (secção 13). A ordem é uma proposta pedagógica própria, não é da Cambridge.

### Gramática A2
1. Present simple e present continuous
2. Perguntas, negativas e respostas curtas
3. Nomes contáveis e incontáveis, *some, any, much, many, a few, a lot of*
4. Artigos *a, an, the*
5. Pronomes, possessivos e *'s*
6. Past simple, verbos regulares e irregulares
7. Past continuous e past simple
8. Preposições de tempo, lugar e direção
9. Comparativos e superlativos
10. Advérbios de modo, frequência e grau
11. Futuro: *going to*, *will*, *shall* e present continuous
12. *can, could, may, would*: capacidade, pedidos, permissão, possibilidade
13. *must, mustn't, have to, need, needn't, should*
14. Present perfect: *just, already, yet, ever, never, for, since*
15. Gerúndio e infinitivo
16. Ligações: *and, but, or, because, when, where, if*
17. Pronomes relativos: *who, which, that*
18. Passiva no present simple e past simple

### Gramática B1
Inclui revisão do A2 e acrescenta:
1. Present perfect e past simple em contraste
2. *used to*
3. *was/were going to*
4. *might* e *ought to*
5. Condicionais 0 e 1, *unless*
6. Condicional 2 e *If I were you*
7. *(not) as...as, too...to, not...enough to*
8. Passiva com modais
9. *have/get something done*
10. Discurso indireto: afirmações, perguntas e ordens
11. Perguntas indiretas
12. Verbo + objeto + infinitivo
13. Verbos com dois objetos: *give, send, show, bring, take*
14. Phrasal verbs e verbos com preposição
15. Preposições depois de nomes e adjetivos: *advice on, afraid of*
16. *so do I, nor do I*
17. Pronomes reflexos
18. Ligações: *although, while, whereas, until, as soon as, so that, in order to, so...that, such...that*

Não incluir a condicional 3 nestes níveis. Não aparece na lista consultada para o B1.

### Temas de vocabulário
**A2 e B1:** roupa, dia a dia, entretenimento e media, comida e bebida, saúde e exercício, passatempos, casa, línguas, pessoas, sentimentos e opiniões, identificação pessoal, lugares e edifícios, serviços, compras, interação social, desporto, natureza, transportes, viagens e férias, tempo.

**Só B1:** educação, ambiente, tempos livres, relações com os outros.

Usar as listas oficiais como guia para escolher as palavras. Escrever definições e exemplos próprios.

### Dificuldades típicas de portugueses
Quando fizer sentido, explicar:
- Falsos amigos: *actually, pretend, push, parents, assist, eventually*
- *make* e *do*, *say* e *tell*
- Sujeito obrigatório: *It is raining*, e não *Is raining*
- *I am 20 years old*, e não *I have 20 years*
- Present perfect com *for* e *since*: *I have lived here for two years*

## 8. Conteúdo da primeira versão

**10 sessões completas de 30 minutos: 5 de A2 e 5 de B1**, mais as 20 perguntas do teste de nível.

| Sessão | Gramática | Vocabulário |
|---|---|---|
| A2-1 | Present simple e continuous | Dia a dia |
| A2-2 | Past simple | Viagens e férias |
| A2-3 | Comparativos e superlativos | Compras |
| A2-4 | Futuro: *going to* e *will* | Entretenimento |
| A2-5 | Present perfect | Comida e bebida |
| B1-1 | Present perfect e past simple | Pessoas e sentimentos |
| B1-2 | Condicionais 0 e 1 | Ambiente |
| B1-3 | Condicional 2 | Educação |
| B1-4 | Passiva, incluindo com modais | Lugares e edifícios |
| B1-5 | Discurso indireto | Saúde e exercício |

Sessões acrescentadas depois:

| Sessão | Gramática | Vocabulário |
|---|---|---|
| A2-6 | Perguntas, negativas e respostas curtas | Pessoas |
| A2-7 | Contáveis e incontáveis | Casa |
| A2-8 | Preposições de tempo, lugar e direção | Lugares e edifícios |
| A2-9 | *must, have to, need, should* | Saúde e exercício |
| A2-10 | Past continuous e past simple | Tempo |
| A2-11 | Gerúndio e infinitivo | Passatempos |
| A2-12 | Artigos: *a, an, the* | Roupa |
| A2-13 | *can, could, may, would* | Serviços |
| A2-14 | Pronomes e possessivos | Identificação pessoal |
| A2-15 | Advérbios | Desporto |
| A2-16 | Ligações: *and, but, because, when, if* | Sentimentos e opiniões |
| A2-17 | Pronomes relativos | Transportes |
| A2-18 | Passiva no presente e no passado | Línguas |
| B1-6 | *used to* | Tempos livres |
| B1-7 | Phrasal verbs e verbos com preposição | Relações com os outros |
| B1-8 | *as...as, too...to, enough to* | Roupa |
| B1-9 | Perguntas indiretas | Viagens e férias |
| B1-10 | Preposições depois de nomes e adjetivos | Pessoas |
| B1-11 | Ligações: *although, while, so that* | Entretenimento e media |
| B1-12 | *might* e *ought to* | Natureza |
| B1-13 | Verbo + objeto + infinitivo | Interação social |
| B1-14 | *was/were going to* | Transportes |
| B1-15 | *have/get something done* | Serviços |
| B1-16 | Verbos com dois objetos | Compras |
| B1-17 | *so do I, nor do I* | Comida e bebida |
| B1-18 | Pronomes reflexos | Casa |

Com estas, todas as matérias de gramática da secção 7 têm uma sessão. Faltam temas de vocabulário.

Cada sessão tem, no mínimo:
- 1 explicação curta de gramática, com 3 ou 4 exemplos
- 20 exercícios de gramática, de pelo menos 4 tipos, para haver variedade na repetição
- 10 palavras ou expressões, com tradução e exemplo
- 12 exercícios de vocabulário

### Qualidade do conteúdo
- Inglês britânico natural, sem palavras muito acima do nível.
- Cada pergunta tem uma só resposta certa, ou todas as respostas possíveis estão na lista de aceites.
- As opções erradas são plausíveis e refletem erros reais.
- A explicação diz porque é que a resposta está certa, não apenas "é a regra".
- Temas adequados a jovens e adultos. Variar nomes, países e situações.
- As respostas certas não ficam sempre na mesma posição.
- Depois de escrever cada sessão, **resolver todos os exercícios de novo, sem ver as respostas**, e corrigir os ambíguos.

## 9. Sistema de revisão

- Cada exercício e cada palavra têm uma caixa, de 1 a 5.
- Resposta certa: sobe uma caixa. Resposta errada: volta à caixa 1.
- Intervalo até à próxima revisão: 1, 3, 7, 14 e 30 dias, conforme a caixa.
- A revisão mostra primeiro o que está em atraso e o que está no caderno de erros.
- Quando possível, rever a mesma matéria com outro exercício, para não decorar respostas.

## 10. Regras técnicas

- HTML, CSS e JavaScript simples, sem frameworks, sem dependências externas e sem passo de compilação.
- Estrutura:

```
index.html
styles.css
app.js
content/a2.js
content/b1.js
manifest.webmanifest
icons/
tools/check-content.js   verifica o conteúdo
tools/serve.js           mostra a app no Wi-Fi de casa
tools/stamp.js           marca a versão antes de publicar
```

- **O conteúdo fica separado do código.** Acrescentar sessões ou níveis não pode exigir alterações em `app.js`.
- Exemplo de exercício:

```js
{
  id: "a2-past-simple-001",
  level: "A2",
  area: "grammar",
  topic: "past-simple",
  type: "gap",
  prompt: "We ___ (go) to Porto last summer.",
  answers: ["went"],
  explanation: {
    pt: "'Last summer' é um momento terminado, por isso usamos o past simple. 'Go' é irregular: went.",
    en: "'Last summer' is a finished time, so we use the past simple. 'Go' is irregular: went."
  }
}
```

- Os `id` nunca mudam depois de publicados, porque o progresso depende deles.
- O histórico do projeto está em git, só neste computador. Guardar uma versão depois de cada alteração testada. Tudo o que se envia para o GitHub fica público, incluindo o histórico: confirmar antes que não há dados pessoais.
- `tools/check-content.js` verifica ids repetidos, campos em falta, respostas que não existem nas opções e quantidades mínimas por sessão.
- Guardar o progresso em `localStorage`, com número de versão. Se a leitura falhar, a app continua a funcionar e avisa.
- O browser pode apagar os dados guardados. Recomendar instalar no ecrã inicial e lembrar de guardar uma cópia a cada 10 sessões.
- Quando houver uma versão nova, a app carrega-a ao abrir, sem perder o progresso. Para isso, correr sempre `node tools/stamp.js` antes de guardar e publicar.
- Testar em Safari no iPhone e Chrome no Android.

### Aspeto e acessibilidade
- Desenhar para ecrãs a partir de 360 px. Em computador, coluna central.
- Visual limpo e adulto, segundo o design "Percurso" (abaixo). Texto base de 18 px; nunca menos de 15 px.
- Botões com pelo menos 48 px de altura; os principais, 60 px.
- Contraste mínimo de 4,5:1 em todo o texto, nos dois temas.
- Certo e errado distinguem-se por ícone e texto, não só pela cor.
- O teclado não pode tapar o campo de resposta nem o botão de confirmar.

### Regras de design: "Percurso"

Escolhido pela pessoa responsável entre três propostas. Inspira-se na sinalização das estradas britânicas: a sessão é uma linha com paragens. Seguir estas regras em qualquer ecrã novo.

**Cores.** Usar sempre as variáveis de `styles.css`, nunca cores soltas.

| Variável | Claro | Escuro | Para quê |
|---|---|---|---|
| `--sign` | `#00563b` | `#00402c` | Faixa de topo |
| `--go` | `#00563b` | `#74d3a6` | Linha, botões e resposta certa |
| `--plate` | `#ffd53d` | `#ffd53d` | Onde estás, o que está escolhido, o que conta |
| `--bg` | `#ffffff` | `#0f1a15` | Fundo |
| `--ink` | `#10201a` | `#eaf3ee` | Texto |
| `--muted` | `#4c5d55` | `#afc2b8` | Texto secundário |
| `--tint` | `#e3eee8` | `#1d2e26` | Divisórias e fundo da explicação |
| `--rest` | `#b9cdc3` | `#4f675b` | Troço da linha por fazer |
| `--no` e `--no-bg` | `#a3221c`, `#fbe6e3` | `#ffb3ab`, `#451f1b` | Só para erros e para apagar |

- O amarelo é uma placa: serve para pouco e sempre com texto escuro. Não usar em botões principais.
- O vermelho nunca decora.
- O tema escuro está escrito duas vezes em `styles.css` (automático e escolhido). Mudar os dois.

**Letra.** Uma só, para tudo: Trebuchet MS, com alternativas do sistema. Distingue I de l, o que importa em frases como *I'll*. Sem letras descarregadas. O inglês dentro das explicações vai em itálico.

**Percurso.**
- No início, a sessão aparece como lista de paragens: feita (cheia), atual (amarela) e por fazer.
- Nos exercícios e no teste, a linha fica no topo com um marcador amarelo. Por baixo, a área e a matéria.
- Com mais de 6 blocos, mostrar só a primeira e a última paragem.
- Usar a linha só para sequências reais, nunca como enfeite.

**Formas.**
- Cantos de 6 px nos botões e 4 a 5 px nas placas. Contornos de 2 px. Sem sombras.
- Um só botão cheio por ecrã, para a ação principal. Os outros têm contorno.
- Listas separadas por linhas, e não por cartões.
- Os ecrãs secundários têm a faixa verde com o título e a seta para voltar.
- A correção fica escrita na própria frase: a resposta errada riscada e a certa ao lado. A explicação ocupa a largura toda, com uma barra grossa em cima.

**Evitar:** gradientes, emojis como ícones, cartões arredondados todos iguais, frases de marketing, títulos em maiúsculas e animações que não respondam a um toque. Não usar logótipos nem símbolos oficiais de transportes.

## 11. Fases de construção

### Fase 1: uma sessão a funcionar
Ecrã inicial, sessão A2-1 completa, todos os tipos de exercício usados nela, correção, explicações e resumo.
**Pronta quando:** consigo fazer a sessão inteira no telemóvel.

### Fase 2: memória
Progresso guardado, continuar sessão, revisão espaçada, caderno de erros, mapa de progresso e cópia de segurança.
**Pronta quando:** fecho e abro a app e está tudo como deixei.

### Fase 3: escolha
"Eu escolho", durações de 10, 20 e 30 minutos, definições e teste de nível.
**Pronta quando:** consigo treinar só uma matéria à minha escolha.

### Fase 4: conteúdo
As outras 9 sessões, uma de cada vez, com revisão e `check-content.js` sem erros.
**Pronta quando:** as 10 sessões estão completas e revistas.

### Fase 5: publicação
Fica para o fim. Antes disso, a app vai sendo melhorada a pedido.

Ícone no ecrã inicial e publicação gratuita no GitHub Pages. Explicar cada passo e avisar que, no plano gratuito, o código fica público. Nunca publicar dados pessoais.
**Pronta quando:** a app abre por um link e pelo ícone no telemóvel, e o progresso mantém-se.

Para eu testar no telemóvel antes da fase 5, propõe a forma gratuita mais simples.

## 12. Para mais tarde

Não construir agora:
- Listening e áudio das palavras (retirados da app)
- B2, C1 e C2
- Modo exame com tempo contado
- Ditado
- Transformação de frases
- Gravar a própria voz e comparar com um modelo
- Funcionamento offline

## 13. Fontes de referência

- A2 Key, handbook: https://www.cambridgeenglish.org/images/504505-a2-key-handbook-2020.pdf
- B1 Preliminary, handbook: https://www.cambridgeenglish.org/Images/168150-b1-preliminary-teachers-handbook.pdf
- A2 Key, vocabulário: https://www.cambridgeenglish.org/tr/Images/506886-a2-key-2020-vocabulary-list.pdf
- B1 Preliminary, vocabulário: https://www.cambridgeenglish.org/pl/Images/506887-b1-preliminary-vocabulary-list.pdf
- English Grammar Profile: http://www.englishprofile.org/english-grammar-profile
