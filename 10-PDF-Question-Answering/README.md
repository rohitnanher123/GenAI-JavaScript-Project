# PDF Question Answering

A PDF Question Answering application built using Node.js, Express, LangChain, and Google Gemini.

Users can upload PDF documents and ask questions in natural language. The application extracts PDF text, generates embeddings, retrieves relevant content, and uses Gemini to generate context-aware answers.

## Features

- Upload PDF documents using Multer.
- Extract readable text from PDF files.
- Split extracted content into smaller chunks.
- Generate embeddings using Google Generative AI.
- Store embeddings in an in-memory vector store.
- Retrieve relevant chunks using semantic similarity search.
- Filter retrieved content using a similarity-score threshold.
- Generate answers using Google Gemini.
- Return relevant source content with answers.
- Handle questions that cannot be answered from the uploaded PDF.

## Tech Stack

- Node.js
- Express.js
- JavaScript
- LangChain
- Google Gemini
- Google Generative AI Embeddings
- PDF Parse
- Multer
- MemoryVectorStore

## Architecture

### Indexing Pipeline

PDF Upload → PDF Text Extraction → Document Chunking → Embedding Generation → In-Memory Vector Store

### Query Pipeline

User Question → Query Embedding → Similarity Search → Relevance Filtering → Context Preparation → Gemini → Final Answer

## API Endpoints

### 1. Health Check

**GET** `/`

Checks whether the application is running.

### 2. Upload PDF

**POST** `/api/pdf/upload`

Upload a PDF using Postman form-data.

| Key | Type |
|---|---|
| file | File |

The application extracts the PDF text, splits it into chunks, generates embeddings, and creates the vector store.

### 3. Ask a Question

**POST** `/api/pdf/ask`

Request body:

```json
{
  "question": "What are the common symptoms of diabetes?"
}
```

Response:

```json
{
  "answer": "The answer generated using the uploaded PDF context.",
  "sources": [
    "Relevant PDF content..."
  ]
}
```

If no sufficiently relevant content is found, the application returns a message explaining that the PDF does not contain enough information.

## Setup Instructions

1. Clone the repository.
2. Navigate to the project directory:

```bash
cd 10-PDF-Question-Answering
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3010
```

5. Start the application:

```bash
npm run dev
```

The server runs at:

`http://localhost:3010`

## Testing

Use Postman to test the APIs.

**Upload PDF:**

`POST http://localhost:3010/api/pdf/upload`

Select Body → form-data, add the key `file` with type `File`, and select a PDF.

**Ask a question:**

`POST http://localhost:3010/api/pdf/ask`

Example questions:

- What are the common symptoms of diabetes?
- What are the risk factors for hypertension?
- Who is the current Prime Minister of Japan?

The final question can be used to test out-of-context question handling.

## Current Limitations

- The vector store is held in application memory.
- Uploaded PDFs are processed one at a time in a shared vector store.
- The application supports text-based PDFs; scanned PDFs require OCR.
- The similarity threshold is experimental and may need tuning.
- Uploaded PDF files are not automatically deleted after processing.

## Important Note

This project is for educational purposes. It does not provide medical advice, diagnosis, or treatment recommendations.