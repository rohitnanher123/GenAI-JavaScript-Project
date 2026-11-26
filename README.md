# Generative AI with JavaScript – 12 Hands-On Projects

A practical collection of 12 hands-on projects exploring Generative AI, Large Language Models (LLMs), AI agents, conversational memory, Retrieval-Augmented Generation (RAG), Human-in-the-Loop workflows, and Model Context Protocol (MCP) using JavaScript and Node.js.

This repository is focused on learning how to build AI-powered backend applications by integrating LLMs, external tools, APIs, document processing, and intelligent workflows.

The projects follow a progressive learning path, starting with basic Gemini API integration and advancing toward AI agents, RAG applications, and MCP-based architectures.

---

## About This Repository

Generative AI is transforming modern application development. This repository explores how JavaScript developers can integrate AI capabilities into backend applications using practical, hands-on implementations.

Across these 12 projects, you'll explore:

- LLM integration using Google Gemini.
- Prompt engineering and AI response generation.
- LangChain.js concepts and workflows.
- AI agents and tool calling.
- External API and web search integration.
- Conversational memory and context management.
- Human-in-the-loop AI workflows.
- Retrieval-Augmented Generation (RAG).
- PDF processing and document question answering.
- Custom MCP server development.
- MCP client integration with AI models.

Each project is maintained in its own folder, with its own source code and project documentation.

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript (ES Modules) | Primary programming language |
| Node.js | Backend runtime |
| Express.js | REST API development |
| Google Gemini | LLM integration and AI responses |
| Google GenAI SDK | Gemini API communication |
| LangChain.js | LLM application workflows and agent concepts |
| LangGraph concepts | Stateful and graph-based AI workflows |
| Tavily | Web search integration |
| Vector databases | Semantic retrieval for RAG |
| Embeddings | Document representation and semantic search |
| MCP SDK | MCP server and client development |
| Nodemailer | Email integration where required |
| Postman | API testing |
| VS Code | Development environment |
| Git and GitHub | Version control |

*The exact packages and integrations vary by project. Refer to each project's package.json and README for its implementation details.*

---

## Project Roadmap – 12 Hands-On Projects

### 01. LLM Interview Assistant

**Concept:** LLM integration and conversational AI.

Build an AI-powered technical interview assistant that generates interview-related responses using Google Gemini.

**What you'll learn:**
- Integrating Gemini with Node.js.
- Building REST APIs using Express.js.
- System instructions and prompt engineering.
- Managing conversation history.
- Maintaining independent chat sessions.
- Testing APIs using Postman.

**Key implementation:** Session-based conversation memory using JavaScript Map.

### 02. LLM Text Analyzer

**Concept:** AI-powered text analysis.

Build an application that analyzes user-provided text using an LLM and generates useful insights.

**What you'll learn:**
- Gemini API integration.
- Prompt engineering.
- Sending dynamic text to an LLM.
- Processing AI-generated responses.
- Building text-analysis API workflows.

### 03. LangChain Email Generator

**Concept:** Prompt templates and AI content generation.

Build an AI-powered email generator that creates customized email content based on user-provided context and instructions.

**What you'll learn:**
- LangChain.js concepts.
- Prompt templates.
- Dynamic prompt construction.
- Gemini integration.
- Generating contextual email content.
- Structuring reusable AI workflows.

### 04. Document Summarizer

**Concept:** Document summarization using LangChain.js.

Build an application that summarizes document content using Gemini and LangChain.js.

Users can generate different summary styles, including short and detailed summaries, along with key points and takeaways.

**What you'll learn:**
- LangChain.js integration.
- Gemini chat models.
- Document text processing.
- Prompt-based summarization.
- Generating structured summaries.
- Building document-processing APIs.

**Key API:** `POST /api/summarize`

### 05. AI Calculator Agent

**Concept:** AI agents and custom tool calling.

Build an AI calculator agent that understands mathematical requests and uses custom tools to perform calculations.

