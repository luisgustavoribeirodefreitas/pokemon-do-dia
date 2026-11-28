const { rename, rm, writeFile } = require('node:fs/promises');
const { resolve } = require('node:path');

const API = 'https://pokeapi.co/api/v2';
const TOTAL_POKEMONS = 1025;
const TAMANHO_LOTE = 10;
const GERACOES = [
  'generation-i', 'generation-ii', 'generation-iii', 'generation-iv',
  'generation-v', 'generation-vi', 'generation-vii', 'generation-viii',
  'generation-ix',
];

async function buscarJson(recurso, id, requisitar) {
  const endpoint = `${API}/${recurso}/${id}`;
  try {
    const resposta = await requisitar(endpoint, { signal: AbortSignal.timeout(15000) });
    if (!resposta.ok) {
      throw new Error(`HTTP ${resposta.status}`);
    }
    return await resposta.json();
  } catch (erro) {
    throw new Error(`Falha no ID ${id}, endpoint ${endpoint}: ${erro.message}`, { cause: erro });
  }
}

async function baixarPokemon(id, requisitar) {
  const pokemon = await buscarJson('pokemon', id, requisitar);
  const especie = await buscarJson('pokemon-species', id, requisitar);
  const geracao = GERACOES.indexOf(especie.generation?.name) + 1;
  const tipos = [...(pokemon.types ?? [])].sort((a, b) => a.slot - b.slot);
  const tipoPrincipal = tipos[0]?.type?.name;
  const tipoSecundario = tipos[1]?.type?.name;
  const cor = especie.color?.name;

  if (
    pokemon.id !== id || especie.id !== id || !pokemon.name || !geracao || !cor ||
    !Number.isInteger(pokemon.height) || !Number.isInteger(pokemon.weight) ||
    !tipoPrincipal || tipos[0].slot !== 1 || tipos.length > 2 ||
    (tipos.length === 2 && (!tipoSecundario || tipos[1].slot !== 2))
  ) {
    throw new Error(`Dados inválidos para o ID ${id}.`);
  }

  return {
    id,
    nome: pokemon.name,
    tipos: [tipoPrincipal, tipoSecundario ?? null],
    geracao,
    altura: pokemon.height,
    peso: pokemon.weight,
    cor,
  };
}

async function baixarCatalogo(ids, requisitar = fetch) {
  const registros = [];
  for (let inicio = 0; inicio < ids.length; inicio += TAMANHO_LOTE) {
    const lote = ids.slice(inicio, inicio + TAMANHO_LOTE);
    const resultado = await Promise.all(lote.map((id) => baixarPokemon(id, requisitar)));
    registros.push(...resultado);
  }
  return registros;
}

async function gerarDados() {
  const ids = Array.from({ length: TOTAL_POKEMONS }, (_, indice) => indice + 1);
  const catalogo = await baixarCatalogo(ids);
  const destino = resolve(__dirname, '../js/dados.js');
  const temporario = `${destino}.${process.pid}.tmp`;
  const conteudo = `// Gerado por scripts/gerar-dados.js\nconst POKEMONS = ${JSON.stringify(catalogo, null, 2)};\n`;

  try {
    await writeFile(temporario, conteudo, 'utf8');
    await rename(temporario, destino);
  } finally {
    await rm(temporario, { force: true });
  }
  console.log(`Catálogo gerado com ${catalogo.length} registros em js/dados.js.`);
}

if (require.main === module) {
  gerarDados().catch((erro) => {
    console.error(erro.message);
    process.exitCode = 1;
  });
}

module.exports = { baixarCatalogo };
