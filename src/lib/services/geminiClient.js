import { SYSTEM_PROMPT } from "@/lib/constants/prompts";

const REQUEST_TIMEOUT_MS = 12000;

export async function requestPrismReply(history) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        messages: history,
        systemPrompt: SYSTEM_PROMPT,
      }),
    });

    if (!response.ok) {
      let errorCode = `proxy_http_${response.status}`;
      try {
        const errorBody = await response.json();
        errorCode = errorBody?.error || errorCode;
      } catch {
        // Ignore JSON parse errors and fall back to HTTP status.
      }

      const error = new Error(errorCode);
      error.code = errorCode;
      throw error;
    }

    const data = await response.json();
    return data.reply || "Prism could not generate a response.";
  } finally {
    clearTimeout(timeoutId);
  }
}
