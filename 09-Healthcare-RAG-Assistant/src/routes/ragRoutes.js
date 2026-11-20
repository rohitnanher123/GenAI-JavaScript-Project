
import express from "express";
import { askHealthcareQuestion } from "../services/ragService.js";

const router = express.Router();

router.post("/ask", async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                error: "Question is required."
            });
        }

        const result = await askHealthcareQuestion(question);

        res.json(result);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

export default router;
