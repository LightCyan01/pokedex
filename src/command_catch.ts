import { State } from "./state.js";

export async function commandCatch(state: State, pokemonName: string) {
  if (!pokemonName) {
    console.log("Usage: <pokemon-name>");
    console.log("Example: tentacool");
    console.log("First explore a location to see available Pokemon.");
    return;
  }
  await state.pokeapi.catchPokemon(pokemonName);
}
