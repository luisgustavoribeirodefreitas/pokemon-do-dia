// main.js - integração do Pokémon do Dia (PDD-13)
// Liga a busca (busca.js), as regras (jogo.js) e a tela (interface.js).
// A interface chama as funções "ao..." quando o jogador age,
// e este arquivo chama as funções de desenhar da interface.

// Data de Brasília em que a página foi aberta. Serve para notar a virada do dia.
const chaveAoAbrir = chaveDoDia();
let partidaPronta = false;
let consultandoPalpite = false;

// ==============================
// Ajudantes
// ==============================

// Mostra a silhueta e o fim de jogo quando o estado da partida pedir.
function atualizarSilhuetaEFim() {
    let estado = estadoAtual();
    let resposta = respostaDaPartida();

    if (estado.terminou) {
        mostrarFimDeJogo({
            venceu: estado.venceu,
            resposta: resposta,
            tentativas: estado.palpites.length
        });
    } else if (deveMostrarSilhueta()) {
        mostrarSilhueta(resposta);
    }
}

// ==============================
// Funções chamadas pela interface
// ==============================

// O jogador confirmou um nome no campo ou nas sugestões.
async function aoConfirmarPalpite(nome) {
    if (!partidaPronta || consultandoPalpite || estadoAtual().terminou) {
        return;
    }
    const especie = buscarPorNome(nome);
    if (especie === null) {
        mostrarErro("Pokémon não encontrado");
        return;
    }

    consultandoPalpite = true;
    habilitarPalpites(false);
    botaoApagar.disabled = true;
    fecharSugestoes();
    mostrarEstadoPartida("Consultando o Pokémon na PokéAPI…");
    try {
        const pokemon = await carregarPokemonDaPartida(especie.id);
        if (chaveDoDia() !== chaveAoAbrir) {
            return;
        }
        const resultado = registrarPalpite(pokemon);
        if (resultado.erro === "repetido") {
            mostrarErro("Você já tentou esse Pokémon");
        } else {
            renderizarPalpite(pokemon, resultado);
            atualizarSilhuetaEFim();
        }
        limparCampo();
    } catch (erro) {
        mostrarErro(erro.message);
    } finally {
        consultandoPalpite = false;
        botaoApagar.disabled = false;
        mostrarEstadoPartida("");
        if (!estadoAtual().terminou) {
            habilitarPalpites(true);
            campo.focus();
        }
    }
}

// Devolve a promessa de copiar o resultado. A interface mostra "Copiado!" ou o erro.
function aoCopiarResultado() {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
        return Promise.reject(new Error("Área de transferência indisponível"));
    }
    return navigator.clipboard.writeText(gerarResultadoEmoji());
}

// O jogador confirmou "Apagar meu progresso".
// Reutiliza a resposta do dia já carregada e limpa a tela.
function aoApagarProgresso() {
    apagarProgresso();
    limparPartidaDaTela();
}

// ==============================
// Consulta à PokéAPI depois da partida (PDD-22)
// ==============================

// Evita disparar outra consulta enquanto a anterior não volta.
let consultandoPokeAPI = false;

// 17 -> "1,7"
function decimalComVirgula(valor) {
    return (valor / 10).toFixed(1).replace(".", ",");
}

// Monta a frase com os dados reais que a PokéAPI devolveu.
function textoDaPokeAPI(dados) {
    let nome = dados.nome.charAt(0).toUpperCase() + dados.nome.slice(1);
    return "PokéAPI ao vivo: #" + dados.id + " " + nome +
        " · tipos " + dados.tipos.join("/") +
        " · " + decimalComVirgula(dados.altura) + " m" +
        " · " + decimalComVirgula(dados.peso) + " kg";
}

// O jogador clicou em "Consultar PokéAPI" na tela de fim.
// Se a consulta falhar, só avisa: o resultado da partida continua na tela.
function aoConsultarPokeAPI() {
    if (!estadoAtual().terminou) {
        mostrarErro("A consulta abre depois que a resposta é revelada");
        return;
    }
    if (consultandoPokeAPI) {
        return;
    }
    consultandoPokeAPI = true;
    consultarPokemon(respostaDaPartida().pokemonId)
        .then((dados) => {
            if (estadoAtual().terminou) mostrarDadoPokeAPI(textoDaPokeAPI(dados));
        })
        .catch((erro) => {
            if (estadoAtual().terminou) mostrarErro(erro.message);
        })
        .finally(() => {
            consultandoPokeAPI = false;
        });
}

// ==============================
// Relógio
// ==============================

function atualizarRelogio() {
    // Virou o dia em Brasília: recarrega e a abertura monta a partida nova
    if (chaveDoDia() !== chaveAoAbrir) {
        location.reload();
        return;
    }
    atualizarContagem(tempoAteMeiaNoite());
}

// ==============================
// Abertura da página
// ==============================

// Refaz a partida salva de hoje, do palpite mais antigo para o mais novo,
// porque a interface coloca cada linha nova no topo.
async function iniciarPagina() {
    mostrarEstadoPartida("Carregando Pokémon da PokéAPI…");
    try {
        const catalogo = await carregarCatalogoDaPartida();
        const salvo = carregarProgresso();
        const respostaId = buscarPorId(salvo?.respostaId)?.id ?? idDoDia(chaveAoAbrir, catalogo);
        const idsSalvos = [...new Set(salvo?.palpites ?? [])]
            .filter((id) => buscarPorId(id) !== undefined)
            .slice(0, MAXIMO_DE_TENTATIVAS);
        const [resposta, ...palpites] = await Promise.all(
            [respostaId, ...idsSalvos].map(carregarPokemonDaPartida)
        );
        if (chaveDoDia() !== chaveAoAbrir) {
            location.reload();
            return;
        }

        const linhas = restaurarPartida(resposta, palpites, chaveAoAbrir);
        for (const { pokemon, resultado } of linhas) {
            renderizarPalpite(pokemon, resultado);
        }
        partidaPronta = true;
        botaoApagar.disabled = false;
        habilitarPalpites(!estadoAtual().terminou);
        mostrarEstadoPartida("");
        atualizarSilhuetaEFim();
        atualizarRelogio();
        setInterval(atualizarRelogio, 1000);
    } catch (erro) {
        mostrarEstadoPartida(erro.message, true);
    }
}

botaoTentarCarregar.addEventListener("click", iniciarPagina);
iniciarPagina();
