# AI Calculator Agent

An AI-powered calculator API built using Node.js, Express, LangChain, and Google Gemini. The agent understands natural-language mathematical questions and selects the appropriate calculator tool.

## Features

- Natural-language mathematical queries
- Addition, subtraction, multiplication and division
- AI-powered tool selection
- Input validation using Zod
- Division-by-zero handling
- REST API using Express

## Tech Stack

- Node.js
- Express.js
- LangChain
- Google Gemini 2.5 Flash
- Zod
- JavaScript (ES Modules)

## API Endpoint

**POST** `/api/calculate`

Request:
```json
{
  "question": "What is 25 multiplied by 8?"
}
```

Example response:
```json
{
  "success": true,
  "question": "What is 25 multiplied by 8?",
  "answer": "25 multiplied by 8 is 200."
}
```

## How It Works

1. User submits a mathematical question.
2. Gemini understands the question.
3. The agent selects the appropriate calculator tool.
4. LangChain executes the selected tool.
5. The tool returns the calculation result.
6. Gemini generates the final response.

## Available Tools

- `addTool`
- `subtractTool`
- `multiplyTool`
- `divideTool`

## Run Locally

```bash
npm install
```

Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3004
```

Start the application:

```bash
npm run dev
```

API base URL: `http://localhost:3004`

## Learning Outcomes

- Understanding AI agents and tool calling
- Creating custom LangChain tools
- Defining tool schemas with Zod
- Using Gemini with LangChain
- Building an agent-based REST API