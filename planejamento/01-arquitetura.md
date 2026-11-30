# Pokémon do Dia — arquitetura e contrato

Proposta de implementação baseada no PDF de divisão do trabalho, páginas 1 a 13. A divisão de responsabilidades e as regras do jogo vêm do PDF. As decisões de integração abaixo preenchem os pontos em que o PDF deixa o comportamento em aberto.

## Escopo da entrega

Jogo diário para navegador, com seis palpites, comparação por atributo, silhueta após três erros, progresso local e resultado em emojis. HTML, CSS e JavaScript em arquivos separados. Node.js gera o catálogo antes da publicação. O jogo usa `js/dados.js` para os dados da partida e carrega os sprites conforme necessário. A página `catalogo.html` consulta a PokéAPI ao vivo pelo navegador. A PDD-22 reutiliza o mesmo cliente para mostrar dados da resposta após o encerramento da partida. Uma falha na consulta mantém o resultado da partida disponível.

| Pessoa | Frente | Arquivos |
|---|---|---|
| Luís Gustavo (Freitas) | Catálogo, busca, consulta à API, README e publicação | `scripts/gerar-dados.js`, `js/dados.js`, `js/busca.js`, `catalogo.html`, `css/catalogo.css`, `js/catalogo.js`, `js/pokeapi.js`, `README.md` |
| Christian (Yukio) | Regras, estado, integração e testes | `js/jogo.js`, `js/main.js`, `testes.html`, `js/testes.js` |
| Pedro (Sarri) | Interface, eventos e estilos | `index.html`, `css/style.css`, `js/interface.js` |

## Como as partes se ligam

```text
PokéAPI → gerar-dados.js → dados.js → busca.js
                                      ↓    ↓
                                   jogo.js  interface.js ← digitação e seleção
                                      ↑       ↓
                                      └── main.js ← confirmação e cópia
                                             └── pede à interface para renderizar
```

O `index.html` carrega scripts clássicos externos com `defer` na ordem dados, busca, jogo, cliente da PokéAPI, interface e main. `testes.html` carrega dados, busca, jogo e testes. Use caminhos relativos para funcionar no endereço do repositório no GitHub Pages.

`interface.js` manipula o DOM, registra eventos e troca classes. `main.js` coordena chamadas, timer e clipboard. `dados.js`, `busca.js` e `jogo.js` não acessam o DOM. Só o CSS define aparência. O HTML fica sem estilos, scripts inline e atributos de evento.

## Contrato compartilhado

### Dados e busca

```js
{ id: 25, nome: 'pikachu', tipos: ['electric', null], geracao: 1,
  altura: 4, peso: 60, cor: 'yellow' }
```

