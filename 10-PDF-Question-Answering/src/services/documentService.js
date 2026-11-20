import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

// Convert extracted PDF text into a LangChain document
export async function splitPdfText(text) {

    const document = new Document({
        pageContent: text,
        metadata: {
            source: "uploaded-pdf"
        }
    });

    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 500,
        chunkOverlap: 50
    });

    const chunks = await splitter.splitDocuments([document]);

    return chunks;
}