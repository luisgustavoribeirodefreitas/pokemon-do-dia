# Pokémon do Dia

Trabalho de Web de Luís Gustavo Freitas, Christian Yukio e Pedro Sarri. O site será um jogo diário de palpites em HTML, CSS e JavaScript. O desafio é o mesmo para todos e muda à meia-noite de Brasília.

## Desenvolvimento

1. Clone o repositório e parta da branch `desenvolvimento`.
2. Crie uma branch por ticket no padrão `task-<número>-<descrição>`, sempre a partir da `desenvolvimento`. Por exemplo, `task-6-gerador-dados` para a PDD-6.
3. Abra o PR para `desenvolvimento` e registre os testes feitos. Luís Gustavo aprova a integração dos PRs e cuida da `main`. Nos PRs do Luís, outro integrante faz a revisão.
4. A versão validada vai da `desenvolvimento` para a `main` em um PR de entrega.

O catálogo em `js/dados.js` tem 1.025 espécies e serve para a escolha diária e as comparações do jogo. A partida integrada também deve demonstrar o CRUD do progresso no `localStorage`.

## Consultar Pokémon na PokéAPI

Abra [catalogo.html](catalogo.html) no navegador e busque `Pikachu` ou `25`. A página chama `GET https://pokeapi.co/api/v2/pokemon/{nome-ou-id}/` e mostra o sprite, os tipos, a altura e o peso retornados. A consulta precisa de conexão com a internet.

O cliente `js/pokeapi.js` expõe `consultarPokemon(nomeOuId)`. Ele pode ser carregado com `defer` antes de `main.js` para que a PDD-22 reutilize a mesma consulta após revelar a resposta.

## Gerar o catálogo

Rode no Node.js 18 ou superior. A geração padrão usa os 1.025 IDs definidos para a entrega.

```bash
node scripts/gerar-dados.js
```

Para incluir as espécies que a PokéAPI disponibilizar depois, use a lista de espécies como fonte dos IDs.

```bash
node scripts/gerar-dados.js --auto
```

O comando grava `js/dados.js` após baixar e validar o catálogo inteiro. Os jogadores recebem o catálogo publicado. A escolha do Pokémon do dia para um catálogo ampliado depende da regra implementada na PDD-9.

- [Arquitetura e contrato](planejamento/01-arquitetura.md)
- [Backlog e critérios de aceitação](planejamento/02-backlog-e-aceitacao.md)
- [Instruções de dados](planejamento/03-prompt-luis.md)
- [Instruções de lógica e integração](planejamento/04-prompt-yukio.md)
- [Instruções de interface](planejamento/05-prompt-pedro.md)

- [Backlog PDD no Jira](https://jira-luis.atlassian.net/jira/software/projects/PDD/boards/4/backlog)
- [Enunciado da disciplina](https://github.com/JoaoChoma/sistemas_web_2026/blob/main/final_space.md)
- [PokéAPI](https://github.com/PokeAPI/pokeapi)
