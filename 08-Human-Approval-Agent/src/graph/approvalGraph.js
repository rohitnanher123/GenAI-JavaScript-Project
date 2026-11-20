import {
    Annotation,
    StateGraph,
    START,
    END,
    MemorySaver,
    interrupt
} from "@langchain/langgraph";

import { model } from "../config/gemini.js";

// Define workflow state
const ApprovalState = Annotation.Root({
    request: Annotation(),
    draft: Annotation(),
    approved: Annotation(),
    result: Annotation()
});

// Step 1: Generate an email draft
async function generateDraft(state) {
    const response = await model.invoke(
        `Create a professional email draft for this request: ${state.request}`
    );

    return {
        draft: response.content
    };
}

// Step 2: Pause and ask for human approval
async function humanApproval(state) {
    const decision = interrupt({
        message: "Please review this email before sending.",
        draft: state.draft
    });

    return {
        approved: decision.approved
    };
}

// Step 3: Simulate sending the email
async function sendEmail(state) {
    return {
        result: "Email approved and sent successfully!"
    };
}

// Step 4: Handle rejection
async function rejectEmail(state) {
    return {
        result: "Email rejected by human reviewer."
    };
}

// Build workflow
const workflow = new StateGraph(ApprovalState)
    .addNode("generateDraft", generateDraft)
    .addNode("humanApproval", humanApproval)
    .addNode("sendEmail", sendEmail)
    .addNode("rejectEmail", rejectEmail)

    .addEdge(START, "generateDraft")
    .addEdge("generateDraft", "humanApproval")

    .addConditionalEdges(
        "humanApproval",
        (state) => state.approved ? "sendEmail" : "rejectEmail",
        {
            sendEmail: "sendEmail",
            rejectEmail: "rejectEmail"
        }
    )

    .addEdge("sendEmail", END)
    .addEdge("rejectEmail", END);

// Enable checkpoint memory
const memory = new MemorySaver();

export const approvalGraph = workflow.compile({
    checkpointer: memory
});