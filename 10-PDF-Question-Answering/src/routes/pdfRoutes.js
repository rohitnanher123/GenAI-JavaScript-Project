import express from "express";
import multer from "multer";
import path from "node:path";

import {
    processPdf,
    askPdfQuestion
} from "../services/ragService.js";

const router = express.Router();

// Configure PDF upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${path.basename(file.originalname)}`);
    }
});

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (path.extname(file.originalname).toLowerCase() !== ".pdf") {
            return cb(new Error("Only PDF files are allowed."));
        }

        cb(null, true);
    }
});

// Upload and process PDF
router.post("/upload", upload.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                error: "Please upload a PDF file."
            });
        }

        const result = await processPdf(req.file.path);

        res.json(result);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Ask question about uploaded PDF
router.post("/ask", async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                error: "Question is required."
            });
        }

        const result = await askPdfQuestion(question);

        res.json(result);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

export default router;