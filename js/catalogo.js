const formularioConsulta = document.getElementById('form-consulta');
const entradaConsulta = document.getElementById('consulta');
const botaoConsulta = formularioConsulta.querySelector('button');
const estadoConsulta = document.getElementById('estado-consulta');
const erroConsulta = document.getElementById('erro-consulta');
const resultadoConsulta = document.getElementById('resultado');
const spriteConsulta = document.getElementById('pokemon-sprite');
const formatoMedida = new Intl.NumberFormat('pt-BR');

function exibirPokemon(pokemon) {
  document.getElementById('pokemon-id').textContent = `#${String(pokemon.id).padStart(3, '0')}`;
  document.getElementById('pokemon-nome').textContent = pokemon.nome.replace(/-/g, ' ');
  document.getElementById('pokemon-tipos').textContent = pokemon.tipos.join(' / ');
  document.getElementById('pokemon-altura').textContent = `${formatoMedida.format(pokemon.altura / 10)} m`;
  document.getElementById('pokemon-peso').textContent = `${formatoMedida.format(pokemon.peso / 10)} kg`;
  spriteConsulta.hidden = !pokemon.sprite;
  if (pokemon.sprite) spriteConsulta.src = pokemon.sprite;
  else spriteConsulta.removeAttribute('src');
  resultadoConsulta.hidden = false;
}

formularioConsulta.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  if (botaoConsulta.disabled) return;

  botaoConsulta.disabled = true;
  formularioConsulta.setAttribute('aria-busy', 'true');
  erroConsulta.hidden = true;
  estadoConsulta.textContent = 'Consultando PokéAPI…';

  try {
    const pokemon = await consultarPokemon(entradaConsulta.value);
    exibirPokemon(pokemon);
  } catch (erro) {
    erroConsulta.textContent = erro.message;
    erroConsulta.hidden = false;
  } finally {
    estadoConsulta.textContent = '';
    botaoConsulta.disabled = false;
    formularioConsulta.removeAttribute('aria-busy');
  }
});
