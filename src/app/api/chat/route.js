import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getSession } from "@/server/auth/session";
import { checkRateLimit } from "@/server/rate-limit";
import { validateChatPayload } from "@/server/chat/validation";

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

export async function POST(request) {
  const requestId = randomUUID();
  const geminiApiKey = process.env.GEMINI_API_KEY;

  if (!geminiApiKey) {
    console.error(`[chat:${requestId}] Missing GEMINI_API_KEY`);
    return NextResponse.json({ error: "service_unavailable", requestId }, { status: 500 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "authentication_required", requestId }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json", requestId }, { status: 400 });
  }

  const validation = validateChatPayload(body);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error, requestId }, { status: 400 });
  }

  const rateLimit = checkRateLimit(session.userId);
  if (!rateLimit.ok) {
    return NextResponse.json(
      { error: "rate_limit_exceeded", requestId },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil(rateLimit.retryAfterMs / 1000)),
        },
      },
    );
  }

  try {
    const upstream = await fetch(`${GEMINI_ENDPOINT}?key=${geminiApiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: validation.value.messages.map((message) => ({
          role: message.role === "user" ? "user" : "model",
          parts: [{ text: message.content }],
        })),
        systemInstruction: { parts: [{ text: validation.value.systemPrompt }] },
      }),
    });

    const data = await upstream.json().catch(() => null);

    if (!upstream.ok) {
      console.error(`[chat:${requestId}] Gemini upstream error`, {
        status: upstream.status,
        statusText: upstream.statusText,
        userId: session.userId,
        details: data,
      });
      return NextResponse.json({ error: "upstream_error", requestId }, { status: 502 });
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    return NextResponse.json({ reply: text || "Prism could not generate a response.", requestId });
  } catch (error) {
    console.error(`[chat:${requestId}] Chat request failed`, {
      userId: session.userId,
      error: error instanceof Error ? error.message : "unknown_error",
    });
    return NextResponse.json({ error: "upstream_unavailable", requestId }, { status: 503 });
  }
}
