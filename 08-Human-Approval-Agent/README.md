# Human Approval Agent – LangGraph

A Human-in-the-Loop AI Agent built using Node.js, Express, Google Gemini, and LangGraph.

The application generates an email draft using an LLM, pauses execution for human approval, and then either simulates sending or rejects the email based on the human's decision.

## Features

- Email draft generation using Google Gemini
- Human-in-the-loop workflow using LangGraph
- Workflow interruption using `interrupt()`
- Workflow resumption using `Command({ resume })`
- Conditional routing based on approval decisions
- Short-term workflow checkpointing using `MemorySaver`
- Thread-based workflow state management
- REST APIs using Express.js

## Tech Stack

- Node.js
- Express.js
- Google Gemini
- LangChain
- LangGraph
- JavaScript
- Postman

## Workflow Architecture

```text
START
  |
  v
generateDraft
  |
  v
humanApproval
  |
  v
interrupt()
  |
  v
Human Decision
  |
  v
Conditional Routing
  |
  +---- approved = true ----> sendEmail ----> END
  |
  +---- approved = false ---> rejectEmail ---> END
```

## API Endpoints

### 1. Start Approval Workflow

**POST** `/api/approval/start`

Request body:

```json
{
  "threadId": "approval-session-01",
  "request": "Write a professional email requesting work from home tomorrow."
}
```

Generates an email draft and pauses for human approval.

### 2. Submit Approval Decision

**POST** `/api/approval/respond`

Request body:

```json
{
  "threadId": "approval-session-01",
  "approved": true
}
```

- `true`: Executes the simulated email-sending node.
- `false`: Executes the rejection node.

## Memory Management

LangGraph's `MemorySaver` stores workflow checkpoints in RAM.

The same `thread_id` is used to resume an interrupted workflow and retrieve its previous state.

Note: This implementation uses in-memory checkpointing. Restarting the server clears the stored workflow checkpoints.

## Installation

```bash
npm install
```

Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3007
```

## Run the Application

```bash
npm run dev
```

Server runs at:

`http://localhost:3007`

## Testing

Tested using Postman:

- Email draft generation
- Human approval interruption
- Workflow resumption
- Approved execution path
- Rejected execution path
- Thread-based workflow state

**Note:** Email sending is simulated. No real emails are sent.

## Key Learning Outcomes

- Understanding Human-in-the-Loop AI agents
- Implementing workflow interruption and resumption
- Managing state using LangGraph checkpoints
- Using conditional edges for decision-based execution
- Building stateful AI workflows with REST APIs

## Author

Rohit Nanher