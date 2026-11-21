
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import path from "node:path";

// Connect to Project 11 MCP Server
export async function connectToMcpServer() {

    const serverPath = path.resolve(
        process.cwd(),
        "../11-Custom-MCP-Server/src/server.js"
    );

    // Create stdio transport
    const transport = new StdioClientTransport({
        command: process.execPath,
        args: [serverPath]
    });

    // Create MCP client
    const client = new Client({
        name: "mcp-ai-client",
        version: "1.0.0"
    });

    // Establish connection
    await client.connect(transport);

    console.log("Connected to Custom MCP Server!");

    return client;
}

export async function getAvailableTools(client) {

    // Ask MCP server for its registered tools
    const response = await client.listTools();

    console.log("\nAvailable MCP Tools:");

    response.tools.forEach((tool, index) => {
        console.log(`${index + 1}. ${tool.name}`);
        console.log(`   Description: ${tool.description}`);
    });

    return response.tools;
}


export async function executeMcpTool(client, toolName, args) {

    // Execute the selected MCP tool
    const result = await client.callTool({
        name: toolName,
        arguments: args
    });

    console.log(`Executed MCP Tool: ${toolName}`);

    return result;
}

