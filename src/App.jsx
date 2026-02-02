import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=6")
      .then(res => res.json())
      .then(async data => {
        const detailedPokemons = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            const details = await res.json();

            return {
              name: pokemon.name,
              image: details.sprites.front_default,
            };
          })
        );

        setPokemons(detailedPokemons);
      });
  }, []);

  return (
    <div>
      <h1>Pokemon List</h1>

      <div className="container">
        {pokemons.map((pokemon, index) => (
          <div key={index} className="card">
            <img src={pokemon.image} alt={pokemon.name} />
            <p>{pokemon.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;