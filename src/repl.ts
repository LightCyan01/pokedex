import { stdin, stdout } from "process";
import { createInterface } from "readline";
import { getCommands } from "./command.js";

const input = createInterface({
  input: stdin,
  output: stdout,
  prompt: "> ",
});

export function cleanInput(input: string): string[] {
  return input.toLowerCase().trim().split(/\s+/);
}

export function startREPL() {
  input.prompt();
  input.on("line", (line) => {
    const clean = cleanInput(line);
    if (clean.length === 0) {
      input.prompt();
    }
    else {
      const command = clean[0];
      // Get the available commands
      const commands = getCommands();
      // Check if the command is valid
      if (command in commands) {
        // Call the command's callback function
        commands[command].callback(commands);
      } else {
        console.log(`Unknown command: ${command}`);
      }
    }
    input.prompt();
  });
}
