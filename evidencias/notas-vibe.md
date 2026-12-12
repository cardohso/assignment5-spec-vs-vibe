# Notas do piloto: Vibe Coding (Quiz)

Uma linha por acontecimento, com a hora (ex.: `15:20: a IA mudou o layout sem pedir`).

> **Origem destas notas:** reconstruídas pelo Claude (agente da sessão Vibe) a partir das horas do
> transcript da sessão (`77c6e22c-….jsonl`) e do `git log`, a pedido do piloto (16:45, atualizadas às 17:06). Horas de Portugal (UTC+0).
> Os campos marcados com **[piloto]** só o piloto pode confirmar.

- Início: 15:49 (primeiro prompt, com o pedido do Quiz colado tal e qual de `pedidos-iniciais.md`)
- 15:49: a IA gerou a app completa num só passo (4 ficheiros: `index.html`, `style.css`, `app.js`, `questions.js`) e testou-a sozinha no browser (resposta certa, tempo esgotado, ecrã final, 375px)
- 15:49: a IA acrescentou extras **não pedidos**: respostas pelo teclado (1–4/A–D), perguntas baralhadas, revisão das respostas no ecrã final, suporte a reduced motion
- 15:49: o servidor de pré-visualização falhou porque o macOS bloqueou o acesso à pasta Documents; a IA contornou-o com um servidor local próprio
- 15:53: commit da versão inicial (`vibe: versão inicial do Flash Quiz`); todos os critérios de aceitação cumpridos
- 15:54: push rejeitado: o membro 2 tinha feito push entretanto (`spec: specify init`); a IA fez rebase e push
- 15:58: pedido de estilo com uma **imagem de referência** ("eu gosto deste estilo") → tema claro com laranja
- 16:04: "quero que fique igual a este": a IA **desaconselhou** copiar a app inteira (arte de terceiros, leaderboard/multijogador exigem backend, risco de enviesar a comparação) e propôs um meio-termo
- 16:04: aceite o meio-termo: ecrã inicial com 4 categorias; perguntas aumentadas de 10 para 32 (8 por categoria)
- 16:08: "copia o design que eu te mandei": a IA replicou o layout dos 3 ecrãs da referência, mas com avatares, imagens e nomes próprios; vários botões ficaram só decorativos ("coming soon")
- 16:13: o piloto pediu alternativas para o que não funcionava; a IA propôs uma tabela de opções e o piloto aceitou a recomendação (Daily Quiz, Blitz, Spin, recordes pessoais, perfil com estatísticas)
- 16:17: commit do redesign + novos modos; 16:18 push com novo rebase sobre `spec: constitution`
- 16:19: separador Saved implementado (guardar perguntas erradas + modo Review)
- 16:21: Spin substituído por **Daily Streak** (sugestão da IA, aceite)
- 16:21: a IA encontrou sozinha, ao testar, um bug de layout (os pontos da semana ficavam cortados porque os ecrãs encolhiam o conteúdo) e corrigiu-o
- 16:23: Leaderboard retirada
- 16:25: sistema de pontos (gemas) retirado
- 16:27: pedida a criação de quizzes pelo utilizador → secção My Quizzes + editor com validação
- 16:32: mal-entendido: o piloto perguntou como guardar um quiz; a IA explicou o editor, mas o piloto referia-se ao separador Saved
- 16:33: Saved transformado em **lista de quizzes favoritos**; a funcionalidade de revisão de perguntas erradas, criada às 16:19, foi retirada
- 16:37: commit de quizzes próprios + favoritos (`fe2764a`) e push
- 16:39: primeiro deploy no Netlify Drop (projeto `flash-quiz-equipa9`); ficou preso no estado "New" sem enviar os ficheiros
- 16:45: o piloto pediu à IA para preencher estas notas a partir do transcript e do git log
- 16:49: o piloto reportou ~10 min à espera do deploy; a IA diagnosticou, pela captura de ecrã das 16:51, que os ficheiros nunca tinham sido enviados e indicou como reenviar e tornar o projeto público
- 16:53: o piloto perguntou se a app era para PC e telemóvel; a IA explicou que no PC aparecia dentro de uma moldura de telemóvel e propôs duas opções
- 16:53: pedido layout próprio para PC: sem moldura, menu lateral, grelhas maiores, pergunta e imagem ao lado das respostas
- 16:57: o piloto reportou que o My Quizzes e o banner da sequência ficavam estranhos no PC; a IA corrigiu-os e ajustou os tamanhos (1024 px e 1280 px) depois de ver que a primeira correção não cabia a 1024 px
- 17:06: site publicado e público em https://flash-quiz-equipa9.netlify.app (a versão publicada já inclui o layout para PC)
- **Funcionalidades criadas e depois retiradas:** Spin (16:08 → 16:21), Leaderboard (16:08 → 16:23), gemas (16:08 → 16:25), revisão de perguntas erradas no Saved (16:19 → 16:33)
- **Desvio ao plano:** a sessão Vibe foi aberta na raiz do repositório e não dentro de `quiz/`
- Fim: **[piloto]** HH:MM (último pedido de desenvolvimento às 16:57; URL entregue à IA às 17:06)
- URL Netlify: https://flash-quiz-equipa9.netlify.app
- Pausas (minutos, se houve): sem pausas visíveis no transcript (maior intervalo entre prompts: ~5 min, 15:54–15:58) **[piloto confirmar]**
