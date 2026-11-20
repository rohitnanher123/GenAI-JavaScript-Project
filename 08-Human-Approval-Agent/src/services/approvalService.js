import { Command } from "@langchain/langgraph";
import { approvalGraph } from "../graph/approvalGraph.js";

// Start the approval workflow
export async function startApproval(request, threadId) {
    const result = await approvalGraph.invoke(
        { request },
        {
            configurable: {
                thread_id: threadId
            }
        }
    );

    return result;
}

// Resume workflow after human decision
export async function resumeApproval(threadId, approved) {
    const result = await approvalGraph.invoke(
        new Command({
            resume: { approved }
        }),
        {
            configurable: {
                thread_id: threadId
            }
        }
    );

    return result;
}