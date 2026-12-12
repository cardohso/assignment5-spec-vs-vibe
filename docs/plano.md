# Plano — Assignment 5: Spec-Driven vs Vibe Coding

> **Princípio orientador:** o professor avalia o **relatório comparativo** (rigor, evidência, validade), não as apps.
> Tudo o que fazemos serve para gerar **evidência comparável**.

## Configuração
- **Equipa 9 (ímpar):** Quiz = **Vibe Coding** · Flashcards = **Spec-Driven**
- **Agente:** Claude Code + **Opus 5.5** nas duas apps · **SDD:** GitHub Spec Kit · **Timebox:** 3h por app
- **Input igual:** o pedido inicial está em [`pedidos-iniciais.md`](pedidos-iniciais.md)
- **Ordem:** as duas apps são feitas **em paralelo**

## Papéis
| Quem | Papel |
|---|---|
| **Responsável pelo Quiz** | Piloto do **Quiz em Vibe** · Fase 0 · autor do **relatório** |
| **Responsável pelas Flashcards** | Piloto das **Flashcards em Spec** (guia: [`FASE2-SPEC-DRIVEN.md`](FASE2-SPEC-DRIVEN.md)) · bibliografia · **slides** |
| **Claude (observador único)** | Preenche [`telemetria.md`](../telemetria/telemetria.md) para as **duas** apps a partir dos transcripts `.jsonl`, do `git log` e das notas dos pilotos. Testa as duas apps no Netlify com a mesma checklist. |

**Fontes da observação:**
- **Vibe:** o transcript local da sessão do responsável pelo Quiz, o `git log` e `evidencias/notas-vibe.md`.
- **Spec:** `evidencias/transcript-spec.jsonl` (enviado pelo responsável pelas Flashcards), o `git log` e `evidencias/notas-spec.md`.

---

## Fase 0 — Preparação rápida (responsável pelo Quiz e Claude)
- [x] ID da equipa (9), modelo (Opus 5.5), repositório privado
- [x] Estrutura do repositório, pedidos iniciais, guia da Fase 2, templates de notas e retro, telemetria
- [x] Repositório no GitHub + convite ao responsável pelas Flashcards como colaborador
- [ ] Enviar ao responsável pelas Flashcards o link do repositório e do guia `docs/FASE2-SPEC-DRIVEN.md`

## Fase 1 — Quiz em Vibe Coding (responsável pelo Quiz) ‖ Fase 2 — Flashcards em Spec (responsável pelas Flashcards)

### Responsável pelo Quiz (Vibe)
**Regras:** sem spec, sem plano, sem tarefas. Ciclo "prompt → run → fix → repeat". Os erros corrigem-se também por prompts.
- [ ] Abrir **uma sessão nova** do Claude Code **dentro de `quiz/`** (não esta sessão, que é a do observador). Confirmar `/model` = Opus 5.5.
- [ ] Anotar a hora de início em `evidencias/notas-vibe.md`.
- [ ] Primeiro prompt = o texto do Quiz em `pedidos-iniciais.md`, tal e qual.
- [ ] Iterar livremente; commit depois de cada passo relevante (`vibe: <resumo>`).
- [ ] Momentos marcantes: uma linha com a hora em `notas-vibe.md`.
- [ ] Deploy no Netlify (Netlify Drop com a pasta `quiz/`); anotar o URL e a hora de fim.
- [ ] Preencher `evidencias/retro-vibe.md`, sozinho e logo a seguir.
- [ ] Avisar o Claude (observador) de que terminou.

### Responsável pelas Flashcards (Spec)
Seguir [`FASE2-SPEC-DRIVEN.md`](FASE2-SPEC-DRIVEN.md) do início ao fim. Entrega: commits por fase, URL, `transcript-spec.jsonl` + `.md`, notas e retro.

### Claude (observador), quando cada piloto terminar
- [ ] Ler o transcript e o `git log` e preencher a secção correspondente em `telemetria.md`.
- [ ] Testar o URL com a checklist (desktop + 375px + edge cases) e registar os defeitos.
- [ ] Se houver defeitos: o piloto corrige **com o seu método**, faz novo deploy, e o Claude repete o teste (ronda 2).

---

## Fase 3 — Evidência objetiva (Claude + os dois)
- [ ] **Claude:** tabela lado a lado, métricas de código (linhas, ficheiros, maior ficheiro/função), Lighthouse nos 2 URLs.
- [ ] **Os dois:** cada um lê o código das duas apps e dá uma nota de legibilidade de 1 a 5, com uma justificação curta.
- [ ] *(opcional, forte)* **Teste de manutenção:** a mesma pequena alteração nas duas apps (ex.: modo escuro), cada uma com o seu método; o Claude regista os prompts, o tempo e os defeitos.
- [ ] **Responsável pelas Flashcards:** gráficos para os slides e o relatório.

## Fase 4 — Relatório (responsável pelo Quiz)
| # | Secção | Fonte principal |
|---|---|---|
| 1 | Introdução + pergunta central | enunciado |
| 2 | Enquadramento teórico | bibliografia (responsável pelas Flashcards) |
| 3 | Método (crossover, equipa 9, constantes, definições, apps em paralelo, observador IA) | este plano + `telemetria.md` |
| 4 | Resultados | tabelas de `telemetria.md`, métricas, Lighthouse |
| 5 | Análise pelos 8 eixos: número + episódio concreto + referência + veredito | `telemetria.md` + retros |
| 6 | Ameaças à validade | secção final de `telemetria.md` |
| 7 | Conclusão: a resposta **da equipa** à pergunta central | discutir com o responsável pelas Flashcards |
| 8 | Referências | responsável pelas Flashcards |
| 9 | Anexos: URLs, repositório, excertos dos logs, **avaliação entre pares** | |
- [ ] Responsável pelas Flashcards revê o relatório.

## Fase 5 — Apresentação (responsável pelas Flashcards faz os slides, apresentam os dois)
| Tempo | Conteúdo | Quem |
|---|---|---|
| 1 min | Pergunta central + desenho da experiência | Responsável pelo Quiz |
| 3 min | Demo lado a lado | Cada um mostra a sua app |
| 2 min | Números (tabela + gráfico) | Responsável pelas Flashcards |
| 2 min | 3 insights mais fortes, com episódios concretos | Responsável pelo Quiz |
| 1 min | Ameaças à validade | Responsável pelas Flashcards |
| 1 min | Conclusão | Juntos |
- [ ] Ensaiar com cronómetro · plano B com screenshots/GIF

## Checklist final de entrega
- [ ] 2 URLs Netlify (testados em mobile)
- [ ] Repositório com commits; artefactos do Spec Kit em `flashcards/`
- [ ] `telemetria.md` completo; transcripts em `evidencias/`
- [ ] Relatório (8 eixos, validade, conclusão, referências, avaliação entre pares)
- [ ] Slides

## Armadilhas a evitar
- ❌ Polir uma app mais do que a outra.
- ❌ Planear "às escondidas" no Vibe.
- ❌ No Spec, deixar o agente gerar tudo sem rever os artefactos.
- ❌ Programar nesta sessão (a do observador). Cada piloto usa uma sessão nova e limpa.
- ❌ Esquecer o `transcript-spec.jsonl`: sem ele não há telemetria da app Spec.
