# Personal AI Assistant with Short-Term Memory

A conversational AI assistant built using Node.js, Express, Google Gemini, and LangGraph. The application maintains conversation history using LangGraph's in-memory checkpointing.

## Features

- AI-powered conversations using Google Gemini.
- Short-term conversation memory.
- Session-based memory using `thread_id`.
- Separate conversation history for different sessions.
- LangGraph state management.
- REST API built with Express.js.

## Tech Stack

- Node.js
- Express.js
- Google Gemini (`@langchain/google-genai`)
- LangChain
- LangGraph
- JavaScript (ES Modules)

## Project Structure

```text
07-Personal-AI-Assistant/
├── src/
│   ├── config/
│   │   └── gemini.js
│   ├── database/
│   │   └── db.js
│   ├── graph/
│   │   └── conversationGraph.js
│   ├── services/
│   │   └── memoryService.js
│   └── server.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Setup

1. Clone the repository.
2. Navigate to the project directory.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3006
```

5. Start the application:

```bash
npm run dev
```

## API Endpoint

### POST /api/chat

Request:

```json
{
  "sessionId": "session-101",
  "question": "My name is Rohit and I am a .NET developer."
}
```

Response:

```json
{
  "sessionId": "session-101",
  "question": "My name is Rohit and I am a .NET developer.",
  "answer": "Nice to meet you, Rohit!"
}
```

## How Memory Works

The application uses LangGraph's `MemorySaver` to maintain conversation state.

- `StateGraph`: Defines the conversation workflow.
- `MessagesAnnotation`: Maintains the message history.
- `MemorySaver`: Stores conversation checkpoints in RAM.
- `thread_id`: Identifies a conversation session.

Using the same session ID allows the assistant to retrieve previous messages. Different session IDs maintain separate conversation histories.

## Memory Limitation

This project implements short-term in-memory conversation memory.

Conversation checkpoints are lost when the application process restarts. Persistent database-backed memory is not implemented in this version.

## Learning Outcomes

- Understanding conversational AI memory.
- Implementing LangGraph StateGraph.
- Managing conversation state.
- Using thread IDs for session-based memory.
- Understanding short-term versus persistent memory.