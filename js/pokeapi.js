async function consultarPokemon(consulta) {
  let termo = String(consulta ?? '').trim().toLowerCase().replace(/\s+/g, '-');
  if (/^\d+$/.test(termo)) termo = String(Number(termo));

  const idValido = /^[1-9]\d*$/.test(termo) && Number.isSafeInteger(Number(termo));
  const nomeValido = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(termo);
  if (!idValido && !nomeValido) {
    throw new Error('Digite um nome ou um número válido da Pokédex.');
  }

  const controlador = new AbortController();
  const limite = setTimeout(() => controlador.abort(), 10000);

  try {
    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(termo)}/`, {
      signal: controlador.signal,
    });
    if (resposta.status === 404) throw new Error('Pokémon não encontrado. Confira o nome ou o número.');
    if (!resposta.ok) throw new Error(`A PokéAPI respondeu com erro ${resposta.status}. Tente novamente.`);

    const pokemon = await resposta.json();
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
