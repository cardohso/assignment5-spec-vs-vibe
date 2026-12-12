# Telemetria — Assignment 5

> Mantido pelo observador (Claude), o mesmo para as duas apps. As fontes são os transcripts `.jsonl` das sessões (com timestamps), o `git log`, as notas dos pilotos (`evidencias/notas-*.md`, `metricas-spec.md`) e os testes nos URLs.
> Horas no formato HH:MM (hora de Portugal, UTC+0). Preenchido a 12/12, às 22:30–22:50.

## Configuração da experiência

| Campo | Valor |
|---|---|
| ID da equipa / grupo | 9 (ímpar → Grupo 1) |
| Quiz (Task A) | Vibe Coding — responsável: quem fez o Quiz |
| Flashcards (Task B) | Spec-Driven — responsável: quem fez as Flashcards |
| Agente / LLM (modelo e versão) | Claude Code + Opus 5.5 nas duas sessões (Claude Code 2.1.345 na sessão Spec; o da sessão Vibe está por confirmar) |
| Ferramenta SDD | GitHub Spec Kit v1.5.0 |
| Ordem | Em paralelo (cada piloto na sua máquina, ao mesmo tempo) |
| Timebox | 3h por app (nenhuma das apps chegou ao limite) |
| Repositório | github.com/cardohso/assignment5-spec-vs-vibe (privado) |

## Definições operacionais

| Termo | Definição |
|---|---|
| **Prompt / interação** | Cada mensagem enviada pelo piloto ao agente, incluindo os comandos `/speckit.*`. Não contam os resumos automáticos de continuação de contexto. |
| **Episódio de retrabalho** | Pedir para refazer, reverter ou descartar algo que o agente já tinha produzido (inclui "volta atrás", "não era isto", reescrever a spec depois de implementada) |
| **Defeito** | Violação de um critério de aceitação ou bug visível. Conta-se *durante* (detetado pelo piloto ou pelo agente) e *no teste final* (detetado pelo observador) |
| **"Done"** | Todos os critérios da checklist passam e a app está online no Netlify |
| **Tempo** | Do primeiro prompt ao último deploy, em relógio de parede, com as pausas declaradas descontadas |

---

## App 1 — Vibe Coding (responsável: quem fez o Quiz)

**App:** Flash Quiz · **URL:** https://flash-quiz-equipa9.netlify.app
**Início:** 15:49 · **Fim:** 17:05 · **Pausas:** ~4 min (15:54–15:58, confirmada pelo piloto) → **~72 min líquidos** (76 min brutos)

### Resumo
| Métrica | Valor |
|---|---|
| Prompts até ao fim (15:49–17:06) | **36** |
| … de desenvolvimento (funcionalidades, design, correções) | 15 |
| … perguntas ao agente (dúvidas, "o que falta") | 6 |
| … commit / push | 10 |
| … notas da experiência | 2 |
| … deploy | 3 |
| 1.ª versão com os 7 critérios | 15:53 (**4 min**), confirmada pelo teste do próprio agente |
| Episódios de retrabalho | **6** |
| Defeitos durante | **3** |
| Funcionalidades criadas e depois retiradas | 4 (Spin, Leaderboard, gemas, revisão de erradas) |
| Âmbito final | 32 perguntas em 4 categorias, Daily Quiz, Blitz, Solo Mix, Daily Streak, quizzes do utilizador (editor), favoritos, perfil e layout para PC. **Muito além dos 7 critérios.** |

Prompts posteriores ao fim (37–50, 21:16–22:25) são de retro, notas e da correção do selo do Netlify. Não contam para o desenvolvimento.

