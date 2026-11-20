import {
    loadHealthcareDocument,
    splitHealthcareDocument
} from "./services/documentService.js";

import { createVectorStore } from "./services/vectorStoreService.js";

// Step 1: Load document
const documents = await loadHealthcareDocument();

// Step 2: Split into chunks
const chunks = await splitHealthcareDocument(documents);

// Step 3: Create vector store
const vectorStore = await createVectorStore(chunks);

console.log("Vector store created successfully!");

// Step 4: Search relevant chunks
const results = await vectorStore.similaritySearch(
    "What are the common symptoms of diabetes?",
    2
);

console.log("\nRelevant search results:");

results.forEach((doc, index) => {
    console.log(`\nResult ${index + 1}:`);
    console.log(doc.pageContent);
});
