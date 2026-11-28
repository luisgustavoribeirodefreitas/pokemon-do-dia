# Pokémon do Dia

Trabalho de Web de Luís Gustavo Freitas, Christian Yukio e Pedro Sarri. O site será um jogo diário de palpites em HTML, CSS e JavaScript. O desafio é o mesmo para todos e muda à meia-noite de Brasília.

## Como jogar

1. Escolha um Pokémon pelas sugestões da busca e confirme o palpite.
2. Use as dicas de tipo, geração, altura, peso e cor para ajustar o próximo palpite. Depois do terceiro erro, aparece uma silhueta.
3. A partida termina ao acertar ou após seis tentativas. Na tela de resultado, você pode copiar o resumo em emojis.

A data de Brasília (`America/Sao_Paulo`) é a referência para a virada diária. Na mesma versão publicada, jogadores em fusos diferentes recebem a mesma resposta no mesmo instante. Cada navegador guarda os próprios palpites e o fim da partida em `localStorage`.

## Executar localmente

Com Node.js instalado, inicie um servidor local a partir da raiz do repositório.

```bash
npx --yes http-server . -a 127.0.0.1 -p 8080 -c-1
```

A versão integrada do jogo abre em `http://127.0.0.1:8080/`. Na base atual, já é possível abrir `http://127.0.0.1:8080/catalogo.html` e testar a consulta real à PokéAPI. Use o endereço local para validar o salvamento do progresso e o botão de cópia quando a partida estiver integrada.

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

## Publicação

Após aprovar a versão integrada na PDD-20, abra o PR de entrega de `desenvolvimento` para `main`. A origem prevista no GitHub Pages é a raiz da `main`. Confirme o endereço publicado sem login e execute os cenários de partida, virada de Brasília, consulta real à PokéAPI e progresso local. [Aceitação integrada](https://jira-luis.atlassian.net/browse/PDD-20) · [Configuração do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-from-a-branch)

## Dados e limitações

O catálogo e a consulta ao vivo usam dados da PokéAPI. Os sprites vêm do repositório de imagens da PokéAPI. A consulta ao vivo e o carregamento de sprites externos precisam de internet. [PokéAPI](https://pokeapi.co/) · [Repositório de sprites](https://github.com/PokeAPI/sprites)

A resposta fica acessível ao inspecionar o código no navegador. O jogador também pode editar ou limpar o próprio progresso pelas ferramentas de desenvolvedor.

## Referências do projeto

- [Arquitetura e contrato](planejamento/01-arquitetura.md)
- [Backlog e critérios de aceitação](planejamento/02-backlog-e-aceitacao.md)
- [Instruções de dados](planejamento/03-prompt-luis.md)
- [Instruções de lógica e integração](planejamento/04-prompt-yukio.md)
- [Instruções de interface](planejamento/05-prompt-pedro.md)

- [Backlog PDD no Jira](https://jira-luis.atlassian.net/jira/software/projects/PDD/boards/4/backlog)
- [Enunciado da disciplina](https://github.com/JoaoChoma/sistemas_web_2026/blob/main/final_space.md)
- [PokéAPI](https://github.com/PokeAPI/pokeapi)
