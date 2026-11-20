import fs from "node:fs/promises";
import pdf from "pdf-parse/lib/pdf-parse.js";

// Extract text from uploaded PDF
export async function extractPdfText(filePath) {
    const pdfBuffer = await fs.readFile(filePath);

    const pdfData = await pdf(pdfBuffer);

    if (!pdfData.text.trim()) {
        throw new Error("No readable text found in the PDF.");
    }

    return pdfData.text;
}