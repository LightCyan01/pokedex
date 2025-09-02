import { stdin, stdout } from "process";
import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";
import { PokeAPI } from "./pokeapi.js";

export type State = {
  input: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
  const input = createInterface({
    input: stdin,
    output: stdout,
    prompt: "> ",
  });
  const commands = getCommands();
  const pokeapi = new PokeAPI();
  const nextLocationsURL = null;
  const prevLocationsURL = null;
  return { input, commands, pokeapi, nextLocationsURL, prevLocationsURL };
}
