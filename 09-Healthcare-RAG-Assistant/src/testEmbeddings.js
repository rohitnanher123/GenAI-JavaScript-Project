
import { embeddings } from "./config/embeddings.js";

const text = "Common symptoms of diabetes include increased thirst and frequent urination.";

// Convert text into an embedding vector
const vector = await embeddings.embedQuery(text);

console.log("Embedding generated successfully!");
console.log("Vector dimensions:", vector.length);
console.log("First 5 values:", vector.slice(0, 5));
