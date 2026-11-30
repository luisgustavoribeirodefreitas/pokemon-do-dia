# Pokémon do Dia — arquitetura e contrato

Proposta de implementação baseada no PDF de divisão do trabalho, páginas 1 a 13. A divisão de responsabilidades e as regras do jogo vêm do PDF. As decisões de integração abaixo preenchem os pontos em que o PDF deixa o comportamento em aberto.

## Escopo da entrega

Jogo diário para navegador, com seis palpites, comparação por atributo, silhueta após três erros, progresso no navegador e resultado em emojis. Ao abrir o jogo, o navegador carrega o índice de espécies pela PokéAPI. O jogo busca a ficha da resposta, dos palpites salvos e dos novos palpites sob demanda. A página `catalogo.html` e o botão no fim da partida usam o mesmo cliente para consultas de ficha.

| Pessoa | Frente | Arquivos |
|---|---|---|
| Luís Gustavo (Freitas) | Catálogo, busca, consulta à API, README e publicação | `js/pokeapi.js`, `js/busca.js`, `catalogo.html`, `css/catalogo.css`, `js/catalogo.js`, `README.md` |
| Christian (Yukio) | Regras, estado, integração e testes | `js/jogo.js`, `js/main.js`, `testes.html`, `js/testes.js` |
| Pedro (Sarri) | Interface, eventos e estilos | `index.html`, `css/jogo.css`, `js/interface.js` |

## Como as partes se ligam

O `index.html` carrega os scripts externos na ordem PokéAPI, busca, jogo, interface e integração. O `testes.html` carrega as regras do jogo e os testes com dados controlados.

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura da partida, do formulário e da tabela de pistas. |
| `css/jogo.css` | Grade de palpites, cores das dicas e comportamento da tabela no celular. |
| `js/pokeapi.js` | Solicita o índice paginado de espécies e as fichas pela API. Mantém as fichas em memória na página. |
| `js/busca.js` | Busca por ID e nome e gera sugestões a partir do índice recebido. |
| `js/jogo.js` | Calcula a resposta diária, compara atributos, controla tentativas e salva o progresso. |
| `js/interface.js` | Captura eventos do usuário e atualiza sugestões, dicas, silhueta e resultado no DOM. |
| `js/main.js` | Coordena o carregamento, a consulta de cada palpite, a restauração e a atualização da tela. |
| `catalogo.html`, `css/catalogo.css` e `js/catalogo.js` | Montam, estilizam e alimentam a página de consulta avulsa. |
| `testes.html` e `js/testes.js` | Executam os testes das regras e do progresso com dados de teste. |

## Contrato compartilhado

### Dados e busca

```js
{ id: 25, nome: 'pikachu', tipos: ['electric', null], geracao: 1,
  altura: 4, peso: 60, cor: 'yellow' }
```

