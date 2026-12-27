import { LINPACK_KNOWLEDGE_BASE } from "../config/knowledgeBase";
import { checkRateLimit } from "../middleware/rateLimiter";
import { appendToSheetDB } from "./sheetLogger";

export interface ChatHistoryItem {
  role: "user" | "assistant";
  content: string;
}

export interface ChatMessageParam {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ChatServiceInput {
  apiKey: string | undefined;
  sheetDbUrl: string | undefined;
  clientIp: string;
  body: unknown;
  generateCompletion: (messages: ChatMessageParam[]) => Promise<string | null | undefined>;
}

export interface ChatServiceResult {
  status: number;
  payload: Record<string, unknown>;
  headers?: Record<string, string>;
}

/**
 * Core chatbot request handler shared by the Express backend and Next.js API route.
 */
export async function processChatMessage(input: ChatServiceInput): Promise<ChatServiceResult> {
  if (!input.apiKey) {
    return {
      status: 503,
      payload: { error: "Chatbot service is not configured (missing GROQ_API_KEY)." },
    };
  }

  const { isLimited, remaining } = checkRateLimit(input.clientIp);
  if (isLimited) {
    return {
      status: 429,
      payload: { error: "Rate limit exceeded. Please wait a minute before sending another message." },
      headers: { "X-RateLimit-Remaining": "0" },
    };
  }

  const rawBody =
    typeof input.body === "object" && input.body !== null
      ? (input.body as Record<string, unknown>)
      : {};

  const message = typeof rawBody.message === "string" ? rawBody.message.trim() : "";
  const sessionId =
    typeof rawBody.sessionId === "string" && rawBody.sessionId.trim()
      ? rawBody.sessionId.trim()
      : `sess_${Date.now()}`;
  const rawHistory = Array.isArray(rawBody.history) ? rawBody.history : [];

  if (!message) {
    return {
      status: 400,
      payload: { error: "Message is required and cannot be empty." },
    };
  }

  const sanitizedHistory: ChatHistoryItem[] = rawHistory
    .filter(
      (item: unknown): item is ChatHistoryItem =>
        typeof item === "object" &&
        item !== null &&
        ((item as ChatHistoryItem).role === "user" ||
          (item as ChatHistoryItem).role === "assistant") &&
        typeof (item as ChatHistoryItem).content === "string" &&
        (item as ChatHistoryItem).content.trim().length > 0
    )
    .slice(-6)
    .map((item) => ({
      role: item.role,
      content: item.content.trim(),
    }));

  await appendToSheetDB(input.sheetDbUrl, sessionId, "user", message);

  const messages: ChatMessageParam[] = [
    { role: "system", content: LINPACK_KNOWLEDGE_BASE },
    ...sanitizedHistory,
    { role: "user", content: message },
  ];

  const rawReply = await input.generateCompletion(messages);
  const reply = rawReply?.trim() || "I'm sorry, I couldn't generate a response right now.";

  await appendToSheetDB(input.sheetDbUrl, sessionId, "assistant", reply);

  return {
    status: 200,
    payload: {
      sessionId,
      reply,
      timestamp: new Date().toISOString(),
    },
    headers: {
      "X-RateLimit-Remaining": remaining.toString(),
    },
  };
}
