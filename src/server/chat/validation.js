const MAX_MESSAGES = 20;
const MAX_CONTENT_LENGTH = 4000;
const MAX_SYSTEM_PROMPT_LENGTH = 2000;

export function validateChatPayload(payload) {
  const messages = payload?.messages;
  const systemPrompt = payload?.systemPrompt ?? "";

  if (!Array.isArray(messages) || messages.length === 0) {
    return { ok: false, error: "messages_required" };
  }

  if (messages.length > MAX_MESSAGES) {
    return { ok: false, error: "too_many_messages" };
  }

  for (const message of messages) {
    if (!message || (message.role !== "user" && message.role !== "assistant")) {
      return { ok: false, error: "invalid_message_role" };
    }

    if (typeof message.content !== "string") {
      return { ok: false, error: "invalid_message_content" };
    }

    const trimmed = message.content.trim();
    if (!trimmed || trimmed.length > MAX_CONTENT_LENGTH) {
      return { ok: false, error: "invalid_message_content" };
    }
  }

  if (typeof systemPrompt !== "string" || systemPrompt.length > MAX_SYSTEM_PROMPT_LENGTH) {
    return { ok: false, error: "invalid_system_prompt" };
  }

  return {
    ok: true,
    value: {
      messages: messages.map((message) => ({
        role: message.role,
        content: message.content.trim(),
      })),
      systemPrompt,
    },
  };
}
