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