**What you'll learn:**
- AI agent concepts.
- ReAct agent workflow.
- Custom tool creation.
- Function/tool calling.
- Connecting LLMs with JavaScript functions.
- Executing calculations through tools.

### 06. AI Research Assistant

**Concept:** AI-powered web research.

Build an AI research assistant that uses web search capabilities to gather information and an LLM to generate useful research responses.

**What you'll learn:**
- Web search integration.
- Tavily search API.
- AI-powered research workflows.
- Combining retrieved information with LLM responses.
- Agent and tool execution concepts.
- Handling external API responses.

### 07. Personal AI Assistant (Memory)

**Concept:** Conversational memory and context management.

Build a personal AI assistant that remembers previous messages and uses conversation context to generate more relevant responses.

**What you'll learn:**
- Chat history management.
- Short-term conversational memory.
- Conversation context.
- Session and conversation management.
- Stateful AI interactions.
- Maintaining separate conversations.

### 08. Human Approval Agent

**Concept:** Human-in-the-Loop (HITL) AI workflows.

Build an AI agent that proposes an action and waits for human approval before executing it.

This project demonstrates how human decisions can be incorporated into AI-driven workflows.

**What you'll learn:**
- Human-in-the-loop architecture.
- AI action planning.
- Approval and rejection flows.
- Stateful workflow execution.
- Controlled tool invocation.
- Preventing sensitive actions without approval.

### 09. Healthcare RAG Assistant

**Concept:** Retrieval-Augmented Generation (RAG).

Build a healthcare information assistant that retrieves relevant information from a document knowledge base and uses that context to generate answers through an LLM.

**What you'll learn:**
- RAG architecture.
- Document ingestion.
- Text chunking.
- Embedding generation.
- Vector database concepts.
- Semantic similarity search.
- Context-grounded AI responses.
- Handling questions without supporting information.

### 10. PDF Question Answering

**Concept:** PDF processing and document-grounded AI.

Build an application that extracts information from PDF documents and allows users to ask questions about their content.

**What you'll learn:**
- PDF text extraction.
- Document processing.
- Text cleaning.
- Passing document context to an LLM.
- Question answering using Gemini.
- Handling questions not answered by the document.

### 11. Custom MCP Server

**Concept:** Model Context Protocol (MCP) server development.

Build a custom MCP server that exposes application capabilities to AI clients through a standardized protocol.

The healthcare example demonstrates how an MCP server can expose hospital-related information and operations.

**What you'll learn:**
- MCP architecture.
- Custom MCP server development.
- MCP tools.
- MCP resources.
- MCP prompts.
- Server-client communication.
- STDIO transport.
- Exposing reusable capabilities to AI applications.

### 12. MCP AI Client

**Concept:** Connecting an AI model with an MCP server.

Build an MCP client that connects to a custom MCP server and makes its tools, resources, and prompts available to an AI model.

The client demonstrates how Gemini can automatically invoke available MCP tools based on natural-language questions.

**What you'll learn:**
- MCP client development.
- Connecting to MCP servers.
- Tool discovery.
- Resource discovery and reading.
- Prompt retrieval.
- Gemini integration.
- Automatic AI tool invocation.
- Building AI applications using external MCP capabilities.

---

## Concepts Covered Across All Projects

| Category | Concepts |
|---|---|
| LLM Fundamentals | Gemini API, prompts, AI responses |
| Backend Development | Node.js, Express.js, REST APIs |
| Prompt Engineering | System prompts, dynamic prompts, templates |
| LangChain.js | Models, prompts, chains and agent concepts |
| AI Agents | ReAct workflows and tool execution |
| Tool Calling | Custom functions and external capabilities |
| Web Research | Tavily and search integration |
| Memory | Chat history and conversation context |
| AI Workflows | Human approval and stateful execution |
| RAG | Embeddings, chunking and semantic retrieval |
| Document AI | PDF processing and question answering |
| MCP | Servers, clients, tools, resources and prompts |

## Repository Structure

