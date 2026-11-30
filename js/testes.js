// testes.js - testes da lógica do jogo (PDD-14)
// Abra testes.html no navegador para ver o resultado.

// 1. Contadores e referências da página
let testesQuePassaram = 0;
let testesQueFalharam = 0;

const listaTestes = document.getElementById("lista-testes");
const resumoTestes = document.getElementById("resumo-testes");

// 2. Mostra o resultado de um teste na lista
function testar(descricao, condicao) {
    let item = document.createElement("li");

    if (condicao) {
        item.textContent = "Passou: " + descricao;
        testesQuePassaram++;
    } else {
        item.textContent = "FALHOU: " + descricao;
        testesQueFalharam++;
    }

    listaTestes.appendChild(item);
}

// Mostra um título para separar os grupos de testes
function grupo(titulo) {
    let item = document.createElement("li");
    let negrito = document.createElement("strong");
    negrito.textContent = titulo;
    item.appendChild(negrito);
    listaTestes.appendChild(item);
}

// 3. Armazenamento falso, para não mexer no localStorage de quem joga
function criarArmazenamentoFalso() {
    let dados = {};

    return {
        dados: dados,
        getItem: function (chave) {
            if (dados[chave] === undefined) {
                return null;
            }
            return dados[chave];
        },
        setItem: function (chave, valor) {
            dados[chave] = String(valor);
        },
        removeItem: function (chave) {
            delete dados[chave];
        }
    };
}

// Cria um Pokémon de mentira só com o que a comparação precisa
function pokemonTeste(id, tipo1, tipo2, geracao, altura, peso, cor) {
    return {
        id: id,
        nome: "teste" + id,
        tipos: [tipo1, tipo2],
        geracao: geracao,
        altura: altura,
        peso: peso,
        cor: cor
    };
}

// ==============================
// 4. Data e resposta diária
// ==============================
function testarRespostaDiaria() {
    grupo("Data e resposta diária");

    testar("02:59:59Z ainda é o dia anterior em Brasília",
        chaveDoDia(new Date("2026-11-28T02:59:59Z")) === "2026-11-27");
    testar("03:00:00Z já é o dia novo em Brasília",
        chaveDoDia(new Date("2026-11-28T03:00:00Z")) === "2026-11-28");

    const catalogoTeste = Array.from({ length: 1025 }, (_, indice) => ({ id: indice + 1 }));
    testar("hash conhecido: 2026-11-21 escolhe o ID 94", idDoDia("2026-11-21", catalogoTeste) === 94);
    testar("o mesmo dia sempre dá o mesmo ID",
        idDoDia("2026-12-01", catalogoTeste) === idDoDia("2026-12-01", catalogoTeste));

    // O índice precisa ficar dentro do catálogo em vários dias
    let todosDentro = true;
    for (let dia = 1; dia <= 31; dia++) {
        let texto = "2026-12-" + String(dia).padStart(2, "0");
        let id = idDoDia(texto, catalogoTeste);
        if (!catalogoTeste.some((pokemon) => pokemon.id === id)) {
            todosDentro = false;
        }
    }
    testar("31 dias seguidos escolhem IDs que existem no catálogo", todosDentro);

    // Catálogo com lacunas e uma espécie nova
    let catalogoComLacunas = [{ id: 3 }, { id: 10 }, { id: 400 }, { id: 1200 }];
    let idsValidos = [3, 10, 400, 1200];
    let sempreValido = true;
    for (let dia = 1; dia <= 31; dia++) {
        let texto = "2027-01-" + String(dia).padStart(2, "0");
        if (!idsValidos.includes(idDoDia(texto, catalogoComLacunas))) {
            sempreValido = false;
        }
    }
    testar("catálogo com lacunas só escolhe IDs que existem", sempreValido);
}

