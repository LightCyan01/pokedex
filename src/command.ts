import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap, commandMapBack } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";

import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Displays 20 location areas",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 location areas",
      callback: commandMapBack,
    },
    explore: {
      name: "explore",
      description: "Explores a specific location",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catch a Pokémon in a specific location",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspects a caught Pokémon",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "Displays all caught Pokémon",
      callback: commandPokedex,
    },
  };
}
