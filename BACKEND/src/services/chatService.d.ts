export interface ChatMessageParam {
  role: 'system' | 'user' | 'assistant';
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

export function processChatMessage(input: ChatServiceInput): Promise<ChatServiceResult>;
