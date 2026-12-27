/**
 * Appends a single chatbot message row to SheetDB when SHEETDB_API_URL is configured.
 * Logging errors are non-fatal so they never block user replies.
 * @param {string | undefined} sheetDbUrl
 * @param {string} sessionId
 * @param {"user" | "assistant"} sender
 * @param {string} text
 * @returns {Promise<void>}
 */
async function appendToSheetDB(sheetDbUrl, sessionId, sender, text) {
  if (!sheetDbUrl) return;

  try {
    await fetch(sheetDbUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: [
          {
            sessionId,
            sender,
            text,
            timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
          },
        ],
      }),
    });
  } catch {
    // Non-fatal: SheetDB unavailability should not fail chat responses
  }
}

module.exports = { appendToSheetDB };
