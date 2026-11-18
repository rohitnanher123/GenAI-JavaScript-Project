
import express from "express";
import dotenv from "dotenv";
import { research } from "./services/researchService.js";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "AI Research Assistant API is running"
    });
});

app.post("/api/research", async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || typeof question !== "string" || !question.trim()) {
            return res.status(400).json({
                error: "A valid research question is required"
            });
        }

        const answer = await research(question);

        res.status(200).json({
            success: true,
            question,
            answer
        });

    } catch (error) {
        console.error("Research agent error:", error);

        res.status(500).json({
            success: false,
            error: "Failed to process research question"
        });
    }
});

const PORT = process.env.PORT || 3005;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
