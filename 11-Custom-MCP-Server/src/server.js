
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { registerCalculatorTool } from "./tools/calculatorTool.js";
import { registerHealthcareTool } from "./tools/healthcareTool.js";
import { registerUtilityTool } from "./tools/utilityTool.js";

// Create MCP server
const server = new McpServer({
    name: "custom-mcp-server",
    version: "1.0.0"
});

// Register available tools
registerCalculatorTool(server);
registerHealthcareTool(server);
registerUtilityTool(server);

// Connect using standard input/output
const transport = new StdioServerTransport();

await server.connect(transport);

console.error("Custom MCP Server started successfully.");
