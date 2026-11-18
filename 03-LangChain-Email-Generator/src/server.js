import express from "express";
import dotenv from "dotenv";
import { generateEmail } from "./services/emailService.js";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "LangChain Email Generator API is running"
    });
});

app.post("/api/email/generate", async (req, res) => {
    try {
        const { recipient, purpose, tone, keyPoints } = req.body;

        if (!recipient || !purpose || !tone || !keyPoints) {
            return res.status(400).json({
                error: "All fields are required: recipient, purpose, tone, keyPoints"
            });
        }

        const email = await generateEmail({
            recipient,
            purpose,
            tone,
            keyPoints
        });

        res.status(200).json({
            success: true,
            email
        });

    } catch (error) {
        console.error("Email generation error:", error.message);

        res.status(500).json({
            success: false,
            error: "Failed to generate email"
        });
    }
});

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});