- `listarEspeciesPokemon()` lê todas as páginas de `/pokemon-species/` e ordena as espécies por ID. O número de registros acompanha o índice da API.
- `carregarPokemonDaPartida(id)` busca a espécie para obter a cor, a geração e a variedade padrão. A ficha da variedade em `/pokemon/` fornece tipos, altura, peso e imagem. A chave usada pelo jogo é o ID da espécie.
- `buscarPorId(id)` aceita ID numérico e retorna o objeto ou `undefined`. `buscarPorNome(nome)` retorna o objeto ou `null`, após retirar espaços das pontas e ignorar maiúsculas e minúsculas.
- `buscarSugestoes(texto)` retorna até oito objetos em ordem alfabética, pelo prefixo do nome com a mesma normalização. Entrada vazia retorna `[]`.
- `consultarPokemon(nomeOuId)` consulta `GET /pokemon/{nomeOuId}/` diretamente da PokéAPI e devolve uma promessa de `{ id, nome, tipos, altura, peso, sprite }`. Os tipos são ordenados por `slot`. Altura e peso continuam em decímetros e hectogramas. `sprite` é a URL da imagem ou `null`. A promessa é rejeitada com uma mensagem em português em caso de entrada inválida, registro ausente ou falha da API.
- Sprite por ID: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`.

### Regras e estado

- `chaveDoDia()` usa a data `AAAA-MM-DD` no fuso de Brasília (`America/Sao_Paulo`). Para o mesmo instante e a mesma versão do jogo, navegadores em fusos diferentes usam a mesma chave e escolhem o mesmo ID. O desafio muda para todos à meia-noite de Brasília.
- `idDoDia(chave, lista)` usa FNV-1a de 32 bits. Começa em `2166136261`, aplica `Math.imul(hash ^ codigo, 16777619)` a cada caractere e retorna `lista[(hash >>> 0) % lista.length].id`.
- A partida em andamento retoma o ID da resposta gravado no primeiro palpite. Caso a API altere a lista de espécies durante o dia, partidas novas podem receber outra resposta.
- `compararPalpite(palpite, resposta)` devolve `{ tipo1, tipo2, geracao, altura, peso, cor }`. Tipo igual na posição dá `verde`, tipo real encontrado na outra posição dá `amarelo` e ausência de correspondência dá `cinza`. Dois segundos tipos `null` dão `verde`. Geração, altura e peso devolvem `verde`, `maior` ou `menor` conforme a **resposta** seja igual, maior ou menor. Cor devolve `verde` ou `cinza`.
- `registrarPalpite(pokemon)` devolve a comparação ou `{ erro: 'repetido' }` / `{ erro: 'terminou' }`, sem consumir tentativa nesses erros. `estadoAtual()` devolve uma cópia de `{ data, palpites: [ids], terminou, venceu }`, incluindo uma cópia da lista. Acerto ou sexto erro encerra a partida.
- `deveMostrarSilhueta()` indica pelo menos três erros. `gerarResultadoEmoji()` usa uma linha por palpite na ordem das seis dicas, sem revelar o nome da resposta. `tempoAteMeiaNoite()` devolve `{ horas, minutos, segundos }` até a próxima meia-noite de Brasília.
- O progresso usa a chave `pokemon-do-dia` de `localStorage`. JSON inválido ou com data diferente de `chaveDoDia()` inicia partida nova. Reabrir no mesmo dia de Brasília restaura as linhas, a silhueta quando aplicável e o fim de jogo. O primeiro palpite cria o registro, a reabertura lê e restaura, e palpites seguintes atualizam. A ação “Apagar meu progresso”, com confirmação, remove apenas a chave `pokemon-do-dia` e volta ao estado inicial. O Yukio integra o fluxo da exclusão e o Pedro implementa o controle da tela. Proposta para aba aberta na virada: o timer detecta a mudança da chave e recarrega uma vez, reaproveitando a inicialização normal.

### Interface e orquestração

| Quem chama | Contrato | Resultado |
|---|---|---|
| Interface | `buscarSugestoes(texto)` | Lista a renderizar no autocompletar |
| Interface | `aoConfirmarPalpite(nome)` | `main.js` resolve o nome, carrega a ficha da API e envia o palpite ao jogo |
| Interface | `aoCopiarResultado()` | `main.js` retorna a promessa de gravar os emojis. A interface confirma somente se a promessa resolver e trata a rejeição com `mostrarErro` |
| Main | `renderizarPalpite(pokemon, resultado)` | Adiciona uma linha com sprite, nome e seis dicas |
| Main | `mostrarSilhueta(pokemon)` | Exibe o sprite escurecido pelo CSS |
| Main | `mostrarFimDeJogo({ venceu, resposta, tentativas })` | Mostra resultado, sprite colorido e ação de copiar. `tentativas` é o número de palpites aceitos |
| Main | `atualizarContagem({ horas, minutos, segundos })` | Atualiza o relógio em `HH:MM:SS` |
| Main | `mostrarErro(texto)`, `limparCampo()` | Notifica por dois segundos ou limpa campo e sugestões sem reativar a entrada de uma partida encerrada |

Pedro e Yukio combinam as assinaturas das ações de exclusão do progresso e consulta à PokéAPI antes da integração. Se o Supabase for adotado, a sincronização entra em um ticket separado e o CRUD no navegador continua disponível.

## Execução local e entrega

Com Node.js instalado, inicie um servidor local na raiz do repositório.

```bash
npx --yes http-server . -a 127.0.0.1 -p 8080 -c-1
```

Abra a partida em `http://127.0.0.1:8080/` e os testes da lógica em `http://127.0.0.1:8080/testes.html`. O catálogo abre em `http://127.0.0.1:8080/catalogo.html`. Busque `Pikachu` ou `25` para testar a consulta real à PokéAPI. Use o mesmo endereço para verificar a retomada do progresso e a cópia do resultado.

Cada ticket parte de `desenvolvimento` e volta a ela em um PR de revisão. A entrega vai para a `main` depois da aceitação da partida, seguindo o procedimento da PDD-21. A entrega inclui o código, o README e as evidências do Jira. Valide a partida local a partir da `main`. [Fluxo e critérios de aceite](02-backlog-e-aceitacao.md) · [PDD-21](https://jira-luis.atlassian.net/browse/PDD-21)

A partida e a página de catálogo precisam de internet para consultar a PokéAPI. Se a API falhar na abertura, o jogo oferece uma nova tentativa de carregamento. Uma consulta de palpite que falha mantém as tentativas e permite tentar de novo.

## Referências técnicas

- [PokéAPI e seus dados](https://github.com/PokeAPI/pokeapi)
- [Fetch no navegador](https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch)
- [Cópia para a área de transferência em contexto seguro](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText)
- [Publicação a partir de uma branch no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-from-a-branch)
