import express from "express";
import chatRoutes from "./routes/chatRoutes.js";

const app = express();

app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.json({
        message: "MCP AI Client is running."
    });
});

// Chat API
app.use("/api/chat", chatRoutes);

const PORT = process.env.PORT || 3020;

app.listen(PORT, () => {
    console.log(`MCP AI Client running on port ${PORT}`);
});