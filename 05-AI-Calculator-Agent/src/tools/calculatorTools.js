import { tool } from "@langchain/core/tools";
import { z } from "zod";

export const addTool = tool(
    async ({ a, b }) => {
        return a + b;
    },
    {
        name: "add",
        description: "Add two numbers together.",
        schema: z.object({
            a: z.number().describe("First number"),
            b: z.number().describe("Second number")
        })
    }
);

export const subtractTool = tool(
    async ({ a, b }) => {
        return a - b;
    },
    {
        name: "subtract",
        description: "Subtract the second number from the first number.",
        schema: z.object({
            a: z.number().describe("First number"),
            b: z.number().describe("Second number")
        })
    }
);


export const multiplyTool = tool(
    async ({ a, b }) => {
        return a * b;
    },
    {
        name: "multiply",
        description: "Multiply two numbers together.",
        schema: z.object({
            a: z.number().describe("First number"),
            b: z.number().describe("Second number")
        })
    }
);

export const divideTool = tool(
    async ({ a, b }) => {
        if (b === 0) {
            return "Error: Division by zero is not allowed.";
        }

        return a / b;
    },
    {
        name: "divide",
        description: "Divide the first number by the second number.",
        schema: z.object({
            a: z.number().describe("Dividend"),
            b: z.number().describe("Divisor")
        })
    }
);