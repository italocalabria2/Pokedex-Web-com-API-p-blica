const pokedex = document.getElementById('pokedex');

const fetchPokemon = async (id) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
  const res = await fetch(url);
  const data = await res.json();
  return data;
};

const createPokemonCard = (pokemon) => {
  const card = document.createElement('div');
  card.classList.add('card');

  const name = pokemon.name;
  const img = pokemon.sprites.front_default;
  const types = pokemon.types.map(type => type.type.name);
  const weight = pokemon.weight / 10; 
  card.innerHTML = `
    <img src="${img}" alt="${name}">
    <h3>#${pokemon.id} - ${name}</h3>
    <div class="types">
      ${types.map(type => `<span class="type">${type}</span>`).join('')}
    </div>
    <div class="weight">${weight} kg</div>
  `;

  pokedex.appendChild(card);
};

const loadPokemon = async () => {
  for (let i = 1; i <= 151; i++) {
    try {
      const pokemon = await fetchPokemon(i);
      createPokemonCard(pokemon);
    } catch (error) {
      console.error(`Erro ao carregar o Pokémon #${i}`, error);
    }
  }
};

loadPokemon();