### Log de interações
| # | Hora | Tipo | Resumo do prompt | Resultado | Retrabalho | Defeito |
|---|---|---|---|---|---|---|
| 1 | 15:49 | feature | Pedido inicial, tal e qual | App completa (4 ficheiros), testada pelo agente; extras não pedidos (teclado, baralhar, revisão final, reduced motion) | — | — |
| 2 | 15:52 | commit | Commit | `4a0509d` | — | — |
| 3 | 15:54 | commit | Push | Rejeitado (push do responsável pelas Flashcards); rebase + push | — | — |
| 4 | 15:58 | feature | Imagem de referência: "eu gosto deste estilo" | Tema claro com laranja | **R1** (design inicial descartado) | — |
| 5 | 16:03 | commit | Commit | `87b4a23` | — | — |
| 6 | 16:04 | pergunta | Imagem: "quero que fique igual a este" | O agente desaconselha copiar e propõe um meio-termo | — | — |
| 7 | 16:04 | feature | Aceita o meio-termo | Ecrã inicial com 4 categorias; 32 perguntas | — | — |
| 8 | 16:07 | commit | Commit | `de9afbf` | — | — |
| 9 | 16:08 | pergunta | "quero testar" | Instruções | — | — |
| 10 | 16:08 | feature | "copia o design que eu te mandei" | Layout dos 3 ecrãs da referência; vários botões só decorativos | **R2** (tema de 15:58 substituído) | — |
| 11 | 16:13 | pergunta | O que não funciona e o que alterar | Tabela de opções | — | — |
| 12 | 16:14 | feature | "faz a tua recomendação" | Daily Quiz, Blitz, Spin, recordes, perfil | — | — |
| 13 | 16:17 | commit | Commit | `8b505f1` | — | — |
| 14 | 16:18 | commit | Push + "o que recomendas" | Push com rebase | — | — |
| 15 | 16:19 | feature | Separador Saved + alternativa ao Spin | Saved (revisão de erradas) | — | — |
| 16 | 16:21 | feature | "Yes, Daily Streak" | Spin → Daily Streak; o agente encontra e corrige um corte nos pontos da semana | **R3** (Spin retirado) | **DV1** |
| 17 | 16:23 | feature | "retira a board" | Leaderboard retirada | **R4** | — |
| 18 | 16:25 | commit | Commit | `ba8df7e` | — | — |
| 19 | 16:25 | commit | Push | — | — | — |
| 20 | 16:25 | feature | "retira o sistema de pontos" | Gemas retiradas | **R5** | — |
| 21 | 16:27 | feature | Commit + quizzes criados pelo utilizador | `6dc9f03`; My Quizzes + editor | — | — |
| 22 | 16:32 | pergunta | "how to save a quiz" | Explica o editor (mal-entendido) | — | — |
| 23 | 16:33 | pergunta | Esclarece: o separador Saved | — | — | — |
| 24 | 16:33 | feature | Bookmark → favoritos | Saved passa a favoritos; revisão de erradas (16:19) retirada | **R6** | — |
| 25 | 16:36 | commit | Commit | — | — | — |
| 26 | 16:37 | commit | Push | `fe2764a` | — | — |
| 27 | 16:38 | pergunta | "o que falta para terminar" | Lista de passos | — | — |
| 28 | 16:45 | notas | Preencher `notas-vibe.md` | Notas reconstruídas | — | — |
| 29 | 16:46 | notas | Retirar os travessões | — | — | — |
| 30 | 16:49 | deploy | "10 min à espera do deploy" | Diagnóstico pedido | — | — |
| 31 | 16:51 | deploy | Captura de ecrã do Netlify | Ficheiros nunca enviados; instruções para repetir | — | — |
| 32 | 16:53 | pergunta | "é para PC e telemóvel?" | No PC aparece numa moldura; 2 opções | — | — |
| 33 | 16:53 | feature | Layout próprio para PC | Menu lateral, grelhas maiores | — | — |
| 34 | 16:57 | fix | My Quizzes e streak estranhos no PC | Corrigido; o agente reajusta porque a 1.ª correção não cabia a 1024px | — | **DV2**, **DV3** |
| 35 | 17:04 | pergunta | "o que falta para finalizar" | Passos finais | — | — |
| 36 | 17:06 | deploy | URL publicado | `f03320d` | — | — |

### Momentos marcantes
- **15:49:** 4 minutos depois do primeiro prompt, a app já cumpria os 7 critérios. Todo o tempo restante (≈68 min) foi gasto em design e funcionalidades fora do pedido.
- **15:58–16:14:** o piloto conduziu o design com imagens de referência. O agente copiou a referência à letra, incluindo funcionalidades que não se podiam implementar sem backend, e teve de propor alternativas.
- **16:04:** o próprio agente desaconselhou copiar a app de referência (arte de terceiros, risco de enviesar a comparação). É um travão vindo da IA, não do método.
- **16:08–16:33:** 4 funcionalidades criadas e retiradas em 25 min (Spin, Leaderboard, gemas, revisão de erradas).
- **16:32:** mal-entendido entre "guardar um quiz" (editor) e o separador Saved; custou 2 prompts.
- **16:39–17:06:** o primeiro deploy no Netlify Drop ficou preso; ≈10 min de espera antes de pedir ajuda.
- **16:53:** só no fim o piloto percebeu que a app tinha sido desenhada apenas para telemóvel. A pergunta "é para PC e telemóvel?" nunca tinha sido decidida.
- O piloto deu esforço 1 e frustração 2, mas achou o processo "mais lento do que esperava para este nível de complexidade".

