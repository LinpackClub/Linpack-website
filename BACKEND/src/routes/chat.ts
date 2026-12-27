import { Router, type Request, type Response } from "express";
import Groq from "groq-sdk";
import { processChatMessage } from "../services/chatService";

export const chatRouter = Router();

chatRouter.post("/chat", async (req: Request, res: Response) => {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    const sheetDbUrl = process.env.SHEETDB_API_URL;
    const forwarded = req.headers["x-forwarded-for"];
    const clientIp =
      (typeof forwarded === "string" ? forwarded.split(",")[0]?.trim() : undefined) ||
      req.ip ||
      "global-client";

    const result = await processChatMessage({
      apiKey,
      sheetDbUrl,
      clientIp,
      body: req.body,
      generateCompletion: async (messages) => {
        const groq = new Groq({ apiKey });
        const completion = await groq.chat.completions.create({
          messages,
          model: "openai/gpt-oss-120b",
          temperature: 0.3,
          max_tokens: 2048,
        });
        return completion.choices[0]?.message?.content;
      },
    });

    if (result.headers) {
      for (const [key, value] of Object.entries(result.headers)) {
        res.setHeader(key, value);
      }
    }

    res.status(result.status).json(result.payload);
  } catch {
    res.status(500).json({ error: "Failed to process chat request. Please try again shortly." });
  }
});
