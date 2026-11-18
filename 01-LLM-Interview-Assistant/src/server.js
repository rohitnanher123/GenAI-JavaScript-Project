
import express from "express";
import dotenv from "dotenv";
import { generateInterviewAnswer } from "./services/aiService.js";
import { getHistory, saveExchange } from "./memory/chatMemory.js";

dotenv.config();

const app = express();

app.use(express.json());

// Health check API
app.get("/", (req, res) => {
    res.json({
        message: "AI Interview Assistant API is running!"
    });
});

// AI Interview API
app.post("/api/interview", async (req, res) => {
    try {
        const { sessionId, question } = req.body;

        if (!sessionId || !question) {
            return res.status(400).json({
                message: "sessionId and question are required"
            });
        }

        // Get previous conversation
        const history = getHistory(sessionId);

        // Generate answer using conversation history
        const answer = await generateInterviewAnswer(
            question,
            history
        );

        // Save current question and answer
        saveExchange(sessionId, question, answer);

        res.json({
            sessionId,
            question,
            answer
        });

    } catch (error) {
        console.error("AI Error:", error.message);

        res.status(500).json({
            message: "Failed to generate AI answer"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