### Teste final (checklist)
| Ronda | Hora | Critérios OK | Defeitos encontrados |
|---|---|---|---|
| 1 | 22:30 | **6/7** (A1–A6 ✔, A7 ✘ a 375px) | DT1 |
| 2 | 23:00 | **7/7** | — (ver nota sobre o Continue) |

**Ronda 2 (23:00, depois do novo deploy):** o CSS publicado já inclui `fd18f57`. A 375px, Home, Saved e Profile deixam de ficar tapados pelo selo. No ecrã das perguntas, o botão Continue aparece ainda 2/3 tapado, mas o ecrã ganhou espaço por baixo (`padding-bottom: 84px`): ao fazer scroll, o Continue sobe para cima do selo, e a metade esquerda é clicável sem scroll. Classificado como ✔ com observação.

Detalhe da ronda 1 (desktop 1280×800 e 375×812):
- **A1 ✔** 8 perguntas por categoria (32 no total).
- **A2 ✔** uma pergunta de cada vez, 3–4 opções.
- **A3 ✔** timer de 15s; ao esgotar mostra "Time's up!", revela a certa, e a pergunta conta como errada no resultado ("no answer (time out)"). O timer para ao responder.
- **A4 ✔** "Question N/8" e barra de progresso.
- **A5 ✔** "Correct!" / "Incorrect", com a opção certa e a errada marcadas.
- **A6 ✔** ecrã final com "N/8", a revisão de cada resposta, Restart e Back to home. O Restart repõe a pergunta 1, o timer a 15 e o progresso.
- **A7 ✘ a 375px:** sem scroll horizontal, mas o selo "Powered by Netlify" (iframe fixo de 202×64px) **tapa os botões Saved e Profile** do menu de baixo e **metade direita do botão Continue** no ecrã das perguntas. Em desktop está tudo bem.
- **Casos limite ✔:** clicar várias vezes ou noutra opção depois de responder não muda a resposta; sair a meio de uma pergunta e começar outro quiz não deixa dois timers a correr.

### Defeitos
| ID | Descrição | Critério violado | Detetado (durante/teste) | Corrigido? | Prompts para corrigir |
|---|---|---|---|---|---|
| DV1 | Pontos da semana do Daily Streak cortados (os ecrãs encolhiam o conteúdo) | A7 | Durante (16:21, pelo agente) | Sim, no mesmo turno | 0 |
| DV2 | My Quizzes e banner da sequência estranhos no layout de PC | A7 | Durante (16:57, pelo piloto) | Sim | 1 |
| DV3 | A 1.ª correção de DV2 não cabia a 1024px | A7 | Durante (16:57, pelo agente) | Sim, no mesmo turno | 0 |
| DT1 | A 375px, o selo do Netlify tapa Saved, Profile e metade do Continue | A7 | Teste final (ronda 1) | **Sim, na ronda 2** (`fd18f57`, publicado antes das 23:00). O Continue fica visível com scroll. | 1 (fora do tempo de desenvolvimento) |

### Retro do piloto
- Esforço: **1** · Frustração: **2**
- Ideias principais: muito controlo, mas pouca previsibilidade ("o agente copiou literalmente tudo o que estava nessa imagem"); retrabalho no design e nas funcionalidades retiradas; sem bugs funcionais; sentiu falta de uma spec "na decisão das funcionalidades a incluir e na definição dos requisitos de teste"; código simples; verificou só testando; foi mais lento do que esperava. O que faria diferente: um primeiro prompt mais descritivo. Texto completo em `evidencias/retro-vibe.md`.

---

## App 2 — Spec-Driven (responsável: quem fez as Flashcards)

**App:** Study Flashcards · **URL final:** https://flashcards-equipa9.netlify.app (o URL original, https://study-flashcards-spec.netlify.app, ficou com a versão sem a correção do selo)
**Início:** 15:59 · **Fim:** 17:49 (site público) · **Pausas:** ~11 min (17:33–17:44, confirmada pelo piloto) → **~99 min líquidos** (110 min brutos; 94 min até ao último push, às 17:33)

