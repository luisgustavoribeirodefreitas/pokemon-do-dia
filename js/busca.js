function buscarPorId(id) {
  return POKEMONS.find((pokemon) => pokemon.id === id);
}

function normalizarNomeBusca(texto) {
  return texto.trim().toLowerCase();
}

function buscarPorNome(nome) {
  const nomeNormalizado = normalizarNomeBusca(nome);
  return POKEMONS.find((pokemon) => pokemon.nome === nomeNormalizado) ?? null;
}

function buscarSugestoes(texto) {
  const prefixo = normalizarNomeBusca(texto);
  if (prefixo === '') {
    return [];
  }

  return POKEMONS
    .filter((pokemon) => pokemon.nome.startsWith(prefixo))
    .sort((primeiro, segundo) => primeiro.nome.localeCompare(segundo.nome, 'pt-BR'))
    .slice(0, 8);
}
