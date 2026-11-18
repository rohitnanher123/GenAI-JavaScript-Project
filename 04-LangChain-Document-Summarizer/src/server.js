import express from "express";
import dotenv from "dotenv";
import { generateSummary } from "./services/summaryService.js";

dotenv.config();

const app = express();

app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => {
    res.json({
        message: "LangChain Document Summarizer API is running"
    });
});

app.post("/api/summarize", async (req, res) => {
    try {
        const { document, summaryType } = req.body;

        if (!document || !summaryType) {
            return res.status(400).json({
                error: "Document and summaryType are required"
            });
        }

        const allowedTypes = ["Short", "Detailed"];

        if (!allowedTypes.includes(summaryType)) {
            return res.status(400).json({
                error: "summaryType must be Short or Detailed"
            });
        }

        const summary = await generateSummary({
            document,
            summaryType
        });

        res.status(200).json({
            success: true,
            summaryType,
            summary
        });

    } catch (error) {
        console.error("Summarization error:", error.message);

        res.status(500).json({
            success: false,
            error: "Failed to generate summary"
        });
    }
});

const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});