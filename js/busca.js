let catalogoDaPartida = [];

async function carregarCatalogoDaPartida() {
  if (catalogoDaPartida.length === 0) {
    catalogoDaPartida = await listarEspeciesPokemon();
  }
  return catalogoDaPartida;
}

function buscarPorId(id) {
  return catalogoDaPartida.find((pokemon) => pokemon.id === id);
}

function normalizarNomeBusca(texto) {
  return texto.trim().toLowerCase().replace(/\s+/g, '-');
}

function buscarPorNome(nome) {
  const nomeNormalizado = normalizarNomeBusca(nome);
  return catalogoDaPartida.find((pokemon) => pokemon.nome === nomeNormalizado) ?? null;
}

function buscarSugestoes(texto) {
  const prefixo = normalizarNomeBusca(texto);
  if (prefixo === '') {
    return [];
  }

  return catalogoDaPartida
    .filter((pokemon) => pokemon.nome.startsWith(prefixo))
    .sort((primeiro, segundo) => primeiro.nome.localeCompare(segundo.nome, 'pt-BR'))
    .slice(0, 8);
}
