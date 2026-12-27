const Groq = require('groq-sdk');
const config = require('../config/env');
const { processChatMessage } = require('../services/chatService');

async function postChat(req, res) {
  try {
    const apiKey = config.groqApiKey;
    const sheetDbUrl = config.sheetDbUrl;
    const forwarded = req.headers['x-forwarded-for'];
    const clientIp =
      (typeof forwarded === 'string' ? forwarded.split(',')[0]?.trim() : undefined) ||
      req.ip ||
      'global-client';

    const result = await processChatMessage({
      apiKey,
      sheetDbUrl,
      clientIp,
      body: req.body,
      generateCompletion: async (messages) => {
        const groq = new Groq({ apiKey });
        const completion = await groq.chat.completions.create({
          messages,
          model: 'openai/gpt-oss-120b',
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

    return res.status(result.status).json(result.payload);
  } catch {
    return res
      .status(500)
      .json({ error: 'Failed to process chat request. Please try again shortly.' });
  }
}

module.exports = { postChat };
