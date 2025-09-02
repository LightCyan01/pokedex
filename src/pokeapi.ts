export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

async fetchLocations(pageURL?: string): Promise<LocationAreaResponse> {
    const response = await fetch(pageURL || `${PokeAPI.baseURL}/location-area?limit=20`);
    const data = await response.json();
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const response = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`);
    const data = await response.json();
    return data;
  }
}

export type ShallowLocations = {
    name: string;
    url: string;
};

export type Location = {
    id: number;
    name: string;
    location: ShallowLocations;
};

export type LocationAreaResponse = {
    results: ShallowLocations[];
    next: string | null;
    previous: string | null;
}
