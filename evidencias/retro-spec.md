# Retro do piloto — Spec-Driven (Flashcards)

Preencher **logo a seguir** a acabar, sozinho, sem conversar com o colega antes.

> As perguntas são as do modelo original. O esqueleto foi gerado pelo Claude. As respostas são do piloto; alguns exemplos partiram de sugestões do Claude, com factos e horas das notas, e a escrita foi revista por ele sem alterar o conteúdo.

- **Preenchido às:** 18:06
- **Esforço (1–5):** 1
- **Frustração (1–5):** 2

Para cada eixo, 1 a 3 frases com a tua impressão e, se possível, um exemplo concreto.

## 1. Controlo e previsibilidade
**Sentiste que controlavas o que o agente fazia?**

- Impressão: Sim, porque antes de o agente começar a criar código é bastante mais fácil garantir que o agente cumpre com tudo o que é pedido nos ficheiros de especificações, tarefas e planeamento. As iterações de revisão após cada fase de desenvolvimento também auxiliam imenso a manter controlo sobre o trabalho realizado.

- Exemplo: 16:18: antes de haver código, pedi testes automáticos, e a spec, o plan e as tasks foram revistos.

## 2. Retrabalho
**O que tiveste de refazer, e porquê?**

- Impressão: A principal alteração foi um redesign da app em conjunto com a adição de algumas features para tornar a app mais "realista", como a adição de um mock profile e menus.

- Exemplo: 16:51: a spec do redesign foi atualizada para a rever antes de o agente mexer na app.

## 3. Qualidade e defeitos
**Que bugs apareceram? Foram fáceis de corrigir?**

- Impressão: A qualidade do output do código escrito pelo agente foi sempre boa. Isto aconteceu também devido à adição de testes automáticos para detetar erros simples que auxiliaram os testes manuais na app, e permitiram ao agente detetar e corrigir erros automaticamente, passando para mim a informação dos bugs detetados e corrigidos.
- Exemplo: 16:47, no protótipo do redesign, o contador do total de cards em "To review" e "Known" não estava a funcionar. O agente detetou e corrigiu o erro ao verificar o protótipo.

## 4. Valor da especificação
**Escrever a spec primeiro ajudou ou atrasou?**

- Impressão: A especificação foi muito valiosa para o desenvolvimento, especialmente após uma definição mais clara do design da app, o que ajudou imenso a remover os aspetos mais característicos de apps criadas pelo Claude Code, verificando que, quanto menos liberdade o agente tinha para definir sozinho o que fazer, melhor foi o output.
- Exemplo: 16:51, spec reescrita para o redesign antes do código.

## 5. Legibilidade e manutenção do código
**O código gerado é fácil de perceber e de alterar?**

- Impressão: O código gerado era simples e fácil de compreender. No entanto, a forma default de o Claude trabalhar, usar praticamente um ficheiro de cada tipo (index.html, style.css e app.js, mais um data.js só com os dados), não é boa prática e dificulta a navegação por diferentes elementos do código. Este problema seria acentuado quanto maior fosse o projeto.
- Exemplo: Uso de apenas quatro ficheiros para o código: index.html, style.css, app.js e data.js, com toda a lógica no app.js.

## 6. Coordenação da equipa
**Os artefactos ajudariam outra pessoa a continuar o trabalho?**

- Impressão: Sim, especialmente se a outra pessoa também fosse usar um agente para continuar o trabalho: os artefactos `spec.md`, `plan.md` e `tasks.md` em conjunto com o código e as guidelines criadas forneceriam o necessário para o projeto continuar a ser desenvolvido sem nenhum tipo de problema.
- Exemplo: Existência de ficheiros com toda a especificação e planeamento do projeto até ao momento: `spec.md`, `plan.md` e `tasks.md`.

## 7. Confiança no output da IA
**Confiaste no que gerou? Verificaste tudo ou só parte?**

- Impressão: Verifiquei e experimentei a app em todas as iterações do processo, ainda que o output tenha cumprido satisfatoriamente com o que foi delineado no planeamento. Isso reforçou ao longo do trabalho a confiança na IA. No entanto, algumas alterações só me ocorreram após eu testar a app, o que mostra também a importância de um input humano mesmo depois de ter feito toda uma especificação bem delineada antes de começar a escrever código.
- Exemplo: Às 17:24, ao experimentar a app, reparei que o histórico já trazia sessões fictícias. Estava de acordo com a spec que aprovei, mas não era o que eu queria, e pedi para começar vazio.

## 8. Velocidade
**Foi mais rápido ou mais lento do que esperavas?**

- Impressão: O desenvolvimento foi bastante rápido na minha opinião, mesmo com as alterações nas specs ao longo do percurso. Após ter todos os documentos confirmados, a IA foi bastante competente a implementar o que lhe foi pedido.
- Exemplo: início às 15:59, site público às 17:49.

## O que farias diferente

- Logo numa fase inicial, especificar não apenas os requisitos pedidos a nível funcional, mas pensar mais também em qual seria o aspeto da UI.
