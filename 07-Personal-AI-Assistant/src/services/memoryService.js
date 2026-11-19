import { conversationGraph } from "../graph/conversationGraph.js";

export async function chatWithMemory(sessionId, question) {
    const response = await conversationGraph.invoke(
        {
            messages: [
                {
                    role: "user",
                    content: question
                }
            ]
        },
        {
            configurable: {
                thread_id: sessionId
            }
        }
    );

    return response.messages.at(-1).content;
}