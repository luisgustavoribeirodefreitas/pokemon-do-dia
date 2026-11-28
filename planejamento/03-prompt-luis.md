# Prompt para Luís Gustavo — dados e publicação

Copie o texto abaixo para o assistente de código. Anexe o PDF, a arquitetura e o backlog, ou abra o repositório que já contém esses arquivos.

---

Sou Luís Gustavo (Freitas), responsável por dados, busca, README e publicação no projeto acadêmico **Pokémon do Dia**. Leia o PDF para entender o escopo e confira `01-arquitetura.md` e `02-backlog-e-aceitacao.md`. Se faltar uma fonte ou o código divergir do contrato, mostre a diferença antes de editar.

O jogo é estático, em HTML, CSS e JavaScript separados. Use uma branch por ticket no padrão `task-<número>-<descrição>`. A PDD-6 usa `task-6-gerador-dados`. Meu escopo é `scripts/gerar-dados.js`, `js/dados.js`, `js/busca.js` e `README.md`. A base P0 e qualquer mudança de contrato são combinadas com o grupo. Antes de escrever, confira o estado do Git, a branch e a chave real do ticket, diga quais arquivos vai tocar e espere eu aprovar o plano. Uma tarefa do backlog por vez. Use a `desenvolvimento` como base da branch e como destino de cada PR. Luís Gustavo aprova a integração.

- **PDD-6 (D1)** — Crie o gerador Node.js. Busque `/pokemon/{id}` e `/pokemon-species/{id}` para os IDs de 1 a 1025 em lotes de 10 IDs. Limite o número de chamadas simultâneas. Se falhar uma resposta, informe o ID e o endpoint.
- **PDD-7 (D2)** — Após a integração da PDD-6, gere `const POKEMONS = [...]` ordenado por ID. Normalize gerações I–IX, tipos por `slot` e segundo tipo `null` quando ausente. Preserve decímetros e hectogramas. Valide os 1.025 registros antes de substituir `js/dados.js`. Mantenha o resultado versionado para o navegador carregar o catálogo local.
- **PDD-8 (D3)** — Implemente `buscarPorId`, `buscarPorNome` e `buscarSugestoes` segundo o contrato. Confira o ID 6, nomes com espaços/maiúsculas, prefixo `char`, limite de oito e entrada vazia. `busca.js` fica independente do DOM.
- **PDD-21 (D4)** — Depois da aceitação, atualize como rodar, regras, créditos da fonte e limitações de inspeção do código e do `localStorage`. Prepare o GitHub Pages em `main`/raiz e valide o link quando eu autorizar publicar.

O PDF serve de referência. A frente de jogo, integração e testes pertence ao Yukio e a frente de interface pertence ao Pedro. Avise se uma dependência ou ajuste cair nesses arquivos. Na conclusão de cada tarefa, mostre o que mudou, como verificar, os resultados e a mensagem de commit sugerida com a chave Jira real. Aguarde autorização para commit, push, PR ou publicação.
