import model from "../config/gemini.js";
import { emailPrompt } from "../prompts/emailPrompt.js";

const emailChain = emailPrompt.pipe(model);

export async function generateEmail(input) {
    const response = await emailChain.invoke(input);

    return response.content;
}