import { useState } from "react";
import { commands } from "../commands";

export function useTerminal() {
    const [output, setOutput] = useState([]);

    const runCommand = (input) => {
        const cmd = input.trim().toLowerCase();

        setOutput((prev) => [...prev, `user-user> ${input}`]);

        if (cmd) {
            if (commands[cmd]) {
                console.log(commands[cmd])

                const result = commands[cmd](setOutput);
                console.log(result)

                if (result) {
                    setOutput((prev) => [...prev, result]);
                }
            }
            else {
                setOutput((prev) => [...prev, "Command not found!\nUse 'help' for know the available commands"]);
            }
        }
        else {
            setOutput((prev) => prev)
        }
    };
    return { output, runCommand, prompt: "user-user> " };
}