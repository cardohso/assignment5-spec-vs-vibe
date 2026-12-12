# Notas do piloto — Spec-Driven (Flashcards)

Uma linha por acontecimento, com a hora. Inclui as correções feitas à mão em artefactos e as correções diretas no código.

> **Origem:** linhas até às 16:01 registadas na altura; as seguintes foram reconstruídas pelo Claude às 17:40 (atualizadas às 18:00) a partir do transcript e do `git log`, a pedido do piloto. Horas de Portugal (UTC+0). **[piloto]** = só o piloto pode confirmar.

- Início: 15:59
- 15:59 — setup: Spec Kit v1.5.0 (`--integration claude`; o guia usava `--ai claude`, que já não existe)
- 15:59 — plugins `superpowers` e `i-have-adhd` ativos na sessão (decisão do piloto); injetam instruções no arranque
- 15:59 — sessão criada a partir de outra sessão do Claude, com um contexto neutro curto além do comando da constitution
- 16:01 — constitution: o agente leu quase todo o `docs/FASE2-SPEC-DRIVEN.md` e o início de `pedidos-iniciais.md` (quebra da regra 7). Constitution mantida; `docs/`, `telemetria/` e `quiz/` escondidos localmente e specify feito numa sessão limpa (2 transcripts)
- 16:01 — removido à mão o comentário temporário "Sync Impact Report" da constitution
- 16:02 — spec escrita: 7 critérios cobertos, checklist 16/16. O agente decidiu 4 pontos omissos no pedido (marcar avança, baralhar recomeça, tema das cartas, nada é guardado)
- 16:09 — spec aceite sem alterações no ficheiro; plan pedido em linguagem natural, **sem o texto do guia** para o `/speckit-plan`. O plano escolheu à mesma HTML/CSS/JS sem build
- 16:13 — tasks: 17 tarefas
- 16:18 — o piloto pediu testes automáticos antes de implementar → plan, spec e tasks revistos (22 tarefas, Playwright)
- 16:24 — 1.ª parte a funcionar (estudar o baralho), 16 testes passam
- 16:28 — resumo e restart a funcionar, 24 testes passam; só faltava o Shuffle para os 7 critérios
- 16:37 — **mudança de âmbito pedida pelo piloto:** redesign total, homepage, menu de utilizador, histórico e revisão de cartas por grupo. Vai além dos critérios de aceitação (regra 8)
- 16:38 — o plugin `superpowers` (brainstorming) foi ativado nesta fase de design, fora do fluxo do Spec Kit
- 16:46 — as 3 direções de design foram rejeitadas; o piloto deu 2 imagens de referência
- 16:48 — protótipo clicável; o agente detetou e corrigiu nele um bug (nome `open` em conflito com uma função do browser)
- 16:51 — design aprovado; a spec foi atualizada **antes** do código, seguida de plan (16:54) e tasks (16:59, +33 tarefas)
- 17:11 — os 7 critérios originais cumpridos no novo design (30 testes passam)
- 17:20 — app completa, 74 testes passam
- 17:24 — o piloto pediu histórico vazio na primeira visita (a spec aprovada previa 4 sessões fictícias) → corrigido por spec → testes → código
- 17:30 — saudação da primeira visita alterada; spec e teste atualizados
- 17:31 — **um único commit** para specify, plan, tasks e implement, em vez de um por fase; as versões intermédias só existem no transcript
- 17:33 — push (`4942b6e`), 78 testes passam
- 17:44 — deploy pedido ao agente; o piloto iniciou sessão no Netlify e arrastou a pasta `public` (Netlify Drop)
- 17:49 — site público
- 17:51 — verificação do agente no site: tudo funciona em desktop; a 375px o selo "Powered by Netlify" tapa "History" e metade de "Study" no menu de baixo
- 17:53 — o piloto sugeriu esconder o selo no Netlify; a opção exige um plano pago. Por resolver
- 17:59 — decisão do piloto: a app fica como está; o selo será removido mais tarde nas definições do Netlify
- O transcript da sessão da constitution foi apagado com a sessão (16:00); só existem o comando enviado e o resumo do agente
- Fim: 17:49 (site público)
- URL Netlify: https://study-flashcards-spec.netlify.app
- Pausas (minutos, se houve): ~11 min, 17:33–17:44, entre o push e o pedido de publicação no Netlify (confirmada pelo piloto). Os outros intervalos longos (16:02–16:09, 16:28–16:37 e 16:38–16:46) foram trabalho: examinar e, quando necessário, corrigir as specs
