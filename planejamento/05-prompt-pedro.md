# Prompt para Pedro — interface

Copie o texto abaixo para o assistente de código. Anexe o PDF, a arquitetura e o backlog, ou abra o repositório que já contém esses arquivos.

---

Sou Pedro (Sarri), responsável pela interface do **Pokémon do Dia**. Leia o PDF para entender o escopo e confira `01-arquitetura.md` e `02-backlog-e-aceitacao.md`. Se faltar uma fonte ou o código divergir do contrato, mostre a diferença antes de editar.

Crie uma branch por ticket no padrão `task-<número>-<descrição>`, por exemplo `task-15-estrutura-interface`. Meus arquivos são `index.html`, `css/style.css` e `js/interface.js`. Antes de escrever, confira o estado do Git, a branch e a chave real do ticket, diga quais arquivos vai tocar e espere eu aprovar o plano. Uma tarefa do backlog por vez. Use a `desenvolvimento` como base da branch e como destino de cada PR. Luís Gustavo aprova a integração.

- **PDD-15 (I1)** — Monte cabeçalho, silhueta, busca e sugestões, área de erro, tabela de palpites e estado final. Use CSS externo e os scripts clássicos externos com `defer` na ordem do contrato. Garanta leitura no celular, com rolagem horizontal na tabela quando necessário.
- **PDD-16 (I2)** — Use `buscarSugestoes(texto)`. Mostre sprite e nome. Setas navegam, Enter confirma, Esc fecha, clique/toque confirma e clique fora fecha. Uma confirmação chama `aoConfirmarPalpite(nome)` uma vez.
- **PDD-17 (I3)** — Implemente `renderizarPalpite(pokemon, resultado)`. Mostre sprite, nome, cores por classe, setas e valores com vírgula em m e kg. Eventos via `addEventListener` e mudanças visuais por classes CSS.
- **PDD-18 (I4)** — Implemente `mostrarSilhueta(id)`, `mostrarErro(texto)` e `limparCampo()`. O CSS escurece a silhueta. O erro fica visível por dois segundos. A limpeza restaura o foco durante a partida.
- **PDD-19 (I5)** — Implemente `mostrarFimDeJogo({ venceu, resposta, tentativas })` e `atualizarContagem({ horas, minutos, segundos })`. Mostre o tempo até a meia-noite de Brasília usando os valores recebidos do jogo. Mostre a resposta colorida, desabilite palpites encerrados e chame `aoCopiarResultado()` no clique. Mostre “Copiado!” depois que a promessa resolver e mostre erro se for rejeitada. Inclua a ação “Apagar meu progresso”, com confirmação antes de chamar o fluxo do Yukio.
- **PDD-22** — Combine com Yukio o controle “Consultar PokéAPI” na tela de resultado após revelar a resposta. A interface mostra o dado retornado e o erro da consulta sem perder a tela de resultado.

Pode validar as funções de tela com os três Pokémon de exemplo e chamadas controladas. Use o contrato para ligar ao código do Yukio quando estiver disponível. Se precisar editar dados, busca ou regras, informe a dependência sem assumir aquela frente. No fim de cada tarefa, informe arquivos, testes em desktop e celular e a mensagem de commit sugerida com a chave Jira real. Aguarde autorização para commit, push ou PR.
