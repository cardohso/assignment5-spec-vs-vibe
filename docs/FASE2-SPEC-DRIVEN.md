# Fase 2 — App "Study Flashcards" em Spec-Driven Development

**Para:** o piloto da app Spec-Driven
**O que é isto:** tudo o que precisas para fazer a tua parte sozinho, sem depender de ninguém.

---

## 1. Contexto em 30 segundos

O Assignment 5 compara dois métodos de desenvolvimento com IA:
- **Vibe Coding:** prompts soltos, sem planeamento. É o teu colega que faz, no Quiz.
- **Spec-Driven:** especificar primeiro, depois planear, dividir em tarefas e só então implementar. **És tu que fazes, nas Flashcards.**

Somos a **equipa 9 (ímpar)**, por isso: Quiz = Vibe, Flashcards = Spec.

A nota vem do **relatório comparativo**, não da app. A tua app só tem de cumprir os critérios de aceitação. O mais importante é **seguir o método à risca** e **deixar rasto**: commits, transcript e notas.

Quem observa e regista a telemetria das duas apps é um Claude separado, na máquina do teu colega. Esse Claude trabalha a partir do teu transcript e do histórico do Git, que envias no fim (ver o passo 6). **Não tens de preencher tabelas de telemetria.**

---

## 2. Regras da experiência (não quebrar)

1. **Modelo: Claude Code com Opus 5.5.** Confirma com `/model` antes de começar. O teu colega usa o mesmo.
2. **Ferramenta: GitHub Spec Kit**, seguindo as fases por ordem: constitution → specify → (clarify) → plan → tasks → implement.
3. **O pedido inicial é colado tal e qual** a partir de [`pedidos-iniciais.md`](pedidos-iniciais.md), na secção Flashcards. Não acrescentes nada.
4. **Revê cada artefacto antes de avançar** (spec, plan, tasks). Se corrigires alguma coisa, anota-a em `evidencias/notas-spec.md`.
5. **Correções depois de implementar:** sempre que possível, corrige **a spec ou as tasks** e volta a implementar, em vez de pedir ao agente "corrige isto" diretamente no código. Se fizeres uma correção direta, anota-a. É um dado importante para o relatório.
6. **Timebox: máximo de 3h**, do primeiro comando ao deploy. Se acabar o tempo, para e anota o que ficou por fazer.
7. **Uma sessão limpa:** **não** cole este documento, o plano ou a telemetria no Claude que programa, e não lhe peças para os ler. O agente só deve ver o pedido e os comandos do Spec Kit.
8. **Não polir além dos critérios.** As duas apps têm de ter esforço comparável.

---

## 3. Preparação (~10 min)

```bash
# 1. Aceitar o convite do GitHub para o repositório privado e clonar
git clone https://github.com/cardohso/assignment5-spec-vs-vibe.git
cd assignment5-spec-vs-vibe/flashcards

# 2. Instalar o Spec Kit nesta pasta (sem criar um repositório git novo)
uvx --from git+https://github.com/github/spec-kit.git specify init --here --ai claude --no-git
```

- Se o `specify` se queixar de que a pasta não está vazia, aceita ou repete com `--force`. A pasta só tem um `.gitkeep`.
- Se não tiveres `uv`: `brew install uv` (Mac) ou consulta https://docs.astral.sh/uv/.
- Os comandos e flags do Spec Kit mudam com frequência. Em caso de erro, segue o README atual: https://github.com/github/spec-kit

```bash
# 3. Commit da instalação (ainda não conta para o tempo)
cd ..
git add flashcards && git commit -m "spec: specify init (Spec Kit)"
git push
```

---

## 4. Desenvolvimento (cronómetro a contar)

**Abre o Claude Code dentro da pasta `flashcards/`** (é lá que estão os comandos do Spec Kit):

```bash
cd flashcards
claude
```

Escreve a **hora de início** em `evidencias/notas-spec.md`. Depois segue as fases. **Depois de cada fase: rever, fazer commit e push.**

