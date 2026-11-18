# LLM Interview Assistant

An AI-powered technical interview assistant built using
JavaScript, Node.js, Express.js and Google's Gemini API.

## Features

- Generate technical interview answers using Gemini.
- Use system instructions to control AI behavior.
- Maintain conversation history using session-based memory.
- Support multiple independent conversation sessions.
- REST API integration for testing through Postman.

## Tech Stack

- Node.js
- JavaScript (ES Modules)
- Express.js
- Google Gemini API
- dotenv
- Postman

## Project Structure

src/
  config/
    gemini.js
  services/
    aiService.js
  memory/
    chatMemory.js
  server.js

## API Endpoint

POST /api/interview

### Request Body

{
  "sessionId": "session-001",
  "question": "Explain dependency injection in .NET"
}

### Response

Returns the session ID, question and AI-generated answer.

## Memory Implementation

Conversation history is maintained using JavaScript Map.
Each session ID has its own conversation history.

Note: Memory is temporary and is cleared when the server restarts.

## Setup

1. Clone the repository.
2. Run npm install.
3. Create a .env file.
4. Add GEMINI_API_KEY and PORT.
5. Run npm run dev.

Never commit your API key or .env file.