import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.toLowerCase().trim().split(/\s+/).filter(Boolean);
}

export function startREPL(state: State) {
  state.input.prompt();
  state.input.on("line", async (line) => {
    const clean = cleanInput(line);
    if (clean.length === 0) {
      state.input.prompt();
    } else {
      const command = clean[0];
      // Get the available commands
      const commands = state.commands;
      // Check if the command is valid
      if (command in commands) {
        // Call the command's callback function
        try {
          await commands[command].callback(state, ...clean.slice(1));
        } catch (error) {
          console.error(`Error executing command "${command}":`, error);
        }
      } else {
        console.log(`Unknown command: ${command}`);
      }
    }
    state.input.prompt();
  });
}
