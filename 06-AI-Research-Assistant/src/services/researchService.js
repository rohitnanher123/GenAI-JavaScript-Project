
import { createAgent } from "langchain";
import model from "../config/gemini.js";
import { searchTool } from "../tools/searchTool.js";

const researchAgent = createAgent({
    model,
    tools: [searchTool],
    systemPrompt: `
        You are an intelligent AI research assistant.

        Understand the user's research question.
        Use the Tavily search tool to find relevant and up-to-date information.
        Analyze the search results carefully.
        Provide a clear and concise answer based on the search results.
        Include source URLs whenever available.
        Do not invent facts or sources.
        If search results are insufficient, clearly mention that.
    `
});

export async function research(question) {
    const result = await researchAgent.invoke({
        messages: [
            {
                role: "user",
                content: question
            }
        ]
    });

    return result.messages.at(-1).content;
}
