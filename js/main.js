// main.js - integração do Pokémon do Dia (PDD-13)
// Liga a busca (busca.js), as regras (jogo.js) e a tela (interface.js).
// A interface chama as funções "ao..." quando o jogador age,
// e este arquivo chama as funções de desenhar da interface.

// Data de Brasília em que a página foi aberta. Serve para notar a virada do dia.
const chaveAoAbrir = chaveDoDia();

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
        mostrarSilhueta(resposta.id);
    }
}

// ==============================
// Funções chamadas pela interface
// ==============================

// O jogador confirmou um nome no campo ou nas sugestões.
function aoConfirmarPalpite(nome) {
    let pokemon = buscarPorNome(nome);
    if (pokemon === null) {
        mostrarErro("Pokémon não encontrado");
        return;
    }

    let resultado = registrarPalpite(pokemon);

    if (resultado.erro === "repetido") {
        mostrarErro("Você já tentou esse Pokémon");
        limparCampo();
        return;
    }
    if (resultado.erro === "terminou") {
        mostrarErro("A partida de hoje já terminou");
        return;
    }

    renderizarPalpite(pokemon, resultado);
    limparCampo();
    atualizarSilhuetaEFim();
}

// Devolve a promessa de copiar o resultado. A interface mostra "Copiado!" ou o erro.
function aoCopiarResultado() {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
        return Promise.reject(new Error("Área de transferência indisponível"));
    }
    return navigator.clipboard.writeText(gerarResultadoEmoji());
}

// O jogador confirmou "Apagar meu progresso".
// Remove só a chave do jogo e recarrega para começar do zero.
function aoApagarProgresso() {
    apagarProgresso();
    location.reload();
}

// A consulta ao vivo entra na PDD-22.
function aoConsultarPokeAPI() {
    mostrarErro("Consulta à PokéAPI indisponível");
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
function iniciarPagina() {
    let linhas = restaurarPartida();

    for (let i = 0; i < linhas.length; i++) {
        renderizarPalpite(linhas[i].pokemon, linhas[i].resultado);
    }

    atualizarSilhuetaEFim();
    atualizarRelogio();
    setInterval(atualizarRelogio, 1000);
}

iniciarPagina();
