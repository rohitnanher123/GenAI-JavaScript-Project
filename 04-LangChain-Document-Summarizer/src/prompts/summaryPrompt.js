import { PromptTemplate } from "@langchain/core/prompts";

export const summaryPrompt = PromptTemplate.fromTemplate(`
You are an expert document summarization assistant.

Analyze the following document and generate a summary.

Summary Type: {summaryType}

Document:
{document}

Follow these instructions:
1. Provide an accurate summary based only on the document.
2. Highlight the most important information.
3. Avoid repeating the same points.
4. Use clear and simple language.
5. Do not invent information that is not present in the document.

Generate the summary according to the requested summary type.
`);