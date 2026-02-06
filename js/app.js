function app() {
    return {
        currentPage: 'home',
        visitCount: 1,
        pokemonData: null,
        isLoading: false,
        
        init() {
            // Fetch initial Pokemon data
            this.fetchPokemonData();
            
            // Track page visits
            this.$watch('currentPage', () => {
                this.visitCount++;
            });
        },

        async fetchPokemonData(pokemonId = 1) {
            try {
                this.isLoading = true;

                // Fetch data from two endpoints
                const pokemonResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
                const speciesResponse = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonId}`);

                if (!pokemonResponse.ok || !speciesResponse.ok) {
                    throw new Error('Failed to fetch Pokemon data');
                }

                const pokemon = await pokemonResponse.json();
                const species = await speciesResponse.json();

                // Extract relevant data
                this.pokemonData = {
                    name: pokemon.name,
                    height: pokemon.height,
                    habitat: species.habitat.name
                };

                this.displayPokemonData();
            } catch (error) {
                console.error('Error fetching Pokemon data:', error);
            } finally {
                this.isLoading = false;
            }
        },

        fetchRandomPokemon() {
            if (this.isLoading) return;

            // Generate random Pokemon ID between 1 and 1025
            const randomId = Math.floor(Math.random() * 1025) + 1;
            this.fetchPokemonData(randomId);
        },

        displayPokemonData() {
            const container = document.getElementById('pokemon-info');
            if (container && this.pokemonData) {
                container.innerHTML = `
                    <h3>Pokemon Information</h3>
                    <p><strong>Name:</strong> ${this.pokemonData.name}</p>
                    <p><strong>Height:</strong> ${this.pokemonData.height}</p>
                    <p><strong>Habitat:</strong> ${this.pokemonData.habitat}</p>
                `;
            }
        },

        capitalize(str) {
            return str.charAt(0).toUpperCase() + str.slice(1);
        }
    };
}
