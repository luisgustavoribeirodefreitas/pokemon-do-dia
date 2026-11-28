// jogo.js - regras do Pokémon do Dia
// Este arquivo não mexe no DOM. Ele só calcula as coisas do jogo.

// ==============================
// 1. Resposta diária (PDD-9)
// ==============================

// Fuso usado para definir o dia. Todo mundo joga com a data de Brasília.
const FUSO_DO_JOGO = "America/Sao_Paulo";

// Devolve a data no formato AAAA-MM-DD no fuso de Brasília.
// Recebe uma data opcional para facilitar os testes.
function chaveDoDia(data) {
    if (data === undefined) {
        data = new Date();
    }

    // O formato "en-CA" já devolve a data como AAAA-MM-DD
    const formatador = new Intl.DateTimeFormat("en-CA", {
        timeZone: FUSO_DO_JOGO,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });

    return formatador.format(data);
}

// Calcula o hash FNV-1a de 32 bits de um texto.
function calcularHash(texto) {
    let hash = 2166136261;

    for (let i = 0; i < texto.length; i++) {
        let codigo = texto.charCodeAt(i);
        hash = Math.imul(hash ^ codigo, 16777619);
    }

    // >>> 0 transforma o resultado em número positivo
    return hash >>> 0;
}

// Escolhe o ID do Pokémon do dia a partir da chave da data.
// A lista é opcional; se não vier, usa o catálogo completo.
function idDoDia(chave, lista) {
    if (lista === undefined) {
        lista = POKEMONS;
    }

    let indice = calcularHash(chave) % lista.length;
    return lista[indice].id;
}

// Devolve o objeto do Pokémon de hoje.
function pokemonDoDia() {
    return buscarPorId(idDoDia(chaveDoDia()));
}

// ==============================
// 2. Comparação dos atributos (PDD-10)
// ==============================

// Compara o tipo de uma posição (0 = primeiro tipo, 1 = segundo tipo).
// verde: mesmo tipo na mesma posição
// amarelo: o tipo existe na resposta, mas na outra posição
// cinza: o tipo não aparece na resposta
function compararTipo(posicao, palpite, resposta) {
    let tipoPalpite = palpite.tipos[posicao];
    let outraPosicao = 1 - posicao;

    // Os dois sem segundo tipo contam como iguais
    if (tipoPalpite === resposta.tipos[posicao]) {
        return "verde";
    }

    if (tipoPalpite !== null && tipoPalpite === resposta.tipos[outraPosicao]) {
        return "amarelo";
    }

    return "cinza";
}

// Compara números (geração, altura e peso).
// A seta aponta para a resposta: "maior" quer dizer que a resposta é maior.
function compararNumero(valorPalpite, valorResposta) {
    if (valorPalpite === valorResposta) {
        return "verde";
    }

    if (valorResposta > valorPalpite) {
        return "maior";
    }

    return "menor";
}

// Junta todas as comparações em um objeto só, na ordem das dicas.
function compararPalpite(palpite, resposta) {
    let corResultado = "cinza";
    if (palpite.cor === resposta.cor) {
        corResultado = "verde";
    }

    return {
        tipo1: compararTipo(0, palpite, resposta),
        tipo2: compararTipo(1, palpite, resposta),
        geracao: compararNumero(palpite.geracao, resposta.geracao),
        altura: compararNumero(palpite.altura, resposta.altura),
        peso: compararNumero(palpite.peso, resposta.peso),
        cor: corResultado
    };
}

// ==============================
// 3. Palpites e fim de jogo (PDD-11)
// ==============================

const MAXIMO_DE_TENTATIVAS = 6;
const ERROS_PARA_SILHUETA = 3;

// Pokémon que o jogador precisa acertar
let respostaAtual = null;

// Estado da partida. Em palpites guardamos só os IDs.
let partida = {
    data: "",
    palpites: [],
    terminou: false,
    venceu: false
};

// Começa uma partida nova.
// Sem parâmetros usa o Pokémon e a data de hoje.
// Nos testes dá para passar uma resposta e uma data controladas.
function iniciarPartida(resposta, data) {
    if (resposta === undefined) {
        resposta = pokemonDoDia();
    }
    if (data === undefined) {
        data = chaveDoDia();
    }

    respostaAtual = resposta;
    partida = {
        data: data,
        palpites: [],
        terminou: false,
        venceu: false
    };
}

// Devolve o Pokémon da resposta da partida atual.
function respostaDaPartida() {
    return respostaAtual;
}

// Registra um palpite e devolve o resultado da comparação.
// Palpite repetido ou partida encerrada não gastam tentativa.
function registrarPalpite(pokemon) {
    if (partida.terminou) {
        return { erro: "terminou" };
    }

    if (partida.palpites.includes(pokemon.id)) {
        return { erro: "repetido" };
    }

    partida.palpites.push(pokemon.id);
    let resultado = compararPalpite(pokemon, respostaAtual);

    if (pokemon.id === respostaAtual.id) {
        partida.terminou = true;
        partida.venceu = true;
    } else if (partida.palpites.length >= MAXIMO_DE_TENTATIVAS) {
        partida.terminou = true;
        partida.venceu = false;
    }

    return resultado;
}

// Devolve uma cópia do estado, para ninguém alterar a partida por fora.
function estadoAtual() {
    return {
        data: partida.data,
        palpites: partida.palpites.slice(),
        terminou: partida.terminou,
        venceu: partida.venceu
    };
}

// Conta quantos palpites foram errados.
function quantidadeDeErros() {
    let erros = 0;

    for (let i = 0; i < partida.palpites.length; i++) {
        if (partida.palpites[i] !== respostaAtual.id) {
            erros++;
        }
    }

    return erros;
}

// A silhueta aparece depois de três erros.
function deveMostrarSilhueta() {
    return quantidadeDeErros() >= ERROS_PARA_SILHUETA;
}