// ==============================
// 5. Comparação dos atributos
// ==============================
function testarComparacao() {
    grupo("Comparação de tipos");

    let fogoVoador = pokemonTeste(1, "fire", "flying", 1, 10, 100, "red");
    let voadorFogo = pokemonTeste(2, "flying", "fire", 1, 10, 100, "red");
    let fogoAgua = pokemonTeste(3, "water", "fire", 1, 10, 100, "red");
    let eletrico = pokemonTeste(4, "electric", null, 1, 10, 100, "yellow");
    let grama = pokemonTeste(5, "grass", null, 1, 10, 100, "green");

    let r = compararPalpite(fogoVoador, fogoVoador);
    testar("1) tipos iguais nas mesmas posições: verde e verde", r.tipo1 === "verde" && r.tipo2 === "verde");

    r = compararPalpite(fogoVoador, voadorFogo);
    testar("2) tipos invertidos: amarelo e amarelo", r.tipo1 === "amarelo" && r.tipo2 === "amarelo");

    r = compararPalpite(fogoVoador, fogoAgua);
    testar("3) um tipo na outra posição: amarelo e cinza", r.tipo1 === "amarelo" && r.tipo2 === "cinza");

    r = compararPalpite(eletrico, fogoVoador);
    testar("4) nenhum tipo em comum: cinza e cinza", r.tipo1 === "cinza" && r.tipo2 === "cinza");

    r = compararPalpite(eletrico, grama);
    testar("5) os dois sem segundo tipo: segundo tipo verde", r.tipo1 === "cinza" && r.tipo2 === "verde");

    grupo("Comparação de números e cor");

    let pequeno = pokemonTeste(6, "normal", null, 1, 5, 50, "brown");
    let grande = pokemonTeste(7, "normal", null, 3, 20, 900, "white");

    r = compararPalpite(pequeno, grande);
    testar("resposta maior: geração, altura e peso dão 'maior'",
        r.geracao === "maior" && r.altura === "maior" && r.peso === "maior");

    r = compararPalpite(grande, pequeno);
    testar("resposta menor: geração, altura e peso dão 'menor'",
        r.geracao === "menor" && r.altura === "menor" && r.peso === "menor");

    r = compararPalpite(pequeno, pequeno);
    testar("valores iguais dão verde", r.geracao === "verde" && r.altura === "verde" && r.peso === "verde");

    testar("cor diferente dá cinza", compararPalpite(pequeno, grande).cor === "cinza");
    testar("cor igual dá verde", compararPalpite(pequeno, pequeno).cor === "verde");
}

// ==============================
// 6. Partida: palpites, silhueta e fim
// ==============================
function testarPartida() {
    grupo("Partida");

    let resposta = pokemonTeste(25, "electric", null, 1, 4, 60, "yellow");
    let errados = [1, 4, 7, 10, 13, 16].map((id) => pokemonTeste(id, "normal", null, 1, 7, 100, "brown"));

    iniciarPartida(resposta, "2026-11-28");
    registrarPalpite(errados[0]);
    let repetido = registrarPalpite(errados[0]);
    testar("palpite repetido devolve erro 'repetido'", repetido.erro === "repetido");
    testar("palpite repetido não consome tentativa", estadoAtual().palpites.length === 1);

    registrarPalpite(errados[1]);
    testar("com dois erros ainda não mostra a silhueta", deveMostrarSilhueta() === false);
    registrarPalpite(errados[2]);
    testar("com três erros mostra a silhueta", deveMostrarSilhueta() === true);

    let copia = estadoAtual();
    copia.palpites.push(999);
    testar("estadoAtual devolve uma cópia", estadoAtual().palpites.length === 3);

    registrarPalpite(resposta);
    let estado = estadoAtual();
    testar("acertar encerra a partida com vitória", estado.terminou === true && estado.venceu === true);
    testar("depois de acertar não aceita palpite", registrarPalpite(errados[3]).erro === "terminou");

    iniciarPartida(resposta, "2026-11-28");
    for (let i = 0; i < 5; i++) {
        registrarPalpite(errados[i]);
    }
    testar("com cinco erros a partida continua", estadoAtual().terminou === false);
    registrarPalpite(errados[5]);
    estado = estadoAtual();
    testar("o sexto erro encerra a partida com derrota", estado.terminou === true && estado.venceu === false);
    testar("partida encerrada não aceita sétimo palpite", registrarPalpite(resposta).erro === "terminou");
}