| # | Comando | O que escrever | Commit |
|---|---|---|---|
| 1 | `/speckit.constitution` | `Static single-page web app with no backend, deployable on Netlify. Keep it simple: the goal is to meet the acceptance criteria, not polish. Must be responsive (mobile 375px and desktop).` | `spec: constitution` |
| 2 | `/speckit.specify` | **O texto das Flashcards** de `pedidos-iniciais.md`, tal e qual | `spec: specify` |
| 3 | `/speckit.clarify` *(opcional)* | Responde às perguntas do agente | `spec: clarify` |
| 4 | `/speckit.plan` | `Use the simplest stack that satisfies the spec. Prefer plain HTML, CSS and JavaScript with no build step; card data in a JSON file or JS module.` | `spec: plan` |
| 5 | `/speckit.tasks` | *(sem texto extra)* | `spec: tasks` |
| 6 | `/speckit.implement` | *(sem texto extra)* | `spec: implement` |

**Rever um artefacto** quer dizer abrir o ficheiro gerado (em `flashcards/specs/...` ou `.specify/...`) e confirmar que bate com os critérios. Se corrigires algo, anota no ficheiro de notas, por exemplo `14:32 — spec omitia o restart; corrigi a mão`.

Commit depois de cada fase (no terminal, fora do Claude, ou pedindo ao Claude):
```bash
git add -A && git commit -m "spec: <fase>" && git push
```

### Testar
Abre `flashcards/index.html` no browser (ou o ficheiro que o agente indicar) e testa os 7 critérios:
1. ≥8 cartas com frente e verso
2. A carta vira ao clicar
3. Marcar "known" ou "to review"
4. Baralhar o deck
5. Indicador de progresso
6. Resumo final + restart
7. Responsivo (no browser, ver em largura de telemóvel)

Se algo falhar, corrige pela spec/tasks quando possível (regra 5), faz commit `spec: fix <descrição>` e anota.

### Momentos marcantes
Sempre que acontecer algo relevante, uma linha em `evidencias/notas-spec.md` com a hora. Exemplos:
- `15:10 — o plan escolheu React sem pedirmos`
- `15:40 — perdi 15 min porque a task 7 dependia da 9`
- `16:05 — a spec previu o caso de baralhar depois de marcar; não houve bug`

---

## 5. Deploy no Netlify

A forma mais rápida é o **Netlify Drop** (https://app.netlify.com/drop): arrasta a pasta com o `index.html` final. Se o agente criou um passo de build, arrasta a pasta de output, normalmente `dist/`.

Escreve o **URL** e a **hora de fim** em `evidencias/notas-spec.md`.

---

## 6. Entregar a evidência (obrigatório: sem isto não há telemetria)

**a) Transcript com timestamps.** O Claude Code guarda cada conversa num ficheiro `.jsonl`. Copia o da tua sessão para o repositório:
```bash
# a partir da raiz do repositório
cp "$(ls -t ~/.claude/projects/*flashcards*/*.jsonl | head -1)" evidencias/transcript-spec.jsonl
```
Se o comando não encontrar nada, procura em `~/.claude/projects/` a pasta cujo nome contém `flashcards` e copia o `.jsonl` mais recente.

**b) Versão legível.** No Claude, corre `/export` e guarda como `evidencias/transcript-spec.md`.

**c) Retro (5–10 min, logo a seguir, com a memória fresca).** Preenche `evidencias/retro-spec.md`.

**d) Commit final e aviso:**
```bash
git add -A && git commit -m "spec: evidencias (transcript, notas, retro)" && git push
```
Depois avisa o teu colega com o URL do Netlify.

---

## Checklist rápida
- [ ] `/model` = Opus 5.5
- [ ] Hora de início anotada
- [ ] constitution → specify → (clarify) → plan → tasks → implement, cada um com commit
- [ ] Os 7 critérios testados
- [ ] Deploy no Netlify; URL e hora de fim anotados
- [ ] `transcript-spec.jsonl` + `transcript-spec.md` em `evidencias/`
- [ ] `retro-spec.md` preenchido
- [ ] Push final + aviso ao colega
