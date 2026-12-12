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

Os dois membros deram só a nota global, sem as notas por critério.

| Avaliador | Quiz (Vibe) | Flashcards (Spec) |
|---|---|---|
| Membro 1 (piloto do Quiz) | 2 | 4 |
| Membro 2 (piloto das Flashcards) | 4 | 4 |
| **Média** | **3,0** | **4,0** |

**Membro 1:** "Atribuo 4 valores ao spec-driven e 2 valores ao vibe coded, …" *(justificação por completar)*

**Membro 2:** "Atribuo 4 valores a ambos. O código é de fácil compreensão, possui comentários que possibilitam uma leitura mais fluida e variáveis com nomes que fazem sentido no contexto em que são utilizadas, o que permitiria a outra pessoa trabalhar a partir desta codebase. No entanto, considero que seria boa prática separar os diferentes componentes do código em múltiplos ficheiros."

---

> Nota para o relatório: cada membro conhece melhor o código da app que ele próprio fez. Isto é um viés a declarar.
