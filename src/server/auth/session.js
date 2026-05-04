import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE_NAME = "prism_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must be set to at least 32 characters.");
  }
  return secret;
}

function signValue(value) {
  return createHmac("sha256", getAuthSecret()).update(value).digest("base64url");
}

function encodeSession(payload) {
  const value = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = signValue(value);
  return `${value}.${signature}`;
}

function decodeSession(cookieValue) {
  if (!cookieValue) return null;

  const [value, signature] = cookieValue.split(".");
  if (!value || !signature) return null;

  const expected = signValue(value);
  const receivedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (receivedBuffer.length !== expectedBuffer.length) {
    return null;
  }

  if (!timingSafeEqual(receivedBuffer, expectedBuffer)) {
    return null;
  }

  const payload = JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
  if (!payload?.userId || !payload?.email || !payload?.expiresAt) {
    return null;
  }

  if (payload.expiresAt < Date.now()) {
    return null;
  }

  return payload;
}

export function buildSession(user) {
  return {
    userId: user.id,
    email: user.email,
    name: user.name,
    expiresAt: Date.now() + SESSION_TTL_MS,
  };
}

export function createSessionCookie(user) {
  return {
    name: SESSION_COOKIE_NAME,
    value: encodeSession(buildSession(user)),
    options: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_TTL_MS / 1000,
    },
  };
}

export function clearSessionCookie() {
  return {
    name: SESSION_COOKIE_NAME,
    value: "",
    options: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 0,
    },
  };
}

export async function getSession() {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return decodeSession(cookieValue);
}
