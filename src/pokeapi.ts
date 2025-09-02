import { L } from "vitest/dist/chunks/reporters.d.BFLkQcL6.js";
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
