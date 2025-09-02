import { State } from "./state.js";

export async function commandPokedex(state: State) {
  const caught = state.pokeapi.getAllCaughtPokemon();
  if (caught.length === 0) {
    console.log("Your Pokedex is empty.");
    return;
  }
  console.log("Your Pokedex:");
  caught.forEach((name) => console.log(` - ${name}`));
}
