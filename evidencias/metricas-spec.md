# Métricas — Spec-Driven (Flashcards)

> Dados para o observador preencher a App 2 em `telemetria/telemetria.md`. Extraídos pelo Claude de `transcript-spec.jsonl` e do `git log`, com as definições operacionais desse ficheiro. Horas de Portugal (UTC+0).
> As classificações de retrabalho e de defeitos são **propostas**; a decisão é do observador.

## Resumo

| Métrica | Valor |
|---|---|
| Início | 15:59 |
| Último push | 17:33 (94 min) |
| Fim (site público) | 17:49 (110 min brutos) |
| Pausas | ~11 min, 17:33–17:44, confirmada pelo piloto |
| Tempo líquido até ao site público | ~99 min |
| URL Netlify | https://study-flashcards-spec.netlify.app |
| Prompts | 23 (1 na sessão da constitution + 22 na sessão principal); 19 até ao último push |
| Tempo ativo do agente | ~45 min (soma dos turnos); ~40 min até ao último push |
| 1.ª versão utilizável | 16:24 (25 min): virar, marcar e progresso |
| 7 critérios cumpridos, segundo os testes | 17:11 (72 min) |
| Retrabalho (proposta) | 4 episódios |
| Defeitos (durante, proposta) | 4, todos detetados pelo agente; 1 por resolver (D4) |
| Testes automáticos | 78 passam (39 testes × 2 larguras), repetidos às 17:38 |
| Modelo / Claude Code | Opus 5.5 / 2.1.345 |
| Spec Kit | v1.5.0 |

O prompt da constitution e o do specify foram enviados por outra sessão do Claude, a pedido do piloto. As mensagens trocadas nessa sessão de coordenação **não** estão incluídas nos 23 prompts.

## Tempo por fase

"Duração" vai do prompt ao fim da resposta do agente e não inclui a revisão do piloto.

| Fase | Início | Fim | Duração | Prompts | Correções humanas ao artefacto |
|---|---|---|---|---|---|
| constitution | 15:59 | 16:00 | ~1 min | 1 | 1 (retirado o comentário temporário) |
| specify | 16:01 | 16:02 | 1 min | 1 | 0 |
| clarify | — | — | — | 0 | não usado |
| plan | 16:09 | 16:10 | 1 min | 1 | 0 |
| tasks | 16:13 | 16:13 | 1 min | 1 | 0 |
| tasks: revisão com testes | 16:18 | 16:19 | 2 min | 1 | 1 pedido |
| implement, v1 (2 partes) | 16:20 | 16:28 | 6 min | 2 | — |
| redesign: design | 16:37 | 16:48 | 3 min | 2 | 1 rejeição |
| redesign: spec | 16:51 | 16:52 | 1 min | 1 | 0 |
| redesign: plan | 16:54 | 16:56 | 1 min | 1 | 0 |
| redesign: tasks | 16:59 | 17:00 | 1 min | 1 | 0 |
| redesign: implement (4 partes) | 17:02 | 17:20 | 14 min | 4 | — |
| correções pós-teste | 17:24 | 17:31 | 6 min | 2 | — |
| push | 17:32 | 17:33 | 2 min | 1 | — |
| deploy e verificação | 17:44 | 17:51 | 4 min | 3 | — |
| selo do Netlify | 17:53 | 17:53 | <1 min | 1 | — |

## Log de interações