- `POKEMONS` contém 1.025 IDs únicos de 1 a 1.025 na entrega. Os tipos são ordenados por `slot`. Altura e peso chegam em decímetros e hectogramas.
- `buscarPorId(id)` aceita ID numérico e retorna o objeto ou `undefined`. `buscarPorNome(nome)` retorna o objeto ou `null`, após retirar espaços das pontas e ignorar maiúsculas e minúsculas.
- `buscarSugestoes(texto)` retorna até oito objetos em ordem alfabética, pelo prefixo do nome com a mesma normalização. Entrada vazia retorna `[]`.
- `consultarPokemon(nomeOuId)` consulta `GET /pokemon/{nomeOuId}/` diretamente da PokéAPI e devolve uma promessa de `{ id, nome, tipos, altura, peso, sprite }`. Os tipos são ordenados por `slot`. Altura e peso continuam em decímetros e hectogramas. `sprite` é a URL da imagem ou `null`. A promessa é rejeitada com uma mensagem em português em caso de entrada inválida, registro ausente ou falha da API.
- Sprite por ID: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`.

### Regras e estado

- `chaveDoDia()` usa a data `AAAA-MM-DD` no fuso de Brasília (`America/Sao_Paulo`). Para o mesmo instante e a mesma versão do jogo, navegadores em fusos diferentes usam a mesma chave e escolhem o mesmo ID. O desafio muda para todos à meia-noite de Brasília.
- `idDoDia(chave)` usa FNV-1a de 32 bits. Começa em `2166136261`, aplica `Math.imul(hash ^ codigo, 16777619)` a cada caractere e retorna `POKEMONS[(hash >>> 0) % POKEMONS.length].id`. O catálogo é ordenado por ID. Com o catálogo da entrega, `2026-11-21` gera ID `94`. O ID mencionado no exemplo do PDF é ilustrativo.
- `pokemonDoDia()` busca o ID do dia no catálogo. Use dados controlados nos testes que dependem de um ID específico, incluindo um catálogo com IDs que tenham lacunas. Quando o conjunto de IDs aumentar, publique o novo catálogo na virada de Brasília para preservar a resposta durante o dia.
- `compararPalpite(palpite, resposta)` devolve `{ tipo1, tipo2, geracao, altura, peso, cor }`. Tipo igual na posição dá `verde`, tipo real encontrado na outra posição dá `amarelo` e ausência de correspondência dá `cinza`. Dois segundos tipos `null` dão `verde`. Geração, altura e peso devolvem `verde`, `maior` ou `menor` conforme a **resposta** seja igual, maior ou menor. Cor devolve `verde` ou `cinza`.
- `registrarPalpite(pokemon)` devolve a comparação ou `{ erro: 'repetido' }` / `{ erro: 'terminou' }`, sem consumir tentativa nesses erros. `estadoAtual()` devolve uma cópia de `{ data, palpites: [ids], terminou, venceu }`, incluindo uma cópia da lista. Acerto ou sexto erro encerra a partida.
- `deveMostrarSilhueta()` indica pelo menos três erros. `gerarResultadoEmoji()` usa uma linha por palpite na ordem das seis dicas, sem revelar o nome da resposta. `tempoAteMeiaNoite()` devolve `{ horas, minutos, segundos }` até a próxima meia-noite de Brasília.
- O progresso usa a chave `pokemon-do-dia` de `localStorage`. JSON inválido ou com data diferente de `chaveDoDia()` inicia partida nova. Reabrir no mesmo dia de Brasília restaura as linhas, a silhueta quando aplicável e o fim de jogo. O primeiro palpite cria o registro, a reabertura lê e restaura, e palpites seguintes atualizam. A ação “Apagar meu progresso”, com confirmação, remove apenas a chave `pokemon-do-dia` e volta ao estado inicial. O Yukio integra o fluxo da exclusão e o Pedro implementa o controle da tela. Proposta para aba aberta na virada: o timer detecta a mudança da chave e recarrega uma vez, reaproveitando a inicialização normal.

### Interface e orquestração

| Quem chama | Contrato | Resultado |
|---|---|---|
| Interface | `buscarSugestoes(texto)` | Lista a renderizar no autocompletar |
| Interface | `aoConfirmarPalpite(nome)` | `main.js` resolve o nome, chama o jogo e atualiza a tela |
| Interface | `aoCopiarResultado()` | `main.js` retorna a promessa de gravar os emojis. A interface confirma somente se a promessa resolver e trata a rejeição com `mostrarErro` |
| Main | `renderizarPalpite(pokemon, resultado)` | Adiciona uma linha com sprite, nome e seis dicas |
| Main | `mostrarSilhueta(id)` | Exibe o sprite escurecido pelo CSS |
| Main | `mostrarFimDeJogo({ venceu, resposta, tentativas })` | Mostra resultado, sprite colorido e ação de copiar. `tentativas` é o número de palpites aceitos |
| Main | `atualizarContagem({ horas, minutos, segundos })` | Atualiza o relógio em `HH:MM:SS` |
| Main | `mostrarErro(texto)`, `limparCampo()` | Notifica por dois segundos ou limpa campo e sugestões sem reativar a entrada de uma partida encerrada |

Pedro e Yukio combinam as assinaturas das ações de exclusão do progresso e consulta à PokéAPI antes da integração. Se o Supabase for adotado, a sincronização entra em um ticket separado e o CRUD no navegador continua disponível.

## Ordem de integração

1. Os três aprovam o contrato. Luís coloca os três registros de desenvolvimento (Pikachu, Charizard e Bulbasaur) na base compartilhada. Três registros servem para busca, interface e regras isoladas. Uma partida completa precisa do catálogo real ou de dados controlados no teste.
2. Dados e interface avançam em paralelo. Yukio escreve as regras e os testes isolados. As funções acima definem as fronteiras para os três.
3. Integram-se o catálogo real e a interface. Yukio conecta e valida a partida completa com os três módulos. Os três executam a aceitação.
4. Luís fecha o README, integra a entrega na `main` e valida a execução local a partir dessa branch.

## Execução local e entrega

Com Node.js instalado, inicie um servidor local na raiz do repositório.

```bash
npx --yes http-server . -a 127.0.0.1 -p 8080 -c-1
```

Abra a partida em `http://127.0.0.1:8080/` e os testes da lógica em `http://127.0.0.1:8080/testes.html`. O catálogo abre em `http://127.0.0.1:8080/catalogo.html`. Busque `Pikachu` ou `25` para testar a consulta real à PokéAPI. Use o mesmo endereço para verificar a retomada do progresso e a cópia do resultado.

Com Node.js 18 ou superior, gere o catálogo de entrega com `node scripts/gerar-dados.js`. Para descobrir os IDs disponíveis na PokéAPI, execute `node scripts/gerar-dados.js --auto`. O gerador só substitui `js/dados.js` após validar todos os registros.

Cada ticket parte de `desenvolvimento` e volta a ela em um PR de revisão. A entrega vai para a `main` depois da aceitação da partida, seguindo o procedimento da PDD-21. A entrega inclui o código, o README e as evidências do Jira. Valide a partida local a partir da `main`. [Fluxo e critérios de aceite](02-backlog-e-aceitacao.md) · [PDD-21](https://jira-luis.atlassian.net/browse/PDD-21)

A resposta e o progresso ficam acessíveis pelas ferramentas de desenvolvedor do navegador. A consulta ao vivo e os sprites externos precisam de conexão com a internet.

## Referências técnicas

- [PokéAPI e seus dados](https://github.com/PokeAPI/pokeapi)
- [Fetch no Node.js](https://nodejs.org/api/globals.html#fetch)
- [Cópia para a área de transferência em contexto seguro](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText)
- [Publicação a partir de uma branch no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-from-a-branch)
