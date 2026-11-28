const { rename, rm, writeFile } = require('node:fs/promises');
const { resolve } = require('node:path');

const API = 'https://pokeapi.co/api/v2';
const TOTAL_POKEMONS = 1025;
const TAMANHO_LOTE = 10;
const TAMANHO_PAGINA = 200;
const GERACOES = [
  'generation-i', 'generation-ii', 'generation-iii', 'generation-iv',
  'generation-v', 'generation-vi', 'generation-vii', 'generation-viii',
  'generation-ix',
];

async function buscarJson(endpoint, requisitar, id) {
  try {
    const resposta = await requisitar(endpoint, { signal: AbortSignal.timeout(15000) });
    if (!resposta.ok) {
      throw new Error(`HTTP ${resposta.status}`);
    }
    return await resposta.json();
  } catch (erro) {
    const contexto = id === undefined ? 'no endpoint' : `no ID ${id}, endpoint`;
    throw new Error(`Falha ${contexto} ${endpoint}: ${erro.message}`, { cause: erro });
  }
}

function idDoRecurso(url, recurso) {
  const trecho = typeof url === 'string' && url.match(new RegExp(`/${recurso}/([1-9]\\d*)/?$`));
  return Number(trecho?.[1]);
}

async function descobrirIds(requisitar) {
  const ids = new Set();
  let total;

  do {
    const endpoint = `${API}/pokemon-species?limit=${TAMANHO_PAGINA}&offset=${ids.size}`;
    const pagina = await buscarJson(endpoint, requisitar);
    if (
      !Number.isSafeInteger(pagina.count) || pagina.count < TOTAL_POKEMONS ||
      (total !== undefined && pagina.count !== total) ||
      !Array.isArray(pagina.results) || pagina.results.length === 0 ||
      ids.size + pagina.results.length > pagina.count
    ) {
      throw new Error(`Lista de espécies incompleta ou inválida no endpoint ${endpoint}.`);
    }
    total = pagina.count;

    for (const especie of pagina.results) {
      const id = idDoRecurso(especie?.url, 'pokemon-species');
      if (!Number.isSafeInteger(id) || ids.has(id)) {
        throw new Error(`ID de espécie inválido ou repetido na lista do endpoint ${endpoint}.`);
      }
      ids.add(id);
    }
  } while (ids.size < total);

  const ordenados = [...ids].sort((a, b) => a - b);
  if (ordenados[TOTAL_POKEMONS - 1] !== TOTAL_POKEMONS) {
    throw new Error(`A lista de espécies não contém todos os IDs de 1 a ${TOTAL_POKEMONS}.`);
  }
  return ordenados;
}

async function baixarPokemon(id, requisitar) {
  const pokemon = await buscarJson(`${API}/pokemon/${id}`, requisitar, id);
  const especie = await buscarJson(`${API}/pokemon-species/${id}`, requisitar, id);
  const geracao = especie.generation?.url
    ? idDoRecurso(especie.generation.url, 'generation')
    : GERACOES.indexOf(especie.generation?.name) + 1;
  const tipos = [...(pokemon.types ?? [])].sort((a, b) => a.slot - b.slot);
  const tipoPrincipal = tipos[0]?.type?.name;
  const tipoSecundario = tipos[1]?.type?.name;
  const cor = especie.color?.name;

  if (
    pokemon.id !== id || especie.id !== id || !pokemon.name || !cor ||
    !Number.isSafeInteger(geracao) || geracao < 1 ||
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

async function gerarDados(argumentos) {
  if (argumentos.length > 1 || (argumentos.length === 1 && argumentos[0] !== '--auto')) {
    throw new Error('Uso: node scripts/gerar-dados.js [--auto]');
  }

  const ids = argumentos[0] === '--auto'
    ? await descobrirIds(fetch)
    : Array.from({ length: TOTAL_POKEMONS }, (_, indice) => indice + 1);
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
  gerarDados(process.argv.slice(2)).catch((erro) => {
    console.error(erro.message);
    process.exitCode = 1;
  });
}

module.exports = { baixarCatalogo };
