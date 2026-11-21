import { Router } from "express";
import { processUserMessage } from "../services/aiService.js";

const router = Router();

router.post("/", async (req, res) => {

    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                error: "Message is required."
            });
        }

        const answer = await processUserMessage(message);

        res.json({
            success: true,
            answer
        });

    } catch (error) {
        console.error("Chat error:", error);

        res.status(500).json({
            success: false,
            error: "Failed to process your message."
        });
    }
});

export default router;