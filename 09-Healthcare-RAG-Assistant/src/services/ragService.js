
import { model } from "../config/gemini.js";

import {
    loadHealthcareDocument,
    splitHealthcareDocument
} from "./documentService.js";

import { createVectorStore } from "./vectorStoreService.js";

// Store vector database in application memory
let vectorStore;

// Initialize knowledge base
export async function initializeRag() {
    const documents = await loadHealthcareDocument();

    const chunks = await splitHealthcareDocument(documents);

    vectorStore = await createVectorStore(chunks);

    console.log("Healthcare RAG knowledge base initialized!");
}

// Ask healthcare question
export async function askHealthcareQuestion(question) {
    if (!vectorStore) {
        throw new Error("RAG knowledge base is not initialized.");
    }

    // Retrieve relevant document chunks
    const relevantDocs = await vectorStore.similaritySearch(
        question,
        3
    );

    const context = relevantDocs
        .map(doc => doc.pageContent)
        .join("\n\n");

    // Send retrieved context to Gemini
    const prompt = `
You are a healthcare knowledge assistant.

Answer the question using ONLY the provided context.

If the answer is not available in the context,
clearly say that the provided document does not contain
enough information to answer.

Do not invent medical facts or provide a diagnosis.

Context:
${context}

User Question:
${question}

Answer:
`;

    const response = await model.invoke(prompt);

    return {
        answer: response.content,
        sources: relevantDocs.map(doc => doc.pageContent)
    };
}
