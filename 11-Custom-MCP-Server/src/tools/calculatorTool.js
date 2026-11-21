import { z } from "zod";

// Register calculator tool with MCP server
export function registerCalculatorTool(server) {

    server.registerTool(
        "calculator",
        {
            description: "Perform basic mathematical calculations",

            inputSchema: {
                operation: z.enum([
                    "add",
                    "subtract",
                    "multiply",
                    "divide"
                ]),
                a: z.number(),
                b: z.number()
            }
        },

        async ({ operation, a, b }) => {

            let result;

            switch (operation) {
                case "add":
                    result = a + b;
                    break;

                case "subtract":
                    result = a - b;
                    break;

                case "multiply":
                    result = a * b;
                    break;

                case "divide":
                    if (b === 0) {
                        return {
                            content: [
                                {
                                    type: "text",
                                    text: "Error: Division by zero is not allowed."
                                }
                            ],
                            isError: true
                        };
                    }

                    result = a / b;
                    break;
            }

            return {
                content: [
                    {
                        type: "text",
                        text: `Result: ${result}`
                    }
                ]
            };
        }
    );
}