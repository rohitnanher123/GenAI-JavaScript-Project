import "dotenv/config";
import express from "express";

import pdfRoutes from "./routes/pdfRoutes.js";

const app = express();

app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.json({
        message: "PDF Question Answering API is running!"
    });
});

// PDF APIs
app.use("/api/pdf", pdfRoutes);

const PORT = process.env.PORT || 3010;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});