### Resumo
| Métrica | Valor |
|---|---|
| Prompts até ao fim | **22** (1 na sessão da constitution + 21 na principal); 19 até ao push |
| 1.ª versão utilizável (virar, marcar, progresso) | 16:24 (**25 min**) |
| 7 critérios cumpridos, segundo os testes automáticos | 17:11 (**72 min**), já depois do redesign |
| Episódios de retrabalho | **4** |
| Defeitos durante | **4** (3 do código/protótipo, corrigidos pelo agente; 1 de alojamento) |
| Testes automáticos | 78 a passar (39 × 2 larguras), Playwright |
| Âmbito final | Homepage, histórico de sessões, menu, revisão das cartas por grupo, perfil fictício. **Além dos 7 critérios.** |

**Correção do observador:** a `metricas-spec.md` conta 23 prompts, mas um deles (às 17:32) é o resumo automático de continuação de contexto, não uma mensagem do piloto. O total correto é **22**.

### Tempo por fase
"Duração" vai do prompt ao fim da resposta do agente e não inclui a revisão do piloto. Os dados vêm da `metricas-spec.md` e foram confirmados nos timestamps do transcript.

| Fase | Início | Fim | Duração | Prompts | Correções humanas ao artefacto |
|---|---|---|---|---|---|
| constitution | 15:59 | 16:00 | ~1 min | 1 | 1 (comentário temporário retirado) |
| specify | 16:01 | 16:02 | 1 min | 1 | 0 |
| clarify (opc.) | — | — | — | 0 | não usado |
| plan | 16:09 | 16:10 | 1 min | 1 | 0 |
| tasks | 16:13 | 16:13 | 1 min | 1 | 0 |
| tasks: revisão com testes | 16:18 | 16:19 | 2 min | 1 | pedido do piloto (R1) |
| implement v1 | 16:20 | 16:28 | 6 min | 2 | — |
| redesign (design → spec → plan → tasks) | 16:37 | 17:00 | ~6 min de agente | 5 | 1 rejeição das 3 direções |
| redesign: implement | 17:02 | 17:20 | 14 min | 4 | — |
| correções pós-teste | 17:24 | 17:31 | 6 min | 2 | spec atualizada antes do código |
| push + deploy | 17:32 | 17:51 | ~6 min | 4 | — |

Leitura: escrever os artefactos custou **~4 min de agente** (constitution → tasks). O tempo maior está na revisão humana entre fases (ex.: 16:02 → 16:09) e no redesign.

### Log de interações
| # | Hora | Fase | Resumo do prompt | Resultado | Retrabalho | Defeito |
|---|---|---|---|---|---|---|
| 1 | 15:59 | constitution | Texto do guia (enviado por outra sessão) | 3 princípios; o agente leu o guia (quebra da regra 7) | — | — |
| 2 | 16:01 | specify | Pedido inicial, tal e qual (sessão limpa) | Spec com 12 requisitos; 4 omissões decididas pelo agente | — | — |
| 3 | 16:09 | plan | "podes começar, um passo de cada vez" (sem o texto do guia) | HTML/CSS/JS sem build | — | — |
| 4 | 16:13 | tasks | "Sim, avança" | 17 tarefas | — | — |
| 5 | 16:18 | tasks | Incluir testes automáticos | Spec, plan e tasks revistos; 22 tarefas | **R1** | — |
| 6 | 16:20 | implement | "Sim, começa" | Estudar o baralho | — | — |
| 7 | 16:27 | implement | "Sim, avança" | Resumo e restart | — | — |
| 8 | 16:37 | redesign | Novo design, homepage, histórico, revisão por grupo | 3 direções de design | **R2** | — |
| 9 | 16:46 | redesign | "Não gostei de nenhum" + 2 imagens | Protótipo clicável | **R3** | DS1, DS2 |
| 10 | 16:51 | specify | Aprova o design; atualizar specs | Spec com 6 histórias | (R2) | — |
| 11 | 16:54 | plan | "Sim, aprovada" | Plano novo | (R2) | — |
| 12 | 16:59 | tasks | "Sim, aprovado" | +33 tarefas | (R2) | — |
| 13 | 17:02 | implement | "Sim, começa" | Novo design, estudar | (R2) | — |
| 14 | 17:07 | implement | "Sim, avança" | Resumo e shuffle | — | — |
| 15 | 17:12 | implement | "Sim, avança" | Grelhas de revisão | — | — |
| 16 | 17:16 | implement | "Sim, avança" | Homepage, menus, histórico | — | DS3 |
| 17 | 17:24 | correção | Histórico vazio na 1.ª visita | Spec → testes → código | **R4** | — |
| 18 | 17:30 | correção | Mudar a saudação + commit | Spec, teste, código; `4942b6e` | — | — |
| 19 | 17:32 | push | "faz o push" | Rebase sobre 8 commits; push | — | — |
| 20 | 17:44 | deploy | "publica no Netlify" | Pede ao piloto para iniciar sessão | — | — |
| 21 | 17:47 | deploy | "Sim, continua" | Netlify Drop da pasta `public` | — | — |
| 22 | 17:48 | deploy | "Sim, continua" | Site público e verificado; selo a tapar o menu a 375px | — | DS4 |
| DS5 | O URL do novo deploy (`flashcards-equipa9`) dá 404 na raiz: foi publicada a pasta `flashcards/` em vez de `flashcards/public/` | Todos (a app não abre no URL) | Teste final (ronda 2) | **Sim, na ronda 3** (novo deploy só com `flashcards/public/`) | Deploy (não é código) |
| (23) | 17:53 | deploy | Esconder o selo no Netlify | Só num plano pago; nada alterado | — | DS4 |

