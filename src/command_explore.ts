import { State } from "./state";

export async function commandExplore(state: State, location: string) {
  const pokemonNames = await state.pokeapi.parsePokemonNames(location);
  console.log(`Exploring ${location}...`);
  console.log("Found Pokemon:");
  pokemonNames.forEach((name) => console.log(`- ${name}`));
}
