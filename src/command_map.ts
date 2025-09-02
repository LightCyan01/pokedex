import { State } from "./state";

export async function commandMap(state: State) {
  try {
    const data = await state.pokeapi.fetchLocations(
      state.nextLocationsURL || undefined
    );

    data.results.forEach((location) => {
      console.log(location.name);
    });

    state.nextLocationsURL = data.next;
  } catch (error) {
    console.error("Error fetching location data:", error);
  }
}

export async function commandMapBack(state: State) {
  try {
    const data = await state.pokeapi.fetchLocations(
      state.prevLocationsURL || undefined
    );

    data.results.forEach((location) => {
      console.log(location.name);
    });

    state.prevLocationsURL = data.previous;
  } catch (error) {
    console.error("Error fetching location data:", error);
  }
}
