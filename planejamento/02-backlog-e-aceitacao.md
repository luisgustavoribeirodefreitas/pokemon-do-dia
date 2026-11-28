# Pokémon do Dia — backlog e aceitação

Estrutura para o projeto Jira **Pokémon do Dia**, com chave proposta `PDD`. Os códigos abaixo identificam as tarefas neste documento. Use as chaves reais do Jira quando forem geradas.

- **Épico** — Entregar o Pokémon do Dia no navegador.
- **Histórias** — Consultar o catálogo e receber sugestões (Luís), jogar e retomar a partida diária (Yukio), interagir com a interface em desktop e celular (Pedro).
- **Quadro** — A fazer → Fazendo → Em análise → Feito. Crie uma tarefa por linha e bugs separados quando um cenário de aceitação falhar.
- **Rastreabilidade** — Use a chave Jira no commit e no título do PR. No ticket, registre o link do PR e a validação feita. Marque Feito depois da revisão, do teste e da integração da mudança.

| ID | Tarefa | Responsável | Depende de | Aceite |
|---|---|---|---|---|
| P0 | Aprovar contrato e iniciar a base | Luís, com Pedro e Yukio | — | Estrutura, catálogo com três exemplos e contrato disponíveis na `desenvolvimento`; quadro e acessos conferidos |
| D1 | Criar o gerador do catálogo | Luís | P0 | Lê os dois endpoints por ID em lotes limitados e sinaliza falhas de download |
| D2 | Normalizar e versionar o catálogo completo | Luís | D1 | 1.025 IDs únicos, ordem estável, campos válidos e segundo tipo ausente como `null`; dados incompletos não substituem o catálogo |
| D3 | Implementar buscas e sugestões | Luís | P0 | Busca exata normalizada; prefixo em ordem alfabética com até oito itens; vazio retorna lista vazia |
| L1 | Calcular a resposta diária | Yukio | P0; D2/D3 para aceite integrado | Data local, hash determinístico e ID na faixa de 1 a 1.025 |
| L2 | Comparar os seis atributos | Yukio | P0 | Cores e setas corretas, incluindo tipos invertidos e segundos tipos `null` |
| L3 | Controlar palpites e fim de jogo | Yukio | L1, L2 | Repetido não consome tentativa; silhueta após três erros; vitória e derrota bloqueiam novos palpites |
| L4 | Salvar progresso e gerar resumo e relógio | Yukio | L3 | Reabertura restaura a partida; mudança de dia cria partida nova; emoji sem revelar a resposta |
| L5 | Integrar os fluxos no `main.js` | Yukio | D2, D3, L4, I1–I5 | Uma partida completa liga busca, regras, interface, relógio e cópia |
| L6 | Criar testes da lógica no navegador | Yukio | L1–L4 | `testes.html` exibe resultados reproduzíveis e não altera o progresso de quem joga |
| I1 | Montar estrutura e estilo responsivo | Pedro | P0 | Estrutura do PDF, colunas legíveis, rolagem horizontal da tabela quando necessário |
| I2 | Implementar sugestões e confirmação | Pedro | I1; D3 para aceite integrado | Mouse, toque, setas, Enter, Esc e fechamento ao clicar fora |
| I3 | Exibir linhas de palpite | Pedro | I1 | Sprite, nome, classes, setas e unidades legíveis em português |
| I4 | Exibir silhueta, erros e limpeza | Pedro | I1 | Silhueta escurecida, mensagem temporária e limpeza sem perder controle de foco |
| I5 | Exibir resultado, cópia e relógio | Pedro | I1 | Vitória/derrota, sprite colorido, relógio e confirmação de cópia após sucesso simulado; cópia real validada em L5 |
| P1 | Executar aceitação da versão integrada | Yukio, com Luís e Pedro | L5, L6 | Registrar resultado dos cenários abaixo e vincular bugs encontrados |
| D4 | Finalizar README e publicar | Luís | P1 | README com execução, regras, créditos e limites; link do GitHub Pages validado |

P0 é trabalho compartilhado. Durante o desenvolvimento, D3, L1–L4 e I1–I5 podem avançar com dados ou chamadas simuladas. A implementação de I5 usa o contrato de cópia desde o início; o teste da cópia real ocorre em L5.

## Git e revisão

Mantenham as três branches do PDF a partir da `desenvolvimento`: `feature/dados`, `feature/logica` e `feature/interface`. Cada pessoa abre PR para `desenvolvimento`. Luís Gustavo aprova a integração dos PRs. Nos PRs do Luís, outro integrante faz a revisão. Uma branch pode entregar várias tarefas da mesma frente, com commits separados e tickets vinculados. Atualizem a branch a partir da `desenvolvimento` antes da revisão final. Luís cuida da `main`, que recebe o PR de entrega a partir da `desenvolvimento` após o aceite.

## Aceitação da entrega

Anote navegador e commit testado. Marque cada cenário como Passou, Falhou ou Bloqueado e vincule o ticket correspondente quando necessário.

| Cenário | Resultado esperado |
|---|---|
| Catálogo e busca | 1.025 IDs, Charizard retornado por ID 6, sugestões `char` em ordem alfabética incluindo Charcadet, Charizard, Charmander e Charmeleon |
| Data e horário | Dois navegadores com a mesma data local obtêm o mesmo ID. A chave e o relógio viram à meia-noite local |
| Palpite | Nome inválido ou repetido não consome tentativa. Palpite válido renderiza seis dicas coerentes com `testes.html` |
| Silhueta e fim | Silhueta após três erros. Acerto encerra a partida. Sexto erro revela a resposta e encerra a entrada |
| Retomada | Recarregar no mesmo dia restaura palpites e fim de partida. Registro de outro dia inicia partida nova |
| Cópia | Em HTTPS ou localhost, o texto copiado tem cabeçalho, 1–6 linhas de emojis e nenhum nome da resposta |
| Interface | Desktop e celular. Sugestões funcionam por teclado e toque. As setas e os textos ajudam a entender as dicas |
| Publicação | Jogo e testes abrem pelo endereço publicado. O navegador usa o catálogo local e pode baixar sprites, sem consultar os endpoints de dados da PokéAPI durante a partida |

Para a apresentação, mostrem três palpites, a silhueta, a retomada após recarregar e o resultado em emojis. Deixem `testes.html` e o Jira prontos para abrir caso o professor peça evidências.
