# Telemetria — Assignment 5

> Mantido pelo observador (Claude), o mesmo para as duas apps. As fontes são os transcripts `.jsonl` das sessões (com timestamps), o `git log`, as notas dos pilotos (`evidencias/notas-*.md`) e os testes nos URLs.
> Horas no formato HH:MM (hora local).

## Configuração da experiência

| Campo | Valor |
|---|---|
| ID da equipa / grupo | 9 (ímpar → Grupo 1) |
| Quiz (Task A) | Vibe Coding — piloto: membro 1 |
| Flashcards (Task B) | Spec-Driven — piloto: membro 2 |
| Agente / LLM (modelo e versão) | Claude Code + Opus 5.5 (versão do CLI: _registar_) |
| Ferramenta SDD | GitHub Spec Kit (versão: _por preencher_) |
| Ordem | Em paralelo (cada piloto na sua máquina, ao mesmo tempo) |
| Timebox | 3h por app |
| Repositório | github.com/cardohso/assignment5-spec-vs-vibe (privado) |

## Definições operacionais

| Termo | Definição |
|---|---|
| **Prompt / interação** | Cada mensagem enviada pelo piloto ao agente, incluindo os comandos `/speckit.*` |
| **Episódio de retrabalho** | Pedir para refazer, reverter ou descartar algo que o agente já tinha produzido (inclui "volta atrás", "não era isto", reescrever a spec depois de implementada) |
| **Defeito** | Violação de um critério de aceitação ou bug visível. Conta-se *durante* (detetado pelo piloto) e *no teste final* (detetado pelo observador) |
| **"Done"** | Todos os critérios da checklist passam e a app está online no Netlify |
| **Tempo** | Do primeiro prompt ao último deploy, em relógio de parede, com as pausas declaradas descontadas |

---

## App 1 — Vibe Coding (Piloto: membro 1)

**App:** Flash Quiz · **URL:** _por preencher_
**Início:** _HH:MM_ · **Fim:** _HH:MM_ · **Pausas:** _min_

### Log de interações
| # | Hora | Tipo | Resumo do prompt | Resultado | Retrabalho | Defeito |
|---|---|---|---|---|---|---|
| 1 | | feature | | | | |

`Tipo` ∈ feature · fix · retrabalho · pergunta · deploy

### Momentos marcantes
- _HH:MM — …_

### Teste final (checklist)
_Ver a checklist da task correspondente abaixo; registar aqui o resultado de cada ronda._

| Ronda | Hora | Critérios OK | Defeitos encontrados |
|---|---|---|---|
| 1 | | /7 | |

### Defeitos
| ID | Descrição | Critério violado | Detetado (durante/teste) | Corrigido? | Prompts para corrigir |
|---|---|---|---|---|---|

### Retro do piloto
- Esforço (1–5): _ · Frustração (1–5): _
- Notas sobre os 8 eixos: _…_

---

## App 2 — Spec-Driven (Piloto: membro 2)

**App:** Study Flashcards · **URL:** _por preencher_
**Início:** _HH:MM_ · **Fim:** _HH:MM_ · **Pausas:** _min_

### Tempo por fase
| Fase | Início | Fim | Duração | Prompts | Correções humanas ao artefacto |
|---|---|---|---|---|---|
| constitution | | | | | |
| specify | | | | | |
| clarify (opc.) | | | | | |
| plan | | | | | |
| tasks | | | | | |
| implement | | | | | |
| correções pós-teste | | | | | |

### Log de interações
| # | Hora | Fase | Resumo do prompt | Resultado | Retrabalho | Defeito |
|---|---|---|---|---|---|---|
| 1 | | constitution | | | | |

### Momentos marcantes
- _HH:MM — …_

### Teste final (checklist)
| Ronda | Hora | Critérios OK | Defeitos encontrados |
|---|---|---|---|
| 1 | | /7 | |

### Defeitos
| ID | Descrição | Critério violado | Detetado (durante/teste) | Corrigido? | Corrigido na spec ou no código? |
|---|---|---|---|---|---|

### Retro do piloto
- Esforço (1–5): _ · Frustração (1–5): _
- Notas sobre os 8 eixos: _…_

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

## Comparação lado a lado (preenchida na Fase 3)

| Métrica | Vibe | Spec |
|---|---|---|
| Tempo total | | |
| Tempo até à 1.ª versão funcional | | |
| Nº de prompts | | |
| Episódios de retrabalho | | |
| Defeitos (durante) | | |
| Defeitos (teste final, 1.ª ronda) | | |
| Critérios OK à 1.ª ronda | /7 | /7 |
| Esforço / frustração (piloto) | | |
| Linhas de código / nº de ficheiros | | |
| Lighthouse (Perf / A11y / BP) | | |
| Legibilidade (média das 2 notas) | | |
| *(opc.)* Teste de manutenção: prompts / tempo / defeitos | | |

## Ameaças à validade observadas
- Efeito de ordem/aprendizagem: **mitigado** (as apps foram feitas em paralelo, por pilotos diferentes); no crossover da turma esse efeito é controlado entre equipas
- Tasks não idênticas
- Uma única tentativa (n=1)
- Familiaridade com as ferramentas (Spec Kit novo para a equipa)
- **Pilotos diferentes em cada método:** o efeito da pessoa (experiência, estilo de prompting) mistura-se com o efeito do método
- **Equipa dividida durante o desenvolvimento:** cada membro fez uma app sozinho, o que se afasta da regra "do not split the team"; a coordenação de equipa só pôde ser avaliada de forma indireta
- **O observador é uma IA da mesma família do agente;** classificar retrabalho e defeitos é interpretação dele
- Apps pequenas, que tendem a favorecer o Vibe
- _outras que surgirem durante a experiência…_
