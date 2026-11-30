# Pokémon do Dia — backlog e aceitação

Backlog do [projeto Pokémon do Dia no Jira](https://jira-luis.atlassian.net/jira/software/projects/PDD/boards/4/backlog). Os códigos do PDF foram mantidos ao lado das chaves reais. Entrega em 30/11, conforme o [enunciado](https://github.com/JoaoChoma/sistemas_web_2026/blob/main/final_space.md).

- **Épico** — Entregar o Pokémon do Dia no navegador.
- **Histórias** — Consultar o catálogo e receber sugestões (Luís), jogar e retomar a partida diária (Yukio), interagir com a interface em desktop e celular (Pedro).
- **Quadro** — Tarefas pendentes → Em andamento → Concluído. Registre o PR no ticket enquanto estiver em revisão. Crie bugs separados quando um cenário de aceitação falhar.
- **Rastreabilidade** — Use a chave Jira no commit e no título do PR. No ticket, registre o link do PR e a validação feita. Marque Concluído depois da revisão, do teste e da integração da mudança.

| ID | Jira | Tarefa | Responsável | Depende de | Aceite |
|---|---|---|---|---|---|
| P0 | [PDD-5](https://jira-luis.atlassian.net/browse/PDD-5) | Aprovar contrato e iniciar a base | Luís, com Pedro e Yukio | — | Estrutura, catálogo com três exemplos e contrato disponíveis na `desenvolvimento`; quadro e acessos conferidos |
| D1 | [PDD-6](https://jira-luis.atlassian.net/browse/PDD-6) | Criar o gerador do catálogo | Luís | P0 | Lê os dois endpoints por ID em lotes limitados e sinaliza falhas de download |
| D2 | [PDD-7](https://jira-luis.atlassian.net/browse/PDD-7) | Normalizar e versionar o catálogo completo | Luís | D1 | 1.025 IDs únicos, ordem estável, campos válidos e segundo tipo ausente como `null`; dados incompletos não substituem o catálogo |
| D3 | [PDD-8](https://jira-luis.atlassian.net/browse/PDD-8) | Implementar buscas e sugestões | Luís | P0 | Busca exata normalizada; prefixo em ordem alfabética com até oito itens; vazio retorna lista vazia |
| — | [PDD-24](https://jira-luis.atlassian.net/browse/PDD-24) | Consultar Pokémon ao vivo no navegador | Luís | P0 | Busca por nome ou ID em `catalogo.html` faz requisição real à PokéAPI, mostra os dados e trata falhas |
| L1 | [PDD-9](https://jira-luis.atlassian.net/browse/PDD-9) | Calcular a resposta diária | Yukio | P0; D2/D3 para aceite integrado | Data de Brasília (`America/Sao_Paulo`), hash determinístico e ID obtido pelo índice no catálogo ordenado |
| L2 | [PDD-10](https://jira-luis.atlassian.net/browse/PDD-10) | Comparar os seis atributos | Yukio | P0 | Cores e setas corretas, incluindo tipos invertidos e segundos tipos `null` |
| L3 | [PDD-11](https://jira-luis.atlassian.net/browse/PDD-11) | Controlar palpites e fim de jogo | Yukio | L1, L2 | Repetido não consome tentativa; silhueta após três erros; vitória e derrota bloqueiam novos palpites |
| L4 | [PDD-12](https://jira-luis.atlassian.net/browse/PDD-12) | Salvar progresso e gerar resumo e relógio | Yukio | L3 | CRUD do progresso em `localStorage`, com exclusão somente da chave do jogo. O dia e o relógio viram à meia-noite de Brasília. O emoji preserva o segredo da resposta |
| L5 | [PDD-13](https://jira-luis.atlassian.net/browse/PDD-13) | Integrar os fluxos no `main.js` | Yukio | D2, D3, L4, I1–I5 | Uma partida completa liga busca, regras, interface, relógio e cópia |
| L6 | [PDD-14](https://jira-luis.atlassian.net/browse/PDD-14) | Criar testes da lógica no navegador | Yukio | L1–L4 | `testes.html` exibe resultados reproduzíveis e não altera o progresso de quem joga |
| L7 | [PDD-22](https://jira-luis.atlassian.net/browse/PDD-22) | Demonstrar a consulta à PokéAPI após a partida | Yukio, com Pedro na interface | L5, I5, PDD-24 | Consulta por clique após revelar a resposta, dado real na tela e tratamento de falha |
| I1 | [PDD-15](https://jira-luis.atlassian.net/browse/PDD-15) | Montar estrutura e estilo responsivo | Pedro | P0 | Estrutura do PDF, colunas legíveis, rolagem horizontal da tabela quando necessário |
| I2 | [PDD-16](https://jira-luis.atlassian.net/browse/PDD-16) | Implementar sugestões e confirmação | Pedro | I1; D3 para aceite integrado | Mouse, toque, setas, Enter, Esc e fechamento ao clicar fora |
| I3 | [PDD-17](https://jira-luis.atlassian.net/browse/PDD-17) | Exibir linhas de palpite | Pedro | I1 | Sprite, nome, classes, setas e unidades legíveis em português |
| I4 | [PDD-18](https://jira-luis.atlassian.net/browse/PDD-18) | Exibir silhueta, erros e limpeza | Pedro | I1 | Silhueta escurecida, mensagem temporária e limpeza sem perder controle de foco |
| I5 | [PDD-19](https://jira-luis.atlassian.net/browse/PDD-19) | Exibir resultado, cópia e relógio | Pedro | I1 | Vitória/derrota, sprite colorido, relógio e confirmação de cópia após sucesso simulado e ação “Apagar meu progresso” com confirmação; integração validada em L5 |
| P1 | [PDD-20](https://jira-luis.atlassian.net/browse/PDD-20) | Executar aceitação da versão integrada | Yukio, com Luís e Pedro | L5, L6, L7 | Registrar resultado dos cenários abaixo e vincular bugs encontrados |
| D4 | [PDD-21](https://jira-luis.atlassian.net/browse/PDD-21) | Finalizar README e entregar o código | Luís | P1 | README com apresentação e evidências, execução local documentada e jogo validado na `main` |

P0 é trabalho compartilhado. Durante o desenvolvimento, D3, L1–L4 e I1–I5 podem avançar com dados ou chamadas simuladas. A implementação de I5 usa o contrato de cópia desde o início; o teste da cópia real ocorre em L5.

## Git e revisão

Crie uma branch por ticket a partir de `desenvolvimento`, no padrão `task-<número>-<descrição>`. Use a chave Jira no título do PR e abra o PR para `desenvolvimento`. Luís Gustavo aprova a integração dos PRs. Nos PRs do Luís, outro integrante faz a revisão. Luís administra a `main`, que recebe o PR de entrega após a aceitação. O PR #1 da busca foi aberto com a convenção anterior e já está vinculado à PDD-8.

## Aceitação da entrega

Anote navegador e commit testado. Marque cada cenário como Passou, Falhou ou Bloqueado e vincule o ticket correspondente quando necessário.

| Cenário | Resultado esperado |
|---|---|
| Catálogo e busca | 1.025 IDs, Charizard retornado por ID 6, sugestões `char` em ordem alfabética incluindo Charcadet, Charizard, Charmander e Charmeleon |
| Data e horário | Dois navegadores em fusos diferentes obtêm a mesma chave e o mesmo ID no mesmo instante. A chave e o relógio viram juntos à meia-noite de Brasília. Teste a transição entre `2026-11-28T02:59:59Z` e `2026-11-28T03:00:00Z`. Verifique também que a seleção usa IDs existentes quando um catálogo de teste tem lacunas e inclui novas espécies |
| Palpite | Nome inválido ou repetido não consome tentativa. Palpite válido renderiza seis dicas coerentes com `testes.html` |
| Silhueta e fim | Silhueta após três erros. Acerto encerra a partida. Sexto erro revela a resposta e encerra a entrada |
| Progresso local | Primeiro palpite cria, recarregar lê, novo palpite atualiza e “Apagar meu progresso” exclui apenas o registro do jogo. Registro de outro dia de Brasília inicia partida nova |
| Consulta à PokéAPI | Busque por `Pikachu` e por `25` em `catalogo.html`. Confira as requisições de rede e os atributos exibidos. Depois da partida, a consulta também exibe dados reais da resposta. Em caso de falha, o resultado permanece disponível |
| Cópia | Em HTTPS ou localhost, o texto copiado tem cabeçalho, 1–6 linhas de emojis e nenhum nome da resposta |
| Interface | Desktop e celular. Sugestões funcionam por teclado e toque. As setas e os textos ajudam a entender as dicas |
| Entrega local | Jogo, catálogo e testes abrem a partir de uma cópia da `main`. A partida usa o catálogo local, a consulta faz uma requisição à PokéAPI e as evidências estão no README |

Para a apresentação, mostrem três palpites, a silhueta, a retomada após recarregar e o resultado em emojis. Deixem `testes.html` e o Jira prontos para abrir caso o professor peça evidências.