O prompt 23 foi às 17:53, depois do fim (17:49). Conta-se como tentativa de corrigir DS4, mas não entra nos 22.

### Momentos marcantes
- **15:59–16:13:** constitution → specify → plan → tasks em 14 min de relógio, com ~4 min de trabalho do agente. Quase todo o tempo foi revisão humana.
- **16:02:** a spec fechou sozinha 4 pontos que o pedido deixava em aberto (marcar avança, baralhar recomeça, tema das cartas, nada é guardado). Foram decisões explícitas e revistas, em vez de implícitas.
- **16:18:** antes de haver código, o piloto pediu testes automáticos. O retrabalho R1 custou 2 min e só tocou em documentos.
- **16:28:** a v1 estava quase completa (só faltava o Shuffle). Às 16:37 o piloto pediu um redesign total e funcionalidades novas, a mesma tentação de ir além do âmbito que se viu no Vibe.
- **16:51:** no redesign, **a spec foi atualizada antes do código**, e o mesmo aconteceu às 17:24 (spec → testes → código). O método manteve-se mesmo quando o âmbito mudou.
- **17:24:** a spec aprovada tinha 4 sessões fictícias no histórico; o piloto só percebeu que não as queria ao usar a app. A spec não substituiu o teste humano.
- **17:31:** **um único commit** para specify → implement; as versões intermédias dos artefactos só existem no transcript.

### Teste final (checklist)
| Ronda | Hora | Critérios OK | Defeitos encontrados |
|---|---|---|---|
| 1 | 22:40 | **6/7** (B1–B6 ✔, B7 ✘ a 375px) | DS4 (ainda presente) |
| 2 | 23:05 | **6/7 no URL entregue** (7/7 em `/public/`) | DS5 |
| 3 | 23:20 | **7/7** | — |

**Ronda 2 (23:05):** o novo deploy foi feito num **site novo**, https://flashcards-equipa9.netlify.app, com a pasta `flashcards/` inteira em vez de `flashcards/public/`. Consequências:
- a raiz do URL dá **404 "Page not found"**; a app só abre em https://flashcards-equipa9.netlify.app/public/;
- o site publica também `specs/`, `tests/`, `package.json` e `playwright.config.js` (não há segredos; `.claude/` não é servido).

**Ronda 3 (23:20):** novo deploy com o conteúdo de `flashcards/public/` na raiz. A raiz responde 200 e `/public/`, `specs/` e `package.json` deixam de ser servidos. Com o `localStorage` limpo, em desktop: o cartão vira e volta, o Shuffle muda a primeira carta (4 diferentes em 5), o progresso vai de 1/8 a 8/8, o resumo bate com o marcado (4/4 e 0/8) e o Restart volta a 1/8. A 375px: sem scroll horizontal; nada fica tapado pelo selo na homepage, no ecrã de estudo nem no resumo. **7/7.**