The repository is organized into 12 independent project folders.

```text
GenAI-JavaScript-Practice/
│
├── 01-LLM-Interview-Assistant/
├── 02-LLM-Text-Analyzer/
├── 03-LangChain-Email-Generator/
├── 04-Document-Summarizer/
├── 05-AI-Calculator-Agent/
├── 06-AI-Research-Assistant/
├── 07-Personal-AI-Assistant-Memory/
├── 08-Human-Approval-Agent/
├── 09-Healthcare-RAG-Assistant/
├── 10-PDF-Question-Answering/
├── 11-Custom-MCP-Server/
├── 12-MCP-AI-Client/
│
└── README.md
```

Each project has its own `src/server.js` entry point and project-specific implementation.

Refer to the individual project folders for their source code, dependencies, configuration, and README documentation.

## Getting Started

### Prerequisites

- Node.js and npm.
- JavaScript ES Modules knowledge.
- Visual Studio Code or another compatible IDE.
- Google Gemini API key.
- Postman for API testing.
- Git and GitHub.

Some projects also require additional API keys or external services depending on their integrations.

### Setup

1. Clone the repository.
2. Open the repository in VS Code.
3. Navigate to the project folder you want to run.
4. Open its terminal and install the dependencies using `npm install`.
5. Configure the required environment variables in the project's `.env` file.
6. Start the application using the script defined in that project's `package.json`.
7. Test the API endpoints using Postman, where applicable.

### Environment Configuration

Projects requiring Gemini API access use environment-based configuration.

Example:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
```

Other projects may require additional configuration for external APIs and services.

**Important:** Never commit `.env` files, API keys, or other sensitive credentials to GitHub.

## AI Safety and Responsible Development

Building AI applications requires more than generating responses from an LLM.

The projects explore practical safety concepts such as:

- Validating user inputs.
- Restricting AI tools to supported operations.
- Requiring human approval for sensitive actions.
- Protecting API keys and credentials.
- Handling unsupported questions.
- Grounding RAG responses in retrieved information.
- Avoiding invented document information.
- Treating external content as untrusted input.

These projects are educational implementations and are not intended to be production-ready healthcare systems.

## Learning Journey

The 12 projects follow a progressive path:

```text
LLM Integration
       |
       v
Text Analysis
       |
       v
Prompt Engineering
       |
       v
Document Summarization
       |
       v
AI Agents and Tool Calling
       |
       v
AI Research Assistant
       |
       v
Conversational Memory
       |
       v
Human-in-the-Loop Workflows
       |
       v
Retrieval-Augmented Generation
       |
       v
PDF Question Answering
       |
       v
MCP Server Development
       |
       v
MCP Client + AI Integration
```

## Who Is This Repository For?

This repository is useful for:

- JavaScript developers exploring Generative AI.
- Node.js developers building AI-powered backend applications.
- Developers learning Google Gemini integration.
- Developers interested in LangChain.js and AI agents.
- Backend engineers exploring RAG and vector databases.
- Developers interested in MCP architecture.
- Anyone looking for practical GenAI projects using JavaScript.

## Related Repository

The concepts explored here were also recreated in a separate .NET implementation.

**GenAI.DotNet** – The corresponding 12 hands-on projects implemented using C# and .NET 10.

This provides an opportunity to explore similar AI concepts across two backend ecosystems: JavaScript/Node.js and C#/.NET.

## Author

**Rohit Nanher**

Software Engineer | Full Stack .NET Developer | Exploring Generative AI

Interested in building practical AI-powered applications using JavaScript, Node.js, C#, .NET, LLMs, AI agents, RAG, and MCP.

GitHub: [rohitnanher123](https://github.com/rohitnanher123)

---

## Disclaimer

This repository is created for learning, experimentation, and demonstration purposes.

The healthcare-related projects use sample information and are not intended to provide medical advice or replace production healthcare systems.

If you find this repository useful, feel free to explore the projects, learn from the implementations, and share feedback.

**Happy Coding!**
