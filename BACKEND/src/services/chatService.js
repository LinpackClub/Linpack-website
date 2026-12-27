const { LINPACK_KNOWLEDGE_BASE } = require('../config/knowledgeBase');
const { checkRateLimit } = require('../middleware/rateLimiter');
const { appendToSheetDB } = require('./sheetLogger');

/**
 * Core chatbot request handler shared by the Express backend and Next.js API route.
 */
async function processChatMessage(input) {
  if (!input.apiKey) {
    return {
      status: 503,
      payload: { error: 'Chatbot service is not configured (missing GROQ_API_KEY).' },
    };
  }

  const { isLimited, remaining } = checkRateLimit(input.clientIp);
  if (isLimited) {
    return {
      status: 429,
      payload: { error: 'Rate limit exceeded. Please wait a minute before sending another message.' },
      headers: { 'X-RateLimit-Remaining': '0' },
    };
  }

  const rawBody = typeof input.body === 'object' && input.body !== null ? input.body : {};
  const message = typeof rawBody.message === 'string' ? rawBody.message.trim() : '';
  const sessionId =
    typeof rawBody.sessionId === 'string' && rawBody.sessionId.trim()
      ? rawBody.sessionId.trim()
      : `sess_${Date.now()}`;
  const rawHistory = Array.isArray(rawBody.history) ? rawBody.history : [];

  if (!message) {
    return {
      status: 400,
      payload: { error: 'Message is required and cannot be empty.' },
    };
  }

  const sanitizedHistory = rawHistory
    .filter(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0
    )
    .slice(-6)
    .map((item) => ({
      role: item.role,
      content: item.content.trim(),
    }));

  await appendToSheetDB(input.sheetDbUrl, sessionId, 'user', message);

  const messages = [
    { role: 'system', content: LINPACK_KNOWLEDGE_BASE },
    ...sanitizedHistory,
    { role: 'user', content: message },
  ];

  const rawReply = await input.generateCompletion(messages);
  const reply = (rawReply && rawReply.trim()) || "I'm sorry, I couldn't generate a response right now.";

  await appendToSheetDB(input.sheetDbUrl, sessionId, 'assistant', reply);

  return {
    status: 200,
    payload: {
      sessionId,
      reply,
      timestamp: new Date().toISOString(),
    },
    headers: {
      'X-RateLimit-Remaining': remaining.toString(),
    },
  };
}

module.exports = { processChatMessage };
