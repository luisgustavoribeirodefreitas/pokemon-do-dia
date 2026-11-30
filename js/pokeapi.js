const ENDERECO_POKEAPI = 'https://pokeapi.co/api/v2';
const fichasDaPartida = new Map();

async function buscarDadosPokeAPI(caminho) {
  const controlador = new AbortController();
  const limite = setTimeout(() => controlador.abort(), 10000);

  try {
    const resposta = await fetch(`${ENDERECO_POKEAPI}${caminho}`, {
      signal: controlador.signal,
    });
    if (resposta.status === 404) throw new Error('Pokémon não encontrado. Confira o nome ou o número.');
    if (!resposta.ok) throw new Error(`A PokéAPI respondeu com erro ${resposta.status}. Tente novamente.`);

    return await resposta.json();
  } catch (erro) {
    if (controlador.signal.aborted) {
      throw new Error('A PokéAPI demorou para responder. Tente novamente.', { cause: erro });
    }
    if (erro instanceof TypeError) {
      throw new Error('Não foi possível conectar à PokéAPI. Verifique a conexão e tente novamente.', { cause: erro });
    }
    if (erro instanceof SyntaxError) {
      throw new Error('A PokéAPI retornou uma resposta inválida. Tente novamente.', { cause: erro });
    }
    throw erro;
  } finally {
    clearTimeout(limite);
  }
}

async function consultarPokemon(consulta) {
  let termo = String(consulta ?? '').trim().toLowerCase().replace(/\s+/g, '-');
  if (/^\d+$/.test(termo)) termo = String(Number(termo));

  const idValido = /^[1-9]\d*$/.test(termo) && Number.isSafeInteger(Number(termo));
  const nomeValido = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(termo);
  if (!idValido && !nomeValido) {
    throw new Error('Digite um nome ou um número válido da Pokédex.');
  }

  const pokemon = await buscarDadosPokeAPI(`/pokemon/${encodeURIComponent(termo)}/`);
  if (
    !Number.isSafeInteger(pokemon?.id) || pokemon.id < 1 || typeof pokemon.name !== 'string' || !pokemon.name ||
    !Number.isInteger(pokemon.height) || !Number.isInteger(pokemon.weight) ||
    !Array.isArray(pokemon.types) || pokemon.types.length === 0 ||
    pokemon.types.some((entrada) => typeof entrada?.type?.name !== 'string' || !entrada.type.name)
  ) {
    throw new Error('A PokéAPI retornou dados incompletos. Tente novamente.');
  }

  return {
    id: pokemon.id,
    nome: pokemon.name,
    tipos: [...pokemon.types].sort((a, b) => a.slot - b.slot).map(({ type }) => type.name),
    altura: pokemon.height,
    peso: pokemon.weight,
    sprite: pokemon.sprites?.front_default ?? null,
  };
}

async function listarEspeciesPokemon() {
  const especies = new Map();
  let total;
  let pagina;

  do {
    // O limite é o tamanho de uma página. A lista segue enquanto houver outra página.
    pagina = await buscarDadosPokeAPI(`/pokemon-species/?limit=2000&offset=${especies.size}`);
    total ??= pagina?.count;
    const erroLista = 'A PokéAPI retornou uma lista de Pokémon incompleta. Tente novamente.';
    if (!Number.isSafeInteger(total) || total < 1 || pagina?.count !== total ||
        !Array.isArray(pagina.results) || pagina.results.length === 0) {
      throw new Error(erroLista);
    }
    for (const especie of pagina.results) {
      const id = Number(especie?.url?.match(/\/pokemon-species\/([1-9]\d*)\/?$/)?.[1]);
      if (!Number.isSafeInteger(id) || !especie.name || typeof especie.name !== 'string' || especies.has(id)) {
        throw new Error(erroLista);
      }
      especies.set(id, { id, nome: especie.name });
    }
    if (especies.size > total || Boolean(pagina.next) !== (especies.size < total)) {
      throw new Error(erroLista);
    }
  } while (pagina.next);

  return [...especies.values()].sort((primeiro, segundo) => primeiro.id - segundo.id);
}

async function consultarFichaDaPartida(id) {
  const especie = await buscarDadosPokeAPI(`/pokemon-species/${id}/`);
  const variedade = especie?.varieties?.find((item) => item.is_default)?.pokemon?.name;
  const geracao = Number(especie?.generation?.url?.match(/\/generation\/([1-9]\d*)\/?$/)?.[1]);
  if (especie?.id !== id || !especie.name || !especie.color?.name || !variedade || !Number.isSafeInteger(geracao)) {
    throw new Error('A PokéAPI retornou uma ficha incompleta. Tente novamente.');
  }
  const pokemon = await consultarPokemon(variedade);
  return {
    ...pokemon,
    id: especie.id,
    pokemonId: pokemon.id,
    nome: especie.name,
    tipos: [pokemon.tipos[0], pokemon.tipos[1] ?? null],
    geracao,
    cor: especie.color.name,
  };
}

function carregarPokemonDaPartida(id) {
  if (!fichasDaPartida.has(id)) {
    fichasDaPartida.set(id, consultarFichaDaPartida(id).catch((erro) => {
      fichasDaPartida.delete(id);
      throw erro;
    }));
  }
  return fichasDaPartida.get(id);
}
