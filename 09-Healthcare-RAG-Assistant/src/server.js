
import "dotenv/config";
import express from "express";

import ragRoutes from "./routes/ragRoutes.js";
import { initializeRag } from "./services/ragService.js";

const app = express();

app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.json({
        message: "Healthcare RAG Assistant is running!"
    });
});

// RAG API
app.use("/api/rag", ragRoutes);

// Initialize knowledge base before starting server
const PORT = process.env.PORT || 3008;

async function startServer() {
    try {
        await initializeRag();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to initialize RAG:", error);
        process.exit(1);
    }
}

startServer();
