import express from "express";
import dotenv from "dotenv";
import { calculate } from "./services/agentService.js";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "AI Calculator Agent API is running"
    });
});

app.post("/api/calculate", async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || typeof question !== "string" || !question.trim()) {
            return res.status(400).json({
                error: "A valid question is required"
            });
        }

        const answer = await calculate(question);

        res.status(200).json({
            success: true,
            question,
            answer
        });

    } catch (error) {
        console.error("Calculator agent error:", error.message);

        res.status(500).json({
            success: false,
            error: "Failed to process calculation"
        });
    }
});

const PORT = process.env.PORT || 3004;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});