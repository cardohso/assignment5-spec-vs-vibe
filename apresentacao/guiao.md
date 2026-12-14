# Guião da apresentação (10 minutos)

Segue a divisão do `docs/plano.md`. Os tempos são **acumulados**: usem o cronómetro e vejam se estão no tempo ao fim de cada bloco.

| Slides | Bloco | Quem | Duração | Acaba aos |
|---|---|---|---|---|
| 1–2 | Pergunta e experiência | João | 1:00 | 1:00 |
| 3 | Demo lado a lado | João, depois Vasco | 3:00 | 4:00 |
| 4–5 | Números | Vasco | 2:00 | 6:00 |
| 6–8 | Três ideias principais | João | 2:00 | 8:00 |
| 9 | Ameaças à validade | Vasco | 1:00 | 9:00 |
| 10–11 | Conclusão | Os dois | 1:00 | 10:00 |
| 12 | Referências (fica no ecrã durante as perguntas) | — | só passar | — |

---

## Slides 1–2 · João · 1:00
- "Com agentes de IA a escrever o código, ainda vale a pena seguir um método? Foi isto que testámos."
- Duas apps parecidas, feitas ao mesmo tempo, com o mesmo modelo: o Quiz em Vibe Coding e as Flashcards com o Spec Kit.
- Cada app tinha 7 critérios de aceitação e o limite era 3 horas. Medimos tempo, prompts, retrabalho, defeitos, código e Lighthouse.

## Slide 3 · Demo · 3:00 (1:30 cada)
Deixem as duas apps abertas no browser **antes** de começar, cada uma no seu separador.

**João: Flash Quiz (1:30)**
1. Página inicial: os modos e as categorias.
2. Entrar em Solo Mix: uma pergunta de cada vez, 4 opções e o temporizador a descer.
3. Responder: mostra se está certo ou errado. Deixar uma pergunta esgotar o tempo para mostrar que conta como errada.
4. Ecrã final com a pontuação.
5. Frase de fecho: "Tudo isto, e muito mais do que era pedido, sem uma linha de especificação."

**Vasco: Study Flashcards (1:30)**
1. Página inicial: o baralho e as estatísticas.
2. Start studying: virar a carta, marcar Known / To review e mostrar que passa à seguinte.
3. Shuffle: recomeça baralhado.
4. History: as sessões anteriores.
5. Frase de fecho: "Antes de haver código, cada um destes comportamentos já estava escrito na spec."

**Plano B:** se a internet falhar, ficam no slide 3 e explicam a partir das capturas de ecrã.

## Slides 4–5 · Vasco · 2:00
- **Slide 4:** "O Vibe cumpriu os 7 critérios em 4 minutos. O Spec só aos 72, porque pedimos um design novo a meio." Os 27 minutos a mais deram 78 testes e 779 linhas de documentos. A literatura também se divide (Peng contra Becker).
- **Slide 5:** menos 36% de código, 78 testes contra 0, acessibilidade 100 contra 89, legibilidade 4,0 contra 3,0. Ser honesto: nos defeitos ficaram quase iguais (3 contra 4).

## Slides 6–8 · João · 2:00 (~40 s cada)
- **Slide 6:** "No Vibe, as decisões apareceram a meio, já com código feito: o que é o 'Saved' só ficou decidido ao minuto 44, e que também era para PC ao minuto 64. No Spec, ao minuto 3 já havia 4 decisões escritas."
- **Slide 7:** "Mudar de ideias custa menos em texto do que em código." No Vibe, 4 funcionalidades foram feitas e depois retiradas. No Spec, o design novo passou primeiro pela spec, pelo plano e pelas tarefas.
- **Slide 8:** "Mas nenhum método travou o âmbito." O Spec tinha uma regra escrita contra funcionalidades a mais, e mesmo assim fomos além do pedido. A decisão de parar continua a ser nossa.

## Slide 9 · Vasco · 1:00
- "Duas apps pequenas dão pistas, não regras gerais."
- O que não conseguimos resolver: uma pessoa por método, uma só tentativa e apps pequenas.
- O que reduzimos: ler a tabela de baixo depressa, sem parar em cada linha.

## Slides 10–11 · os dois · 1:00
- **João (slide 10):** "Sim, o método ainda importa. Já não serve para escrever código mais depressa. Serve para decidir melhor o que construir." Vibe para explorar, Spec para durar, e nos dois casos decidir o âmbito antes de começar.
- **Vasco:** a ligação a Brooks: a IA tornou fácil a parte acidental, mas a parte essencial continua a ser nossa (Ullrich et al., 2025).
- **Slide 11:** só mostrar. "Spec em 7 eixos, Vibe na velocidade."

---

## Perguntas prováveis

| Pergunta | Resposta curta |
|---|---|
| Não é injusto ser uma pessoa diferente em cada método? | Sim, é a maior limitação. Para a reduzir, usámos o mesmo agente, o mesmo pedido e as mesmas regras de medição, e apoiámos as conclusões em números. |
| Porque é que o Spec demorou 72 min a cumprir os critérios? | Aos 29 min já cumpria 6 de 7. Aos 38 pedimos um design novo, e o último critério só passou com esse design. |
| Porque é que os tempos do slide 6 (76, 110) são diferentes dos do slide 4 (72, 99)? | O slide 6 conta com as pausas; o slide 4 conta sem pausas. |
| A IA não influenciou as vossas notas? | A IA reconstruiu parte das notas a partir das conversas e reviu o texto. As opiniões e as notas de legibilidade são nossas, e os registos originais estão todos no repositório. |
| Usariam Spec num projeto real? | Sim, quando o código tem de ser mantido ou partilhado. Para um protótipo, usaríamos Vibe. |
| Escrever a spec não é lento? | O agente escreveu todos os documentos em cerca de 4 minutos. O que custa é o nosso tempo a rever, e é aí que está o valor. |

## Antes de entrar na sala
- [ ] Abrir as duas apps, uma em cada separador, e fazer uma ronda rápida para confirmar que carregam.
- [ ] Ter o PDF dos slides aberto como reserva, caso o PowerPoint falhe.
- [ ] Ensaiar uma vez do princípio ao fim com cronómetro. Se passarem de 10:30, encurtem a demo.
