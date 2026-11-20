import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { embeddings } from "../config/embeddings.js";

// Create vector store from PDF chunks
export async function createVectorStore(chunks) {

    const vectorStore = await MemoryVectorStore.fromDocuments(
        chunks,
        embeddings
    );

    return vectorStore;
}