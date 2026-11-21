# MCP AI Client

A Gemini-powered AI application built with Node.js, Express and the Model Context Protocol (MCP). It connects to a custom MCP server, dynamically discovers available tools, and allows Gemini to select and execute tools based on user requests.

## Features

- Gemini integration using the official Google GenAI SDK.
- MCP client implementation using the Model Context Protocol SDK.
- Automatic MCP server connection using STDIO transport.
- Dynamic MCP tool discovery using `tools/list`.
- Gemini function calling using discovered MCP tools.
- Multiple tool execution within a single Gemini function-call response.
- Tool results sent back to Gemini for human-readable responses.
- Support for normal conversational responses without tool execution.
- Error handling for Gemini API failures, MCP connection failures and tool execution errors.

## Tech Stack

- Node.js
- JavaScript (ES Modules)
- Express.js
- Google GenAI SDK
- Model Context Protocol SDK
- Gemini 3.1 Flash Lite

## Project Architecture

```text
12-MCP-AI-Client/
│
├── src/
│   ├── config/
│   │   └── gemini.js
│   │
│   ├── services/
│   │   ├── mcpClient.js
│   │   └── aiService.js
│   │
│   ├── routes/
│   │   └── chatRoutes.js
│   │
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## How It Works

1. The user sends a message through the Express chat API.
2. The application connects to the custom MCP server using an MCP client and STDIO transport.
3. The MCP client discovers available tools using `tools/list`.
4. Discovered MCP tools are converted into Gemini function declarations.
5. Gemini analyzes the user's request and selects the appropriate tool.
6. The MCP client sends the selected tool name and arguments to the MCP server.
7. The MCP server executes the requested tool and returns its result.
8. The application sends the tool results back to Gemini.
9. Gemini generates a human-readable response.
10. The Express API returns the response to the user.

## MCP Server Integration

This project connects to the custom MCP server created in:

`../11-Custom-MCP-Server/`

The MCP server is launched automatically as a separate Node.js process using STDIO transport.

Make sure both project folders are available in the same parent directory.

## Available MCP Tools

| Tool | Description |
|---|---|
| `calculator` | Performs addition, subtraction, multiplication and division. |
| `healthcare_information` | Provides general educational information about diabetes and hypertension. |
| `text_analyzer` | Calculates word count, character count and uppercase text. |

Gemini dynamically selects the appropriate tool based on the user's request.

## Installation and Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3020
```

Replace the placeholder with your Google Gemini API key.

### 3. Start the application

```bash
npm run dev
```

The application starts at:

`http://localhost:3020`

The MCP server starts automatically when the application processes a chat request.

## API Reference

### Health Check

**GET** `/`

Response:

```json
{
  "message": "MCP AI Client is running."
}
```

### Chat API

**POST** `/api/chat`

Request:

```json
{
  "message": "What is 25 multiplied by 4?"
}
```

Response:

```json
{
  "success": true,
  "answer": "25 multiplied by 4 is 100."
}
```

## Testing Examples

### Calculator Tool

```json
{
  "message": "Calculate 150 divided by 5."
}
```

### Healthcare Information Tool

```json
{
  "message": "Explain Type 2 diabetes and its common symptoms."
}
```

### Text Analyzer Tool

```json
{
  "message": "Analyze this text: Healthcare AI is transforming clinical documentation."
}
```

### Multiple Tool Execution

```json
{
  "message": "Calculate 150 divided by 5 and explain hypertension."
}
```

### Normal LLM Response

```json
{
  "message": "What is the difference between REST API and MCP?"
}
```

## Error Handling

The application includes error handling for:

- Gemini API failures.
- Invalid API credentials.
- MCP server connection failures.
- MCP tool execution errors.
- Missing user messages.

MCP connections are closed using a `finally` block after request processing.

## Learning Outcomes

Through this project, I implemented and explored:

- MCP client-server architecture.
- STDIO-based MCP communication.
- MCP tool discovery and execution.
- Gemini function calling.
- Dynamic conversion of MCP tools into LLM function declarations.
- Multiple tool execution.
- LLM and external tool orchestration.
- Error handling and resource cleanup.

## Future Improvements

- Support repeated Gemini function-calling rounds.
- Add remote MCP server connectivity using Streamable HTTP.
- Implement authentication and authorization.
- Add persistent conversation memory.
- Improve logging and API error responses.

## Author

Rohit Nanher

GitHub: https://github.com/rohitnanher123