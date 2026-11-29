// interface.js (Sarri)
// Tudo que o jogador vê e faz na tela passa por aqui.
// As funções "desenhar" são chamadas pelo main.js do Yukio.
// Os cliques e teclas viram chamadas para as funções do main.js:
// aoConfirmarPalpite(nome), aoCopiarResultado(), aoApagarProgresso(), aoConsultarPokeAPI().

// ===== Elementos da página =====
const campo = document.getElementById("campo");
const formulario = document.getElementById("formulario");
const listaSugestoes = document.getElementById("sugestoes");
const caixaErro = document.getElementById("erro");
const areaPalpites = document.getElementById("palpites");
const imagemSilhueta = document.getElementById("silhueta");
const interrogacao = document.getElementById("interrogacao");
const telaFim = document.getElementById("fim-de-jogo");
const tituloFim = document.getElementById("fim-titulo");
const spriteFim = document.getElementById("fim-sprite");
const avisoCopiado = document.getElementById("aviso-copiado");
const textoPokeAPI = document.getElementById("dado-pokeapi");
const textoContagem = document.getElementById("contagem");

let indiceDestacado = -1; // qual sugestão está marcada pelas setas (-1 = nenhuma)
let timerErro = null;

// ===== Ajudantes =====
function urlSprite(id) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// 17 -> "1,7"
function comVirgula(valor) {
    return (valor / 10).toFixed(1).replace(".", ",");
}

// "maior" -> " ↑", "menor" -> " ↓", qualquer outra coisa -> ""
function seta(dica) {
    if (dica === "maior") return " ↑";
    if (dica === "menor") return " ↓";
    return "";
}

function doisDigitos(numero) {
    return String(numero).padStart(2, "0");
}

// Cria uma célula da tabela com texto e a classe da cor
function criarCelula(texto, classe) {
    const celula = document.createElement("div");
    celula.classList.add("celula");
    if (classe) celula.classList.add(classe);
    celula.textContent = texto;
    return celula;
}

// =====================================================
// Funções que o main.js chama
// =====================================================

// Desenha uma linha da tabela com o palpite e as cores
function renderizarPalpite(pokemon, resultado) {
    const linha = document.createElement("div");
    linha.classList.add("linha");

    // Sprite + nome
    const celulaNome = criarCelula("", "celula-nome");
    const img = document.createElement("img");
    img.src = urlSprite(pokemon.id);
    img.alt = pokemon.nome;
    celulaNome.append(img, capitalizar(pokemon.nome));
    linha.append(celulaNome);

    // Atributos (a classe é a própria dica: verde, amarelo, cinza, maior ou menor)
    linha.append(criarCelula(capitalizar(pokemon.tipos[0]), resultado.tipo1));
    linha.append(criarCelula(capitalizar(pokemon.tipos[1] || "—"), resultado.tipo2));
    linha.append(criarCelula(`Gen ${pokemon.geracao}${seta(resultado.geracao)}`, resultado.geracao));
    linha.append(criarCelula(`${comVirgula(pokemon.altura)} m${seta(resultado.altura)}`, resultado.altura));
    linha.append(criarCelula(`${comVirgula(pokemon.peso)} kg${seta(resultado.peso)}`, resultado.peso));
    linha.append(criarCelula(capitalizar(pokemon.cor), resultado.cor));

    // Palpite mais recente fica em cima
    areaPalpites.prepend(linha);
}

// Mostra a "sombra" do Pokémon do dia
function mostrarSilhueta(id) {
    imagemSilhueta.src = urlSprite(id);
    imagemSilhueta.classList.remove("escondido");
    interrogacao.classList.add("escondido");
}

// Abre a janela de fim de jogo
function mostrarFimDeJogo({ venceu, resposta, tentativas }) {
    if (venceu) {
        tituloFim.textContent = `Você acertou em ${tentativas}/6!`;
    } else {
        tituloFim.textContent = `Era o ${capitalizar(resposta.nome)}`;
    }
    spriteFim.src = urlSprite(resposta.id);
    spriteFim.alt = resposta.nome;

    // Com o jogo acabado, a silhueta vira o sprite colorido
    mostrarSilhueta(resposta.id);
    imagemSilhueta.classList.remove("silhueta");

    campo.disabled = true;
    document.getElementById("botao-confirmar").disabled = true;
    telaFim.classList.remove("escondido");
}

