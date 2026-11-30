# Pokémon do Dia

Adivinhe o Pokémon secreto em até seis tentativas. Todo mundo recebe o mesmo desafio, que muda à meia-noite de Brasília.

**O jogo pode ser aberto localmente.** [Como rodar o jogo](planejamento/01-arquitetura.md#execução-local-e-entrega)

## Como jogar

1. Digite um nome, escolha um Pokémon nas sugestões e confirme o palpite.
2. Use as pistas de tipo, geração, altura, peso e cor para chegar mais perto da resposta.
3. Depois de três erros, aparece uma silhueta. Ao terminar a partida, você pode compartilhar seu resultado em emojis.

Se fechar a página, você pode voltar à partida do dia no mesmo navegador.

## Dados e progresso

Ao abrir a partida, o navegador consulta a lista de espécies na PokéAPI. A ficha do Pokémon do dia e a de cada palpite confirmado vêm da API conforme o jogo precisa. As fichas consultadas ficam em memória enquanto a página está aberta. A partida precisa de internet para carregar esses dados.

O `localStorage` guarda o progresso da partida, com a data e os IDs necessários para recuperar os palpites ao recarregar. O botão **Apagar meu progresso** remove esse registro.

## Créditos

Projeto de Sistemas Web feito por Luís Gustavo Freitas, Christian Yukio e Pedro Sarri. Os dados e as imagens dos Pokémon vêm da PokéAPI. [PokéAPI](https://pokeapi.co/) · [Sprites](https://github.com/PokeAPI/sprites)

## Organização do projeto

A equipe usou o Jira para dividir as tarefas, acompanhar o progresso e registrar a integração das mudanças. As capturas de 29/11/2026 mostram os 24 itens do projeto concluídos (100%).

![Lista de tarefas do Pokémon do Dia com as histórias, os responsáveis e os status](planejamento/evidencias/jira-lista-tarefas.jpeg)

![Resumo do Pokémon do Dia com o gráfico de status e a atividade recente dos tickets](planejamento/evidencias/jira-resumo-projeto.jpeg)

[Projeto no Jira (requer acesso)](https://jira-luis.atlassian.net/jira/software/projects/PDD/boards/4/backlog)

[Documentação do projeto](planejamento/01-arquitetura.md) · [Planejamento da equipe](planejamento/02-backlog-e-aceitacao.md)
