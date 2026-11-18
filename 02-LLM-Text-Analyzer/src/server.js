import express from "express";
import dotenv from "dotenv";
import { analyzeText } from "./services/textAnalyzerService.js";

dotenv.config();

const app = express();

app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.json({
        message: "AI Text Analyzer API is running!"
    });
});

// Analyze text
app.post("/api/analyze", async (req, res) => {

    try {
        const { text } = req.body;

        // Validate input
        if (!text || !text.trim()) {
            return res.status(400).json({
                message: "Text is required"
            });
        }

        if (text.length > 10000) {
    return res.status(400).json({
        message: "Text cannot exceed 10000 characters"
    });
}

        // Call Gemini
        const result = await analyzeText(text);

        res.json({
            input: text,
            analysis: result
        });

    } catch (error) {

        console.error("Analysis Error:", error.message);

        res.status(500).json({
            message: "Failed to analyze text"
        });
    }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});