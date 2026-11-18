# LangChain Email Generator

A simple AI-powered email generation API built using Node.js, Express, LangChain, and Google Gemini.

## Features

- Generate professional, friendly, and formal emails.
- Reusable prompts using LangChain PromptTemplate.
- Connect prompts and LLM using LangChain Expression Language (LCEL).
- Google Gemini integration.
- REST API using Express.
- Input validation and error handling.

## Tech Stack

- Node.js
- Express.js
- LangChain
- Google Gemini
- JavaScript (ES Modules)

## API Endpoint

**POST** `/api/email/generate`

### Request Body

```json
{
  "recipient": "Project Manager",
  "purpose": "Request work from home approval",
  "tone": "Professional",
  "keyPoints": "I have a personal appointment tomorrow."
}
```

### Response

```json
{
  "success": true,
  "email": "Generated email content..."
}
```

## Run Locally

1. Install dependencies:

   `npm install`

2. Configure `.env`:

   `GEMINI_API_KEY=your_api_key`
   
   `PORT=3002`

3. Start the development server:

   `npm run dev`

4. Open `http://localhost:3002/`

## Learning Outcomes

- Understanding LangChain PromptTemplate.
- Using ChatGoogleGenerativeAI.
- Understanding LCEL and `.pipe()`.
- Executing chains using `.invoke()`.
- Building LLM-powered REST APIs.