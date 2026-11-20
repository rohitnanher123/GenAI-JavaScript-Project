
import {
    loadHealthcareDocument,
    splitHealthcareDocument
} from "./services/documentService.js";

// Load document
const documents = await loadHealthcareDocument();

console.log("Documents loaded:", documents.length);

// Split document
const chunks = await splitHealthcareDocument(documents);

console.log("Total chunks:", chunks.length);

// Display first chunk
console.log("\nFirst chunk:");
console.log(chunks[3].pageContent);
