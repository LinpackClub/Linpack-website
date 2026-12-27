import "dotenv/config";
import cors from "cors";
import express from "express";
import { chatRouter } from "./routes/chat";

const app = express();
const port = Number(process.env.PORT) || 5000;
const allowedOrigin = process.env.ALLOWED_ORIGIN || "http://localhost:3000";

app.use(
  cors({
    origin: allowedOrigin.split(",").map((origin) => origin.trim()),
    methods: ["GET", "POST", "OPTIONS"],
    exposedHeaders: ["X-RateLimit-Remaining"],
  })
);
app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "linpack-club-backend",
    endpoints: {
      health: "GET /health",
      chat: "POST /api/chat",
    },
  });
});

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "linpack-club-backend" });
});

app.use("/api", chatRouter);

app.listen(port, () => {
  console.info(`LINPACK backend listening on http://localhost:${port}`);
});
