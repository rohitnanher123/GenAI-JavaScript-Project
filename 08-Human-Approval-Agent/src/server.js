import "dotenv/config";
import express from "express";
import {
    startApproval,
    resumeApproval
} from "./services/approvalService.js";

const app = express();

app.use(express.json());

// Start approval workflow
app.post("/api/approval/start", async (req, res) => {
    try {
        const { request, threadId } = req.body;

        if (!request || !threadId) {
            return res.status(400).json({
                error: "request and threadId are required"
            });
        }

        const result = await startApproval(request, threadId);

        res.json({
            threadId,
            status: result.__interrupt__?.length
                ? "awaiting_approval"
                : "completed",
            draft: result.draft,
            approvalRequest: result.__interrupt__?.[0]?.value
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Submit human approval decision
app.post("/api/approval/respond", async (req, res) => {
    try {
        const { threadId, approved } = req.body;

        if (!threadId || typeof approved !== "boolean") {
            return res.status(400).json({
                error: "threadId and a boolean approved value are required"
            });
        }

        const result = await resumeApproval(threadId, approved);

        res.json({
            threadId,
            status: approved ? "approved" : "rejected",
            result: result.result
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

const PORT = process.env.PORT || 3007;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
