
import { genAI, MODEL_NAME } from "../config/gemini.js";
import {
    connectToMcpServer,
    getAvailableTools,
    executeMcpTool
} from "./mcpClient.js";

// Convert MCP tools into Gemini function declarations
function convertMcpToolsToGemini(mcpTools) {

    return mcpTools.map(tool => ({
        name: tool.name,
        description: tool.description,
        parametersJsonSchema: tool.inputSchema
    }));
}


async function askGemini(userMessage, geminiTools) {

    const response = await genAI.models.generateContent({
        model: MODEL_NAME,
        contents: userMessage,
        config: {
            systemInstruction: `
        You are an AI assistant connected to an MCP server.
        Use the available MCP tools whenever the user's request
        requires calculations, healthcare information, or text analysis.
        Never invent tool results.
        If no tool is required, answer normally.
    `,
            tools: [
                {
                    functionDeclarations: geminiTools
                }
            ]
        }
    });

    return response;
}



async function executeGeminiFunctionCall(client, response) {

    // Get all function calls requested by Gemini
    const functionCalls = response.functionCalls ?? [];

    if (functionCalls.length === 0) {
        return [];
    }

    const executions = [];

    // Execute every requested MCP tool
    for (const functionCall of functionCalls) {

        console.log("\nGemini selected MCP tool:", functionCall.name);
        console.log("Tool arguments:", functionCall.args);

        const toolResult = await executeMcpTool(
            client,
            functionCall.name,
            functionCall.args
        );

        if (toolResult.isError) {
            throw new Error(
                `MCP tool execution failed: ${toolResult.content
                    .map(item => item.text || "")
                    .join("\n")}`
            );
        }

        const toolText = toolResult.content
            .filter(item => item.type === "text")
            .map(item => item.text)
            .join("\n");

        executions.push({
            functionCall,
            toolText
        });
    }

    return executions;
}

export async function processUserMessage(userMessage) {

    // 1. Connect to MCP server
    let client;

    try {
        client = await connectToMcpServer();
        // 2. Discover available MCP tools
        const mcpTools = await getAvailableTools(client);

        // 3. Convert MCP tools into Gemini function declarations
        const geminiTools = convertMcpToolsToGemini(mcpTools);

        // 4. Ask Gemini to process the user message
        const response = await askGemini(userMessage, geminiTools);

        // 5. Execute the MCP tool selected by Gemini
        const executions = await executeGeminiFunctionCall(
            client,
            response
        );

        if (executions.length === 0) {
            return response.text;
        }

        // 7. Send the MCP result back to Gemini
        const finalResponse = await genAI.models.generateContent({
            model: MODEL_NAME,
            contents: [
                { role: "user", parts: [{ text: userMessage }] },
                response.candidates[0].content,
                {
                    role: "user",
                    parts: executions.map(({ functionCall, toolText }) => ({
                        functionResponse: {
                            name: functionCall.name,
                            response: {
                                result: toolText
                            }
                        }
                    }))
                }
            ],
            config: {
                tools: [{
                    functionDeclarations: geminiTools
                }]
            }
        });
console.log(
    "Final Gemini response:",
    JSON.stringify(
        finalResponse.candidates?.[0]?.content?.parts,
        null,
        2
    )
);

console.log("Additional function calls:", finalResponse.functionCalls);
        // 8. Return Gemini's final human-readable answer
    const finalParts =
    finalResponse.candidates?.[0]?.content?.parts ?? [];

const finalText = finalParts
    .filter(part => part.text)
    .map(part => part.text)
    .join("\n");

return finalText;

    } catch (error) {

        console.error("AI Processing Error:", error);

        throw new Error(
            `Failed to process user message: ${error.message}`
        );

    } finally {
        // Close the MCP connection
        if (client) {
            await client.close();
        }
    }
}
