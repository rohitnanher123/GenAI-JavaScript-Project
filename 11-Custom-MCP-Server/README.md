# Custom MCP Server

A custom Model Context Protocol (MCP) server built using Node.js, JavaScript, the official MCP SDK, and Zod.

This project demonstrates how to expose custom tools through MCP so that AI applications can discover and execute them.

## Features

- Custom MCP server using the official MCP SDK
- Standard Input/Output (stdio) transport
- Calculator tool for basic mathematical operations
- Healthcare information tool for diabetes and hypertension
- Text analyzer tool for word count, character count, and uppercase conversion
- Input validation using Zod
- Error handling for division by zero

## Tech Stack

- Node.js
- JavaScript (ES Modules)
- Model Context Protocol (MCP)
- `@modelcontextprotocol/sdk`
- Zod

## Project Structure

```text
11-Custom-MCP-Server/
├── src/
│   ├── tools/
│   │   ├── calculatorTool.js
│   │   ├── healthcareTool.js
│   │   └── utilityTool.js
│   └── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Available MCP Tools

### 1. Calculator

Tool name: `calculator`

Supports:
- Addition
- Subtraction
- Multiplication
- Division

Input example:

```json
{
  "operation": "multiply",
  "a": 25,
  "b": 4
}
```

### 2. Healthcare Information

Tool name: `healthcare_information`

Provides general educational information about:
- Type 2 Diabetes
- Hypertension

Input example:

```json
{
  "topic": "diabetes"
}
```

### 3. Text Analyzer

Tool name: `text_analyzer`

Provides:
- Word count
- Character count
- Uppercase conversion

Input example:

```json
{
  "text": "Healthcare AI is transforming clinical documentation"
}
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/rohitnanher123/GenAI-JavaScript-Practice.git
```

### 2. Navigate to the project

```bash
cd GenAI-JavaScript-Practice/11-Custom-MCP-Server
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the MCP server

```bash
npm start
```

The server uses stdio transport and waits for an MCP client to connect.

## Testing with MCP Inspector

Run:

```bash
npx @modelcontextprotocol/inspector node src/server.js
```

Open the local URL displayed in the terminal.

Use the Tools section to discover and execute the available tools.

## Architecture

```text
AI Application / MCP Client
          |
          | MCP Protocol (stdio)
          |
     MCP Server
          |
    Registered Tools
          |
  ┌───────┼──────────┐
  |       |          |
Calculator Healthcare Text Analyzer
```

## Key Learnings

- Understanding the Model Context Protocol
- Creating a custom MCP server
- Registering tools using `registerTool()`
- Defining tool input schemas using Zod
- Implementing tool handlers
- Using stdio transport for MCP communication
- Testing MCP tools using MCP Inspector
- Understanding the relationship between an AI application, MCP client, and MCP server

## Important Note

This project provides general educational healthcare information. It is not intended for medical diagnosis or treatment recommendations.

