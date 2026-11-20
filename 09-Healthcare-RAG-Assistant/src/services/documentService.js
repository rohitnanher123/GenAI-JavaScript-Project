
import { TextLoader } from "@langchain/classic/document_loaders/fs/text";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import path from "node:path";

// Load healthcare document
export async function loadHealthcareDocument() {
    const filePath = path.resolve(
        process.cwd(),
        "data",
        "healthcare-guide.txt"
    );

    const loader = new TextLoader(filePath);

    const documents = await loader.load();

    return documents;
}

// Split document into smaller chunks
export async function splitHealthcareDocument(documents) {
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 500,
        chunkOverlap: 50
    });

    const chunks = await splitter.splitDocuments(documents);

    return chunks;
}
