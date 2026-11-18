# AI Research Assistant

An AI-powered research assistant built using Node.js, Express, LangChain, Google Gemini, and Tavily Search.

The application accepts natural-language research questions, searches the internet using Tavily, analyzes retrieved information with Gemini, and generates research-based responses.

## Features

- AI-powered internet research
- Natural-language question processing
- Tavily web search integration
- LLM-based result analysis
- Source URLs in research responses
- Input validation and error handling
- REST API using Express

## Tech Stack

- Node.js
- Express.js
- LangChain
- Google Gemini 2.5 Flash
- Tavily Search
- JavaScript (ES Modules)

## API Endpoint

**POST** `/api/research`

Request:

```json
{
  "question": "What are the latest developments in Generative AI?"
}
```

Example response structure:

```json
{
  "success": true,
  "question": "What are the latest developments in Generative AI?",
  "answer": "Research summary with source URLs..."
}
```

## How It Works

1. User submits a research question.
2. Gemini understands the question.
3. The agent decides to use the Tavily search tool.
4. Tavily retrieves relevant web information.
5. Gemini analyzes the search results.
6. The agent returns a research-based response.

## Run Locally

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
TAVILY_API_KEY=your_tavily_api_key
PORT=3005
```

Start the application:

```bash
npm run dev
```

API base URL: `http://localhost:3005`

## Learning Outcomes

- Building AI agents with LangChain
- Integrating external search tools
- Understanding AI tool calling
- Connecting Gemini with Tavily
- Building research-oriented GenAI applications