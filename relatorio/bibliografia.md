# Bibliografia (APA 7) e para que serve no relatório

> Pesquisada a 12/12/2026. Antes de entregar, abram cada link uma vez e confirmem que está acessível. Em **[verificar]** estão as referências cujo texto completo não foi lido; só foram vistos excertos e resumos.

## Fundamentos

1. **Brooks, F. P. (1987).** No silver bullet: Essence and accidents of software engineering. *Computer, 20*(4), 10–19. https://doi.org/10.1109/MC.1987.1663532
   → Enquadramento teórico. A distinção entre dificuldades *essenciais* (perceber o que construir) e *acidentais* (escrever o código) é a chave da conclusão: a IA reduz o acidental, mas a decisão do que construir continua por fazer. Foi o que se viu no Vibe, com 4 funcionalidades criadas e depois retiradas.

2. **Karpathy, A. [@karpathy]. (2025, 2 de fevereiro).** *There's a new kind of coding I call "vibe coding"…* [Publicação]. X. https://x.com/karpathy/status/1886192184808149383 **[verificar o link]**
   → Definição original de vibe coding, que Karpathy limitava a projetos descartáveis de fim de semana. Serve para a Introdução.

3. **Sarkar, A., & Drosos, I. (2025).** Vibe coding: Programming through conversation with artificial intelligence. In *Proceedings of the 36th Annual Conference of the Psychology of Programming Interest Group (PPIG 2025)*. https://arxiv.org/abs/2506.23253
   → Primeiro estudo empírico de vibe coding: o ciclo prompt → testar → editar, e o argumento de que a experiência de programação não desaparece, passa a estar em gerir o contexto e avaliar depressa. Serve para os eixos "controlo" e "confiança".

## Spec-Driven Development

4. **GitHub. (2025, 2 de setembro).** *Spec-driven development with AI: Get started with a new open source toolkit*. The GitHub Blog. https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/
   → Apresentação oficial do Spec Kit e da ideia de passar de "o código é a fonte de verdade" para "a intenção é a fonte de verdade". Serve para o Enquadramento e o Método.

5. **GitHub. (2025).** *Spec Kit* [Software]. https://github.com/github/spec-kit
   → A ferramenta usada (v1.5.0). Serve para o Método.

6. **Böckeler, B. (2025).** *Understanding spec-driven development: Kiro, spec-kit, and Tessl*. martinfowler.com. https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html
   → Distingue três níveis: *spec-first*, *spec-anchored* e *spec-as-source*. O nosso uso foi *spec-first* com tendência para *spec-anchored*: no redesign e às 17:24 a spec foi atualizada antes do código, mas a correção do selo foi feita fora da spec. Avisa também que a geração não é determinística e que a spec pode desatualizar-se. Serve para os eixos "valor da especificação" e "manutenção".

7. **Thoughtworks. (2025).** *Spec-driven development* [Technology Radar]. https://www.thoughtworks.com/radar/techniques/spec-driven-development **[verificar]**
   → Uma visão independente da indústria sobre a técnica. Serve para o Enquadramento.

8. **Amazon Web Services. (2025).** *AI-Driven Development Life Cycle: Reimagining software engineering*. AWS DevOps & Developer Productivity Blog. https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/
   → Leitura de base indicada pelo professor. Defende um ciclo em que a IA propõe e o humano valida em cada fase. Foi o que aconteceu no Spec, com 12 dos 22 prompts a serem aprovações ("Sim, avança"). Serve para o Enquadramento e o eixo "controlo".

9. **The BCMS. (2026).** *Spec-driven development (SDD): The definitive 2026 guide*. https://www.thebcms.com/blog/spec-driven-development/ **[verificar]**
   **MarkTechPost. (2026, 8 de maio).** *9 best AI tools for spec-driven development in 2026*. https://www.marktechpost.com/2026/05/08/9-best-ai-tools-for-spec-driven-development-in-2026-kiro-bmad-gsd-and-more-compare/ **[verificar]**
   → As duas referências vêm do enunciado. Servem para justificar a escolha do Spec Kit face ao OpenSpec e ao BMAD.

## Evidência empírica sobre IA no desenvolvimento

10. **Peng, S., Kalliamvakou, E., Cihon, P., & Demirer, M. (2023).** *The impact of AI on developer productivity: Evidence from GitHub Copilot* (arXiv:2302.06590). https://doi.org/10.48550/arXiv.2302.06590
    → Experiência controlada em que o grupo com IA terminou uma tarefa pequena e bem definida 55,8% mais depressa. Contrasta com o nosso resultado: o Vibe cumpriu os critérios em 4 minutos, mas não parou aí. Serve para o eixo "velocidade".

11. **Becker, J., Rush, N., Barnes, E., & Rein, D. (2025).** *Measuring the impact of early-2025 AI on experienced open-source developer productivity* (arXiv:2507.09089). METR. https://arxiv.org/abs/2507.09089 **[verificar a lista de autores]**
    → Ensaio aleatorizado: com IA, programadores experientes foram **19% mais lentos**, mas achavam que tinham sido 20% mais rápidos. É útil para o eixo "velocidade" e para as ameaças à validade: o piloto Vibe deu esforço 1, mas achou o processo "mais lento do que esperava". A perceção subjetiva não é fiável.

12. **DORA / Google Cloud. (2025).** *2025 State of AI-assisted Software Development Report*. https://research.google/pubs/dora-2025-state-of-ai-assisted-software-development-report/
    → Dois resultados relevantes: a IA *amplifica* as práticas que a equipa já tem, e há um paradoxo de confiança (apenas 24% confiam "muito" na IA). Serve para os eixos "confiança" e "coordenação da equipa" e para a conclusão: o método é a prática que a IA amplifica.

13. **GitClear. (2025).** *AI Copilot code quality: 2025 data suggests 4x growth in code clones*. https://www.gitclear.com/ai_assistant_code_quality_2025_research **[verificar o título exato]**
    → Com o uso de IA, há mais código duplicado e mais código reescrito pouco depois de escrito, e menos refatoração. É um estudo de uma empresa do setor, por isso deve ser citado com cautela. Serve para o eixo "legibilidade e manutenção" (Quiz com 1994 linhas e Flashcards com 1273).

14. **Ullrich, J., Koch, M., & Vogelsang, A. (2025).** From requirements to code: Understanding developer practices in LLM-assisted software engineering. In *2025 IEEE 33rd International Requirements Engineering Conference (RE)* (pp. 257–266). IEEE. https://doi.org/10.1109/RE63999.2025.00032 (versão aberta: https://arxiv.org/abs/2507.07548)
    → Entrevistas a 18 profissionais de 14 empresas: os requisitos são muitas vezes demasiado abstratos para dar diretamente à IA e têm de ser divididos em tarefas e completados com decisões de design. Mostra que a ideia de Brooks continua atual. É um estudo de entrevistas e não compara Vibe com Spec. Serve para a conclusão.

## Ferramentas de medição usadas

15. **Google. (2025).** *Lighthouse* (v12) [Software]. https://developer.chrome.com/docs/lighthouse
    → A fonte das métricas de performance e acessibilidade. Serve para o Método e os Resultados.
