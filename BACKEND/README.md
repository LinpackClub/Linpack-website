# LINPACK CLUB BACKEND

Backend application and API services for the LINPACK Club website.

## Chatbot Backend Structure

```text
BACKEND/
├── .env.example                    # Required environment variable keys
├── package.json
├── tsconfig.json
└── src/
    ├── index.ts                    # Express server entrypoint (/health, /api/chat)
    ├── config/
    │   └── knowledgeBase.ts        # Club context & strict assistant instructions
    ├── middleware/
    │   └── rateLimiter.ts          # Sliding-window IP rate limiter (10 req/min)
    ├── routes/
    │   └── chat.ts                 # Express POST /api/chat route
    └── services/
        ├── chatService.ts          # Core Groq + validation + logging handler
        └── sheetLogger.ts          # SheetDB logging helper
```

## Local Setup

1. Copy `.env.example` to `.env` and fill in `GROQ_API_KEY` (and optionally `SHEETDB_API_URL`):
   ```bash
   cp .env.example .env
   ```
2. Install dependencies and start the backend server:
   ```bash
   npm install
   npm run dev
   ```
   The API listens on `http://localhost:5000` (`POST /api/chat`, `GET /health`).
