import model from "../config/gemini.js";
import { summaryPrompt } from "../prompts/summaryPrompt.js";

const summaryChain = summaryPrompt.pipe(model);

export async function generateSummary(input) {
    const response = await summaryChain.invoke(input);

    return response.content;
}