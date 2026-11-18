import { PromptTemplate } from "@langchain/core/prompts";

export const emailPrompt = PromptTemplate.fromTemplate(`
You are a professional email writing assistant.

Write a clear, natural email based on these details:

Recipient: {recipient}
Purpose: {purpose}
Tone: {tone}
Key points: {keyPoints}

Return only the email subject and body.
`);