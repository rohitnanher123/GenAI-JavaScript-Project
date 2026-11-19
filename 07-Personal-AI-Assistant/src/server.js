import express from "express";
import dotenv from "dotenv";
import { chatWithMemory } from "./services/memoryService.js";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Personal AI Assistant API is running!");
});

app.post("/api/chat", async (req, res) => {
    try {
        const { sessionId, question } = req.body;

        if (!sessionId || !question) {
            return res.status(400).json({
                message: "sessionId and question are required"
            });
        }

        const answer = await chatWithMemory(sessionId, question);

        res.json({
            sessionId,
            question,
            answer
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
});

app.listen(process.env.PORT || 3006, () => {
    console.log("Server running on port 3006");
});