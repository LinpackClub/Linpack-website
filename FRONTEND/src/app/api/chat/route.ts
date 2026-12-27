import Groq from "groq-sdk";
import { NextResponse } from "next/server";
import { processChatMessage } from "../../../../../BACKEND/src/services/chatService";

/**
 * Thin Next.js App Router adapter for POST /api/chat.
 * Forwards to BACKEND_URL when available, or executes BACKEND/src/services/chatService.ts directly.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const backendUrl = process.env.BACKEND_URL?.replace(/\/+$/, "");

    if (backendUrl) {
      try {
        const upstream = await fetch(`${backendUrl}/api/chat`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(req.headers.get("x-forwarded-for")
              ? { "x-forwarded-for": req.headers.get("x-forwarded-for") as string }
              : {}),
          },
          body: JSON.stringify(body),
        });
        const data = await upstream.json();
        return NextResponse.json(data, { status: upstream.status });
      } catch {
        // Standalone BACKEND server is not running; fall through to in-process BACKEND service
      }
    }

    const apiKey = process.env.GROQ_API_KEY;
    const sheetDbUrl = process.env.SHEETDB_API_URL;
    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "global-client";

    const result = await processChatMessage({
      apiKey,
      sheetDbUrl,
      clientIp,
      body,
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

    return NextResponse.json(result.payload, {
      status: result.status,
      headers: result.headers,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to process chat request. Please try again shortly." },
      { status: 500 }
    );
  }
}
