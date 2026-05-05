const URL = 'https://pokeapi.co/api/v2/pokemon/'
const searchInput = document.getElementById('search')
const pokedex = document.getElementById('pokedex')

function showError(message) {
    pokedex.innerHTML = `<p class="error">${message}</p>`
}

async function searchPokemon() {
    
    const searchedPokemon = searchInput.value.toLowerCase()

    try {
        const response = await fetch(URL + searchedPokemon)

        if (!response.ok) {
            showError(`El Pokémon ${searchedPokemon} no existe, prueba con otro nombre o número.`)
            return
        }

        const data = await response.json()

        const typeColors = {
            fire: "#ef5350",
            water: "#42a5f5",
            grass: "#66bb6a",
            electric: "#ffd54f",
            ice: "#81d4fa",
            fighting: "#e57373",
            poison: "#ba68c8",
            ground: "#a1887f",
            flying: "#90caf9",
            psychic: "#f06292",
            bug: "#aed581",
            rock: "#bcaaa4",
            ghost: "#9575cd",
            dragon: "#7986cb",
            dark: "#616161",
            steel: "#b0bec5",
            fairy: "#f8bbd0"
        }

        const typesHTML = data.types.map(t => {
        const typeName = t.type.name
        const color = typeColors[typeName] || "#ccc"

        return `<span class="type-badge" style="background:${color}">
                ${typeName}
            </span>`
        }).join('')

        pokedex.innerHTML = `
            <h2 class="pokemon-name">${data.name.toUpperCase()}</h2>
            <p class="pokemon-id">ID: ${data.id}</p>
            <img src="${data.sprites.front_default}" alt="${data.name}">
            <div class="types-container">
            ${typesHTML}
            </div>
            <p class="pokemon-altura">Altura: ${data.height / 10} m</p>
            <p class="pokemon-peso">Peso: ${data.weight / 10} kg</p>
            <p class="pokemon-habilidades">Habilidades: ${data.abilities.map(ability => ability.ability.name).join(', ')}</p>
        `
        
    } catch (error) {
        console.error(error)
        showError('Ocurrió un error al buscar el Pokémon.')
    }
}

document.getElementById('btn-search').addEventListener('click', searchPokemon)
