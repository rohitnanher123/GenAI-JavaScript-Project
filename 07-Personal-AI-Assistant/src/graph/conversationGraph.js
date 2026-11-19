import { StateGraph, MessagesAnnotation, MemorySaver } from "@langchain/langgraph";
import { model } from "../config/gemini.js";

// Define the AI response node
async function chatNode(state) {
    const response = await model.invoke(state.messages);

    return {
        messages: [response]
    };
}

// Create in-memory checkpoint storage
const memory = new MemorySaver();

// Build the conversation graph
const workflow = new StateGraph(MessagesAnnotation)
    .addNode("chat", chatNode)
    .addEdge("__start__", "chat")
    .addEdge("chat", "__end__");

// Compile graph with memory
export const conversationGraph = workflow.compile({
    checkpointer: memory
});