Na ronda 2, em `/public/`, a correção `bf92ac7` funciona: a 375px, Home, Study e History deixam de ficar tapados e o ecrã de estudo continua bem. O URL antigo (https://study-flashcards-spec.netlify.app) continua sem a correção.

Detalhe da ronda 1 (desktop 1280×800 e 375×812):
- **B1 ✔** 8 cartas com pergunta e resposta.
- **B2 ✔** a carta vira ao clicar e volta ao clicar outra vez.
- **B3 ✔** "To review" e "Known" marcam e avançam para a carta seguinte.
- **B4 ✔** o Shuffle muda a ordem (5 Shuffles deram 5 primeiras cartas diferentes). Baralhar recomeça a sessão e descarta as marcações da sessão em curso, como a spec define.
- **B5 ✔** "N / 8" com barra.
- **B6 ✔** "Session complete" com as contagens certas (testado com 3/5 e 2/6); "See cards" abre cada grupo; o Restart volta à carta 1 de 8.
- **B7 ✘ a 375px:** sem scroll horizontal; o ecrã de estudo está bem, mas o selo do Netlify **tapa Study e History** no menu de baixo da homepage. Em desktop está tudo bem.
- **Extra:** o progresso fica guardado entre visitas (histórico, contagens, streak). A spec original dizia "nada é guardado", mas o redesign aprovado às 16:51 mudou isso.

### Defeitos
| ID | Descrição | Critério violado | Detetado (durante/teste) | Corrigido? | Corrigido na spec ou no código? |
|---|---|---|---|---|---|
| DS1 | Mudar a marca não atualizava as contagens (conflito com `open`) | B6 | Durante (16:47, pelo agente) | Sim | Protótipo |
| DS2 | Texto repetido "Back to to review" | — (bug visível) | Durante (16:48, pelo agente) | Sim | Protótipo |
| DS3 | O teste F2 passava sem verificar nada | — (teste) | Durante (17:18, pelo agente) | Sim | Testes |
| DS4 | A 375px, o selo do Netlify tapa Study e History | B7 | Durante (17:51, pelo agente) e teste final | **Corrigido no código (`bf92ac7`, 22:22); publicado na ronda 2, mas só em `/public/` do site novo.** A correção foi feita **na sessão Vibe**, a pedido do responsável pelo Quiz, e **fora do Spec Kit** (a spec e as tasks não a refletem). | Código, sem spec |

### Retro do piloto
- Esforço: **1** · Frustração: **2**
- Ideias principais: sentiu controlo, porque é mais fácil garantir o pedido antes de haver código e as revisões entre fases ajudam; o retrabalho principal foi o redesign; boa qualidade, ajudada pelos testes automáticos; a spec foi "muito valiosa" e "quanto menos liberdade o agente tinha … melhor foi o output"; crítica à organização em 4 ficheiros; os artefactos permitiriam a outra pessoa continuar; a confiança cresceu, mas o teste humano continuou necessário (exemplo das 17:24); foi rápido. O que faria diferente: especificar também a UI desde o início. Texto completo em `evidencias/retro-spec.md`.

---

## Checklists de aceitação (o mesmo protocolo para os dois métodos)

### Task A — Flash Quiz
| # | Critério | Como testar |
|---|---|---|
| A1 | ≥8 perguntas de escolha múltipla (no código ou em JSON) | Contar as perguntas ao percorrer o quiz |
| A2 | Uma pergunta de cada vez, com 3–4 opções | Inspeção visual em cada pergunta |
| A3 | Timer por pergunta; timeout conta como errada | Deixar esgotar numa pergunta e confirmar na pontuação final |
| A4 | Indicador de progresso | Verificar que avança em cada pergunta |
| A5 | Feedback imediato (certo/errado) | Responder 1 certa e 1 errada |
| A6 | Ecrã final com nº de certas + botão restart | Terminar; o restart repõe o estado (pontuação, timer, progresso) |
| A7 | Atrativo e responsivo | Desktop + 375px (mobile), sem scroll horizontal nem elementos cortados |

**Edge cases:** clicar várias vezes na mesma resposta; restart a meio de uma pergunta (o timer anterior para?); responder no último segundo.

### Task B — Study Flashcards
| # | Critério | Como testar |
|---|---|---|
| B1 | ≥8 cartas com frente e verso (no código ou em JSON) | Percorrer o deck |
| B2 | A carta vira ao clicar (frente ↔ verso) | Clicar duas vezes na mesma carta |
| B3 | Marcar como "known" ou "to review" | Marcar cartas de ambos os tipos |
| B4 | Baralhar o deck | Baralhar e confirmar que a ordem muda |
| B5 | Indicador de progresso | Verificar que avança |
| B6 | Resumo final (known vs to review) + botão restart | Confirmar que as contagens batem com o que foi marcado; o restart repõe tudo |
| B7 | Atrativo e responsivo | Desktop + 375px |

**Edge cases:** baralhar depois de marcar cartas (as marcações mantêm-se?); mudar a marcação de uma carta; restart depois de baralhar.

---

## Comparação lado a lado (parcial; Fase 3 por completar)

| Métrica | Vibe (Quiz) | Spec (Flashcards) |
|---|---|---|
| Tempo total | ~72 min líquidos (76 brutos) | ~99 min líquidos (110 brutos); 94 até ao push |
| Tempo até cumprir os 7 critérios (1.ª vez) | **4 min** | 72 min (depois do redesign); a v1 tinha 6/7 aos 29 min |
| Nº de prompts | 36 (15 de desenvolvimento) | 22 (12 deles eram só "sim, avança/aprovado") |
| Episódios de retrabalho | **6** (2 de design + 4 funcionalidades retiradas) | **4** (1 só em documentos, antes do código) |
| Funcionalidades criadas e retiradas | 4 | 0 (as 3 direções de design rejeitadas eram propostas, não código) |
| Defeitos (durante) | 3 (todos de layout) | 4 (2 no protótipo, 1 num teste, 1 de alojamento) |
| Defeitos (teste final, 1.ª ronda) | 1 (selo do Netlify) | 1 (selo do Netlify) |
| Critérios OK à 2.ª ronda | 7/7 | 6/7 no URL entregue (404); 7/7 em `/public/` |
| Critérios OK na ronda final | 7/7 (ronda 2) | 7/7 (ronda 3) |
| Rondas de teste até 7/7 | 2 | 3 (a 2.ª falhou por erro de deploy, não de código) |
| Critérios OK à 1.ª ronda | 6/7 | 6/7 |
| Testes automáticos | 0 (só os testes manuais do agente no browser) | 78 |
| Esforço / frustração (piloto) | 1 / 2 | 1 / 2 |
| Linhas de código / nº de ficheiros | 1990 / 4 (maior: `style.css`, 890; `app.js`, 807) | 1269 / 4 (maior: `style.css`, 785; `app.js`, 302) + 636 de testes + 771 de artefactos |
| Lighthouse mobile (Perf / A11y / BP / SEO) | 90* / 89 / 100 / 100 | 100 / 100 / 100 / 90 |
| Lighthouse desktop (Perf / A11y / BP / SEO) | 96 / 96 / 100 / 100 | 100 / 100 / 100 / 90 |
| Peso da página | 88 KiB | 85 KiB |
| Funções em `app.js` (aprox.) | 38 em 808 linhas | 28 em 303 linhas |
| Legibilidade (média das 2 notas) | _por medir_ | _por medir_ |
| *(opc.)* Teste de manutenção: prompts / tempo / defeitos | | |

\* Mediana de 3 execuções em mobile (62, 90, 92). A de 62 teve um bloqueio pontual de 1,1 s no thread principal, que não se repetiu.

### Lighthouse (12/12, ~22:50; relatórios em `evidencias/lighthouse/`)
- **Quiz:** a acessibilidade perde pontos por **contraste de cor insuficiente** e, em mobile, por **botões sem nome acessível** (ícones do menu e cartões). O LCP em mobile ronda os 3 s (as Flashcards ficam em 1,3 s).
- **Flashcards:** 100 em tudo exceto SEO (90: falta a meta description). A acessibilidade a 100 coincide com os critérios de acessibilidade escritos na spec e testados pelos 78 testes.
- Os dois sites pesam o mesmo (~85–88 KiB). A diferença está na qualidade, não no tamanho.

### Código (contagem do observador)
- **Quiz:** 1994 linhas em 4 ficheiros; o `app.js` tem 808 linhas (≈38 funções) e o `style.css` 891. O texto do utilizador entra no DOM por `textContent` (os 23 `innerHTML` são só modelos fixos), por isso não há risco de injeção.
- **Flashcards:** 1273 linhas de app em 4 ficheiros (`app.js` com 303), mais 637 de testes e 779 de artefactos da spec. Em linhas de app, o Spec fez **36% menos código**, apesar de ter um âmbito parecido (homepage, histórico, revisão por grupo).

Gráficos: `relatorio/graficos.html` (interativo, com tabela de dados) e `relatorio/graficos-light.png` / `graficos-dark.png` (para os slides).

## Ameaças à validade observadas
- Efeito de ordem/aprendizagem: **mitigado** (as apps foram feitas em paralelo, por pilotos diferentes); no crossover da turma esse efeito é controlado entre equipas
- Tasks não idênticas
- Uma única tentativa (n=1)
- Familiaridade com as ferramentas (Spec Kit novo para a equipa; o guia usava `--ai claude`, que já não existe na v1.5.0)
- **Pilotos diferentes em cada método:** o efeito da pessoa (experiência, estilo de prompting) mistura-se com o efeito do método
- **Equipa dividida durante o desenvolvimento:** cada um fez uma app sozinho, o que se afasta da regra "do not split the team"; a coordenação de equipa só pôde ser avaliada de forma indireta
- **O observador é uma IA da mesma família do agente;** classificar retrabalho e defeitos é interpretação dele
- Apps pequenas, que tendem a favorecer o Vibe
- **Âmbito muito além dos critérios nas duas apps** (Vibe: modos, editor, favoritos; Spec: homepage, histórico, revisão por grupo). Os tempos medem "app ao gosto do piloto", não "cumprir os critérios", e o esforço deixou de ser comparável no sentido do enunciado.
- **Imagens de referência de design nos dois lados:** o design foi conduzido por referências visuais externas, e não pelo método.

### Desvios ao protocolo
1. **A sessão Vibe foi aberta na raiz do repositório**, não dentro de `quiz/`. O agente tinha acesso a `docs/`, `telemetria/` e ao trabalho do outro piloto.
2. **As `notas-vibe.md` foram reconstruídas pela IA** (o agente da sessão Vibe) a partir do transcript e do `git log`; o piloto confirmou o fim e as pausas. Neste preenchimento, o observador confirmou as horas no transcript.
3. **Retros com ajuda da IA:** o `retro-vibe.md` foi escrito pelo piloto, mas a IA deu factos e perguntas por eixo antes e corrigiu o português depois, sem mudar as opiniões. O `retro-spec.md` declara uma ajuda parecida. Nenhuma das retros é totalmente independente da IA.
4. **O primeiro deploy do Quiz ficou preso** (16:39) e foi repetido; ≈10 min de espera contam para o tempo do Vibe.
5. **Correção do selo do Netlify depois do fim, nas duas apps, feita pela sessão Vibe:** a pedido do responsável pelo Quiz, com a mesma abordagem nas duas (CSS que só se aplica quando o selo existe): `fd18f57` no Quiz e `bf92ac7` nos Flashcards. **Nos Flashcards foi feita fora do Spec Kit** (a spec e as tasks não a refletem) e por outro piloto e outro método. **À hora do teste (22:28–22:40), nenhuma das duas correções estava publicada:** o CSS servido pelos dois sites ainda era o antigo.
6. **Spec: regra 7 quebrada na sessão da constitution** (o agente leu o guia); as fases seguintes foram feitas numa sessão limpa.
7. **Spec: um único commit** para specify → implement, em vez de um por fase; o histórico das fases só existe no transcript. O transcript da sessão da constitution perdeu-se.
8. **Spec: o texto do guia para o `/speckit.plan` não foi usado** (pedido em linguagem natural); o plano escolheu a mesma stack.
9. **Plugins `superpowers` e `i-have-adhd` ativos nas duas sessões** (confirmado pelo responsável pelo Quiz às 23:30). Os pilotos não pediram nenhum. Nos transcripts, a sessão Vibe não tem nenhuma invocação de skill de plugin. A sessão Spec tem **uma**, feita pelo próprio agente e não pedida pelo piloto: `superpowers:brainstorming` às 16:38, no pedido de redesign, fora do fluxo do Spec Kit (as outras invocações são `speckit-*`). As condições eram simétricas; o efeito do plugin limita-se à fase de design do redesign da app Spec.
10. **Pausa da sessão Spec confirmada só depois da sessão** pelo piloto: ~11 min (17:33–17:44), entre o push e o pedido de publicação no Netlify. Os outros intervalos longos (16:02–16:09, 16:28–16:37 e 16:38–16:46) foram trabalho de revisão e correção das specs e contam para o tempo.
11. **Novo deploy dos Flashcards num site diferente, por fim com a pasta certa (ronda 3)** (`flashcards-equipa9` em vez de `study-flashcards-spec`), feito pelo responsável pelo Quiz e com a pasta errada (ver DS5). O URL a entregar tem de ser decidido.
