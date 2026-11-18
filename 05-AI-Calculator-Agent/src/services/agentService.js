import { createAgent } from "langchain";
import model from "../config/gemini.js";

import {
    addTool,
    subtractTool,
    multiplyTool,
    divideTool
} from "../tools/calculatorTools.js";

const calculatorAgent = createAgent({
    model,
    tools: [
        addTool,
        subtractTool,
        multiplyTool,
        divideTool
    ],
    systemPrompt: `
        You are an intelligent calculator assistant.

        Understand the user's mathematical question.
        Select the appropriate calculator tool.
        Always use the available tools for calculations.
        Return the result in simple, clear language.
    `
});

export async function calculate(question) {
    const result = await calculatorAgent.invoke({
        messages: [
            {
                role: "user",
                content: question
            }
        ]
    });

    return result.messages.at(-1).content;
}