// Atualiza o relógio "Próximo Pokémon em 10:12:45"
function atualizarContagem({ horas, minutos, segundos }) {
    textoContagem.textContent = `${doisDigitos(horas)}:${doisDigitos(minutos)}:${doisDigitos(segundos)}`;
}

// Mostra um aviso por 2 segundos
function mostrarErro(texto) {
    caixaErro.textContent = texto;
    caixaErro.classList.remove("escondido");
    clearTimeout(timerErro);
    timerErro = setTimeout(() => caixaErro.classList.add("escondido"), 2000);
}

// Esvazia o campo, fecha as sugestões e devolve o foco
function limparCampo() {
    campo.value = "";
    fecharSugestoes();
    campo.focus();
}

// Mostra o texto que o main.js buscou na PokéAPI (tarefa 22)
function mostrarDadoPokeAPI(texto) {
    textoPokeAPI.textContent = texto;
    textoPokeAPI.classList.remove("escondido");
}

// =====================================================
// Autocompletar
// =====================================================

function fecharSugestoes() {
    listaSugestoes.innerHTML = "";
    listaSugestoes.classList.add("escondido");
    indiceDestacado = -1;
}

function mostrarSugestoes() {
    const sugestoes = buscarSugestoes(campo.value);
    listaSugestoes.innerHTML = "";
    indiceDestacado = -1;

    if (sugestoes.length === 0) {
        fecharSugestoes();
        return;
    }

    for (const pokemon of sugestoes) {
        const item = document.createElement("li");
        const img = document.createElement("img");
        img.src = urlSprite(pokemon.id);
        img.alt = "";
        item.append(img, pokemon.nome);
        item.addEventListener("click", () => confirmar(pokemon.nome));
        listaSugestoes.append(item);
    }
    listaSugestoes.classList.remove("escondido");
}

// Marca a sugestão da posição "indice"
function destacar(indice) {
    const itens = listaSugestoes.querySelectorAll("li");
    if (itens.length === 0) return;

    // Dá a volta: depois do último vem o primeiro
    indiceDestacado = (indice + itens.length) % itens.length;
    itens.forEach((item, i) => item.classList.toggle("destacado", i === indiceDestacado));
}

// Passa o nome escolhido para o main.js
function confirmar(nome) {
    if (nome.trim() === "") return;
    aoConfirmarPalpite(nome);
}

// ===== Eventos =====
campo.addEventListener("input", mostrarSugestoes);

campo.addEventListener("keydown", (evento) => {
    if (evento.key === "ArrowDown") {
        evento.preventDefault();
        destacar(indiceDestacado + 1);
    } else if (evento.key === "ArrowUp") {
        evento.preventDefault();
        destacar(indiceDestacado - 1);
    } else if (evento.key === "Escape") {
        fecharSugestoes();
    }
});

// Enter ou botão "Tentar"
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const itens = listaSugestoes.querySelectorAll("li");
    if (indiceDestacado >= 0) {
        confirmar(itens[indiceDestacado].textContent);
    } else {
        confirmar(campo.value);
    }
});

// Clicou fora do formulário: fecha a lista
document.addEventListener("click", (evento) => {
    if (!formulario.contains(evento.target)) fecharSugestoes();
});

// ===== Botões =====
document.getElementById("botao-copiar").addEventListener("click", () => {
    aoCopiarResultado()
        .then(() => {
            avisoCopiado.classList.remove("escondido");
            setTimeout(() => avisoCopiado.classList.add("escondido"), 2000);
        })
        .catch(() => mostrarErro("Não foi possível copiar"));
});

document.getElementById("botao-pokeapi").addEventListener("click", () => {
    aoConsultarPokeAPI();
});

document.getElementById("botao-apagar").addEventListener("click", () => {
    if (confirm("Apagar seu progresso de hoje?")) {
        aoApagarProgresso();
    }
});

document.getElementById("botao-fechar").addEventListener("click", () => {
    telaFim.classList.add("escondido");
});
