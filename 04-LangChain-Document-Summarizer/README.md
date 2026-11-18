# LangChain Document Summarizer

An AI-powered document summarization REST API built using Node.js, Express, LangChain, and Google Gemini.

## Features

- Generate short document summaries.
- Generate detailed document summaries.
- Extract important information from documents.
- Reusable prompts using LangChain PromptTemplate.
- LangChain Expression Language (LCEL) integration.
- Input validation and error handling.

## Tech Stack

- Node.js
- Express.js
- LangChain
- Google Gemini
- JavaScript (ES Modules)

## API Endpoint

**POST** `/api/summarize`

### Request Body

```json
{
  "summaryType": "Short",
  "document": "Your document text goes here."
}
```

Supported summary types:
- Short
- Detailed

### Response

```json
{
  "success": true,
  "summaryType": "Short",
  "summary": "Generated summary..."
}
```

## Run