| # | Hora | Fase | Resumo do prompt | Resultado | Retrabalho | Defeito |
|---|---|---|---|---|---|---|
| 1 | 15:59 | constitution | Texto do guia | 3 princípios; o agente leu o guia (regra 7) | — | — |
| 2 | 16:01 | specify | Pedido inicial, tal e qual | Spec com 12 requisitos | — | — |
| 3 | 16:09 | plan | "podes começar, um passo de cada vez" | HTML/CSS/JS sem build | — | — |
| 4 | 16:13 | tasks | "Sim, avança" | 17 tarefas | — | — |
| 5 | 16:18 | tasks | Incluir testes automáticos | Spec, plan e tasks revistos; 22 tarefas | R1 | — |
| 6 | 16:20 | implement | "Sim, começa" | Estudar o baralho | — | — |
| 7 | 16:27 | implement | "Sim, avança" | Resumo e restart | — | — |
| 8 | 16:37 | redesign | Novo design, homepage, histórico, revisão por grupo | 3 direções | R2 | — |
| 9 | 16:46 | redesign | "Não gostei de nenhum" + 2 imagens | Protótipo clicável | R3 | D1, D2 |
| 10 | 16:51 | specify | Aprova o design; atualizar specs | Spec com 6 histórias | (R2) | — |
| 11 | 16:54 | plan | "Sim, aprovada" | Plano novo | (R2) | — |
| 12 | 16:59 | tasks | "Sim, aprovado" | 33 tarefas novas | (R2) | — |
| 13 | 17:02 | implement | "Sim, começa" | Novo design, estudar | (R2) | — |
| 14 | 17:07 | implement | "Sim, avança" | Resumo e shuffle | — | — |
| 15 | 17:12 | implement | "Sim, avança" | Grelhas de revisão | — | — |
| 16 | 17:16 | implement | "Sim, avança" | Homepage, menus, histórico | — | D3 |
| 17 | 17:24 | correção | Primeira visita vazia | Sessões fictícias retiradas | R4 | — |
| 18 | 17:30 | correção | Saudação da primeira visita + commit | Spec, teste e código | — | — |
| 19 | 17:32 | push | "faz o push" | Rebase sobre 8 commits e push | — | — |
| 20 | 17:44 | deploy | "publica no Netlify" | Pediu o início de sessão ao piloto | — | — |
| 21 | 17:47 | deploy | "Sim, continua" | Netlify Drop em vez de ligação ao GitHub | — | — |
| 22 | 17:48 | deploy | "Sim, continua" | Site público e verificado | — | D4 |
| 23 | 17:53 | deploy | Esconder o selo no Netlify | Só num plano pago; nada alterado | — | D4 |

## Retrabalho (proposta)

| ID | Hora | O que foi refeito | Origem |
|---|---|---|---|
| R1 | 16:18 | Spec, plan e tasks, para incluir testes; ainda sem código | Pedido do piloto |
| R2 | 16:37 | Spec, plan, tasks, página e estilos da v1 | Mudança de âmbito |
| R3 | 16:46 | 3 direções de design descartadas | Piloto não gostou |
| R4 | 17:24 | 4 sessões fictícias, previstas na spec aprovada | Piloto mudou de ideias ao usar a app |

A saudação (17:30) não foi contada: é um ajuste que o próprio agente sugeriu.

## Defeitos encontrados durante o desenvolvimento

Todos detetados pelo agente. D1 a D3 foram corrigidos no mesmo turno. **D4 está por resolver** e afeta o critério B7 (responsivo, sem elementos cortados) no site publicado.

| ID | Hora | Descrição | Onde | Prompts para corrigir |
|---|---|---|---|---|
| D1 | 16:47 | Mudar a marca não atualizava os números (conflito com `open`) | Protótipo | 0 |
| D2 | 16:48 | Texto repetido "Back to to review" | Protótipo | 0 |
| D3 | 17:18 | O teste F2 passava sem verificar nada | Testes | 0 |
| D4 | 17:51 | A 375px, o selo do Netlify tapa "History" e metade de "Study" no menu | Site publicado (o selo é do alojamento, não do código) | por resolver; o piloto vai remover o selo no Netlify, sem mudar a app |

Os testes que falham antes de cada implementação são propositados (escritos primeiro) e não contam como defeitos.

## Código e artefactos

Linhas totais, incluindo linhas em branco.

| Item | Linhas | Ficheiros |
|---|---|---|
| App (`public/`, sem a fonte) | 1252 | 4 (maior: `style.css`, 768) |
| Testes | 636 | 1 |
| Documentos da spec (`specs/`, sem o protótipo) | 771 | 8 |
| Protótipo | 104 | 1 |

## Desvios a declarar nas ameaças à validade

- **Âmbito acima dos critérios:** homepage, histórico, menu e revisão por grupo. O Vibe também cresceu além do pedido.
- **Plugins ativos:** `superpowers` e `i-have-adhd`. O brainstorming do `superpowers` correu às 16:38.
- **Regra 7 quebrada** na sessão da constitution; specify e fases seguintes feitos numa sessão nova.
- **Texto do guia para o plan não usado.**
- **Um só commit** para specify → implement, sem histórico por fase.
- **Transcript da constitution perdido:** a sessão foi apagada.

## Sobre o transcript

`transcript-spec.jsonl` contém as mensagens do piloto e do agente, as chamadas a ferramentas e os timestamps da sessão principal. Foram retirados os registos internos da app, os anexos de contexto e as imagens.

## Por preencher

- [ ] Teste final no URL publicado (observador)
- [ ] Lighthouse
- [x] Esforço (1), frustração (2) e 8 eixos: `retro-spec.md`
