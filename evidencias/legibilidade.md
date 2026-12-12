# Notas de legibilidade e manutenção

**Objetivo:** dar ao eixo "Legibilidade e manutenção do código" do relatório uma avaliação humana. As métricas automáticas (linhas, Lighthouse) já existem.

**Como fazer (~10 min cada um, sozinho, sem combinar notas):**
1. Abre os dois ficheiros principais:
   - Quiz (Vibe): `quiz/app.js` (808 linhas)
   - Flashcards (Spec): `flashcards/public/app.js` (303 linhas)
2. Lê cada um durante 3 a 5 minutos, sem correr a app.
3. Para cada ficheiro, imagina esta alteração: **"passar o tempo por pergunta / o número de cartas a ser configurável"**. Quanto tempo demorarias a encontrar onde mexer?
4. Dá as notas abaixo (1 = muito difícil, 5 = muito fácil) e escreve uma frase de justificação.

---

## Resultados (12/12/2026)

Os dois deram só a nota global, sem as notas por critério.

| Avaliador | Quiz (Vibe) | Flashcards (Spec) |
|---|---|---|
| Responsável pelo Quiz | 2 | 4 |
| Responsável pelas Flashcards | 4 | 4 |
| **Média** | **3,0** | **4,0** |

**Responsável pelo Quiz:** "Atribuo 4 valores ao spec-driven e 2 valores ao vibe coded. O ficheiro do Quiz tem mais do dobro das linhas, mistura num só sítio a lógica do jogo, o editor de quizzes, o perfil e os modos extra, e tem várias funções longas (por exemplo, `validateDraft` com cerca de 90 linhas). Para tornar o tempo por pergunta configurável, encontra-se o valor depressa, mas é difícil perceber o que mais seria afetado. O das Flashcards é curto, as funções são pequenas e percebe-se o fluxo de uma ponta à outra." *(texto proposto pela IA a partir de medições dos dois ficheiros e aprovado pelo responsável pelo Quiz)*

**Responsável pelas Flashcards:** "Atribuo 4 valores a ambos. O código é de fácil compreensão, possui comentários que possibilitam uma leitura mais fluida e variáveis com nomes que fazem sentido no contexto em que são utilizadas, o que permitiria a outra pessoa trabalhar a partir desta codebase. No entanto, considero que seria boa prática separar os diferentes componentes do código em múltiplos ficheiros."

---

> Nota para o relatório: cada um conhece melhor o código da app que ele próprio fez. Isto é um viés a declarar.
