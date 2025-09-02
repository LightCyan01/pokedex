import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor() {
    this.cache = new Cache(5 * 60 * 1000);
  }

  async fetchLocations(pageURL?: string): Promise<LocationAreaResponse> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area?limit=20`;

    //check cache
    const cache = this.cache.get<LocationAreaResponse>(url);
    if (cache) {
      return cache;
    }
    const response = await fetch(url);
    const data = await response.json();
    this.cache.add(url, data);
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    //check cache
    const cache = this.cache.get<Location>(url);
    if (cache) {
      return cache;
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch location: ${response.status} ${response.statusText}`
      );
    }
    const data = await response.json();
    this.cache.add(url, data);
    return data;
  }

  async parsePokemonNames(location: string): Promise<string[]> {
    //check cache
    const cache = this.cache.get<string[]>(location);
    if (cache) {
      return cache;
    }
    const locationData = await this.fetchLocation(location);
    const pokemonNames = locationData.pokemon_encounters.map(
      (encounter) => encounter.pokemon.name
    );
    this.cache.add(location, pokemonNames);
    return pokemonNames;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

    //check cache
    const cache = this.cache.get<Pokemon>(url);
    if (cache) {
      return cache;
    }

    const response = await fetch(url);
    const data = await response.json();
    this.cache.add(url, data);
    return data;
  }

  //   async catchPokemon(location: string, pokemonName: string) {
  async catchPokemon(pokemonName: string) {
    //boot.dev assignment does not require location of pokemon
    // const locData = await this.fetchLocation(location);
    // const encounter = locData.pokemon_encounters.find(
    //   (encounter) => encounter.pokemon.name === pokemonName
    // );

    // if (!encounter) {
    //   console.log(`No encounter found for ${pokemonName} in ${location}`);
    //   return;
    // }
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    try {
      const pokeDetails = await this.fetchPokemon(pokemonName);
      const baseExp = pokeDetails.base_experience ?? 0;

      const catchRate = (baseExp / 255) * 100;
      const catchChance = Math.random() * 100;
      if (catchChance < catchRate) {
        console.log(`${pokemonName} was caught!`);
        this.cache.add(`caught:${pokemonName}`, pokeDetails);
      } else {
        console.log(`${pokemonName} escaped!`);
      }
    } catch (error) {
      console.error(`Error catching ${pokemonName}:`, error);
    }
  }

  getCaughtPokemon(pokemonName: string): Pokemon | undefined {
    return this.cache.get<Pokemon>(`caught:${pokemonName}`);
  }

  getAllCaughtPokemon(): string[] {
    const keys = this.cache.getAllKeys();
    return keys
      .filter((key) => key.startsWith("caught:"))
      .map((key) => key.slice(7));
  }
}

export type ShallowLocations = {
  name: string;
};

export type Location = {
  id: number;
  name: string;
  location: ShallowLocations;
  pokemon_encounters: PokemonEncounter[];
};

export type LocationAreaResponse = {
  results: ShallowLocations[];
  next: string | null;
  previous: string | null;
};

export type PokemonEncounter = {
  pokemon: {
    name: string;
    url: string;
  };
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: { stat: { name: string }; base_stat: number }[];
  types: { type: { name: string } }[];
};
