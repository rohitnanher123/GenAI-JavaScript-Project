# LLM Text Analyzer

An AI-powered text analysis REST API built using JavaScript,
Node.js, Express.js and Google's Gemini API.

## Features

- Text summarization
- Sentiment analysis
- Keyword extraction
- Text classification
- Structured JSON output
- Input validation
- Maximum input length validation (10,000 characters)

## Tech Stack

- Node.js
- JavaScript (ES Modules)
- Express.js
- Google Gemini API
- Postman

## API Endpoint

POST /api/analyze

### Request

{
  "text": "The healthcare application is excellent."
}

### Response

{
  "input": "The healthcare application is excellent.",
  "analysis": {
    "summary": "Positive feedback about the application.",
    "sentiment": "Positive",
    "keywords": ["healthcare", "application"],
    "category": "Healthcare Feedback"
  }
}

## Setup

1. Clone the repository.
2. Navigate to 02-LLM-Text-Analyzer.
3. Run npm install.
4. Create a .env file.
5. Add GEMINI_API_KEY and PORT.
6. Run npm run dev.

## Security

Never commit your .env file or API keys.