// ==============================
// 7. Progresso (CRUD) e resumo
// ==============================
function testarProgresso() {
    grupo("Progresso no armazenamento (CRUD)");

    let falso = criarArmazenamentoFalso();
    falso.setItem("outra-chave", "nao-apagar");
    usarArmazenamento(falso);

    let resposta = pokemonTeste(25, "electric", null, 1, 4, 60, "yellow");
    let primeiro = pokemonTeste(1, "grass", "poison", 1, 7, 69, "green");
    let segundo = pokemonTeste(4, "fire", null, 1, 6, 85, "red");
    let terceiro = pokemonTeste(7, "water", null, 1, 5, 90, "blue");
    iniciarPartida(resposta);
    testar("antes do primeiro palpite não existe registro", falso.getItem("pokemon-do-dia") === null);

    registrarPalpite(primeiro);
    testar("Create: o primeiro palpite cria o registro", falso.getItem("pokemon-do-dia") !== null);

    registrarPalpite(segundo);
    let salvo = JSON.parse(falso.getItem("pokemon-do-dia"));
    testar("Update: o segundo palpite atualiza o registro", salvo.palpites.length === 2);

    let lido = carregarProgresso();
    testar("Read: carrega o registro de hoje", lido !== null && lido.palpites[1] === 4);
    const registroAnterior = falso.getItem("pokemon-do-dia");
    const linhasRestauradas = restaurarPartida(resposta, [primeiro, segundo], lido.data);
    testar("Read: monta as duas linhas sem regravar o progresso",
        linhasRestauradas.length === 2 && falso.getItem("pokemon-do-dia") === registroAnterior);

    falso.setItem("pokemon-do-dia", "{json quebrado");
    testar("JSON inválido é descartado", carregarProgresso() === null && falso.getItem("pokemon-do-dia") === null);

    falso.setItem("pokemon-do-dia", JSON.stringify({ data: "2020-01-01", palpites: [1], terminou: false, venceu: false }));
    testar("registro de outro dia é descartado", carregarProgresso() === null);

    registrarPalpite(terceiro);
    apagarProgresso();
    testar("Delete: remove a chave do jogo", falso.getItem("pokemon-do-dia") === null);
    testar("Delete: não mexe em outras chaves", falso.getItem("outra-chave") === "nao-apagar");
    testar("Delete: volta para uma partida sem palpites", estadoAtual().palpites.length === 0);

    grupo("Resumo em emojis");

    iniciarPartida(resposta, "2026-11-28");
    registrarPalpite(primeiro);
    registrarPalpite(resposta);
    let texto = gerarResultadoEmoji();
    let linhas = texto.split("\n");
    testar("tem cabeçalho e uma linha por palpite", linhas.length === 3);
    testar("cabeçalho mostra a data e o placar", linhas[0] === "Pokémon do Dia 2026-11-28 2/6");
    testar("não mostra o nome da resposta", !texto.toLowerCase().includes(resposta.nome));
    testar("acerto vira seis quadrados verdes", linhas[2] === "🟩🟩🟩🟩🟩🟩");

    grupo("Relógio");

    let quaseMeiaNoite = tempoAteMeiaNoite(new Date("2026-11-28T02:59:59Z"));
    testar("1 segundo antes da meia-noite de Brasília falta 00:00:01",
        quaseMeiaNoite.horas === 0 && quaseMeiaNoite.minutos === 0 && quaseMeiaNoite.segundos === 1);

    let meioDia = tempoAteMeiaNoite(new Date("2026-11-28T15:00:00Z"));
    testar("meio-dia em Brasília falta 12:00:00",
        meioDia.horas === 12 && meioDia.minutos === 0 && meioDia.segundos === 0);
}

// ==============================
// 8. Roda tudo e mostra o resumo
// ==============================

// Antes de qualquer palpite, troca o localStorage pelo falso.
// Assim nenhum teste apaga ou muda o progresso de quem está jogando.
usarArmazenamento(criarArmazenamentoFalso());

testarRespostaDiaria();
testarComparacao();
testarPartida();
testarProgresso();

resumoTestes.textContent = testesQuePassaram + " passaram, " + testesQueFalharam + " falharam.";
