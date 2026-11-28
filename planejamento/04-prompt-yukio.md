# Prompt para Yukio — lógica, integração e testes

Copie o texto abaixo para o assistente de código. Anexe o PDF, a arquitetura e o backlog, ou abra o repositório que já contém esses arquivos.

---

Sou Christian (Yukio), responsável pela lógica, integração e testes do **Pokémon do Dia**. Leia o PDF para entender o escopo e confira `01-arquitetura.md` e `02-backlog-e-aceitacao.md`. Se faltar uma fonte ou o código divergir do contrato, mostre a diferença antes de editar.

Crie uma branch por ticket no padrão `task-<número>-<descrição>`, por exemplo `task-9-resposta-diaria`. Meus arquivos são `js/jogo.js`, `js/main.js`, `testes.html` e `js/testes.js`. Antes de escrever, confira o estado do Git, a branch e a chave real do ticket, diga quais arquivos vai tocar e espere eu aprovar o plano. Uma tarefa do backlog por vez. Use a `desenvolvimento` como base da branch e como destino de cada PR. Luís Gustavo aprova a integração.

- **PDD-9 e PDD-10 (L1–L2)** — Use a data de Brasília (`America/Sao_Paulo`) para a chave do dia e aplique FNV-1a conforme o contrato. Use o tamanho do catálogo ordenado para calcular o índice e leia o ID naquela posição. Compare tipos pela posição, trate os dois segundos tipos `null` como iguais e dê setas no sentido da resposta. Mantenha as comparações isoladas do DOM.
- **PDD-11 e PDD-12 (L3–L4)** — Gerencie seis tentativas, repetição, vitória, derrota, silhueta após três erros, progresso em `localStorage`, resumo em emojis e contagem até a próxima meia-noite de Brasília. Demonstre o CRUD do progresso. O primeiro palpite cria o registro, reabrir lê e restaura, novos palpites atualizam e “Apagar meu progresso” remove só a chave `pokemon-do-dia`. Restaure a partida quando a data salva coincidir com `chaveDoDia()` e descarte registros inválidos ou de outra data.
- **PDD-13 (L5)** — Faça `main.js` ligar `aoConfirmarPalpite(nome)` à busca, ao jogo e às funções de tela. Na abertura, reconstrua a partida salva. Atualize o relógio por segundo e teste a virada à meia-noite de Brasília em navegadores com fusos diferentes. Implemente `aoCopiarResultado()` devolvendo a promessa da área de transferência. Combine qualquer ajuste no contrato com o Pedro antes de mudar assinaturas.
- **PDD-14 (L6)** — Cubra os cinco pares de tipos do PDF, direções numéricas, hash conhecido e dentro da faixa, palpite repetido, três erros e encerramento na sexta tentativa. Use dados controlados nos testes da partida e isole o armazenamento do progresso real. Execute também os testes manuais da integração quando os outros módulos estiverem disponíveis.
- **PDD-22 (L7)** — Coordene com Pedro a ação “Consultar PokéAPI” após revelar a resposta. A integração chama `GET /pokemon/{id}` e envia um dado factual para a interface. Preserve o resultado se a consulta falhar.
- **PDD-20 (P1)** — Coordene a aceitação com Luís e Pedro e registre no Jira o resultado do CRUD local e da consulta real à API.

O seed de três Pokémon permite testar componentes em paralelo; a partida completa integra o catálogo real. Luís é dono de dados e busca, Pedro é dono do HTML, do CSS e do DOM. Se precisar de alteração nesses arquivos, descreva o bloqueio. No fim de cada tarefa, informe arquivos, resultados dos testes e mensagem de commit sugerida com a chave Jira real. Aguarde autorização para commit, push ou PR.
