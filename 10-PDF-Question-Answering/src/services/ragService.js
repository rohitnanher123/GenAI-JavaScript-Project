import { model } from "../config/gemini.js";

import { extractPdfText } from "./pdfService.js";
import { splitPdfText } from "./documentService.js";
import { createVectorStore } from "./vectorStoreService.js";

// Store vector database in application memory
let vectorStore;

// Process uploaded PDF
export async function processPdf(filePath) {

    // Step 1: Extract PDF text
    const text = await extractPdfText(filePath);

    // Step 2: Split text into chunks
    const chunks = await splitPdfText(text);

    // Step 3: Create vector store
    vectorStore = await createVectorStore(chunks);

    return {
        message: "PDF processed successfully!",
        totalChunks: chunks.length
    };
}

// Ask a question about the uploaded PDF
export async function askPdfQuestion(question) {

    if (!vectorStore) {
        throw new Error("Please upload and process a PDF first.");
    }

    // Step 1: Retrieve relevant chunks
const relevantDocs = await vectorStore.similaritySearchWithScore(
    question,
    3
);

console.log("Retrieved documents with similarity scores:");

relevantDocs.forEach(([doc, score], index) => {
    console.log(`Result ${index + 1}: Score = ${score}`);
});

// Keep only sufficiently relevant documents
const filteredDocs = relevantDocs
    .filter(([doc, score]) => score >= 0.70)
    .map(([doc, score]) => doc);

console.log("Relevant documents:", filteredDocs.length);

// Check whether relevant information was found
if (filteredDocs.length === 0) {
    return {
        answer: "The uploaded PDF does not contain enough information to answer this question.",
        sources: []
    };
}
    // Step 2: Prepare context
const context = filteredDocs
    .map(doc => doc.pageContent)
    .join("\n\n");

    // Step 3: Create prompt
    const prompt = `
You are a document question-answering assistant.

Answer the user's question using ONLY the provided PDF context.

If the answer is not available in the context,
clearly say that the PDF does not contain enough information.

Do not invent information.

PDF Context:
${context}

User Question:
${question}

Answer:
`;

    // Step 4: Generate answer using Gemini
    const response = await model.invoke(prompt);

return {
    answer: response.content,
    sources: filteredDocs.map(doc => doc.pageContent)
};
}