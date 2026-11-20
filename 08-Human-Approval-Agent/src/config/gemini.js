import "dotenv/config";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export const model = new ChatGoogleGenerativeAI({
    model:"gemini-3.5-flash-lite",
    temperature: 0.7,
    apiKey: process.env.GEMINI_API_KEY
});