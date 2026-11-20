
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { embeddings } from "../config/embeddings.js";

// Create vector store from document chunks
export async function createVectorStore(chunks) {
    const vectorStore = await MemoryVectorStore.fromDocuments(
        chunks,
        embeddings
    );

    return vectorStore;
}
