// interface.js (Sarri)
// Tudo que o jogador vê e faz na tela passa por aqui.
// O main.js do Yukio chama as funções de "desenhar" deste arquivo,
// e este arquivo chama as funções "ao..." do main.js quando o jogador age.

// Monta o endereço da imagem do Pokémon pelo id
function urlSprite(id) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}
// PDD-16: sugestões e confirmação do palpite

const campo = document.getElementById("campo");
const formulario = document.getElementById("formulario");
const listaSugestoes = document.getElementById("sugestoes");

let indiceDestacado = -1; // qual sugestão está marcada pelas setas (-1 = nenhuma)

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
