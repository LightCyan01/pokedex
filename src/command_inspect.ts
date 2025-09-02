import { State } from "./state.js";

export async function commandInspect(state: State, pokemonName: string) {
  if (!pokemonName) {
    console.log("Usage: inspect <pokemon-name>");
    console.log("Example: inspect pidgey");
    return;
  }

  const pokemon = state.pokeapi.getCaughtPokemon(pokemonName);
  if (!pokemon) {
    console.log("you have not caught that pokemon");
    return;
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  console.log("Stats:");
  pokemon.stats.forEach((stat) => {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  });
  console.log("Types:");
  pokemon.types.forEach((type) => {
    console.log(`  - ${type.type.name}`);
  });
}
