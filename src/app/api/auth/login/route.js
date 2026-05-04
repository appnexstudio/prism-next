import { NextResponse } from "next/server";
import { authenticateUser, validateCredentials } from "@/server/auth/users";
import { createSessionCookie } from "@/server/auth/session";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const validation = validateCredentials(body);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const result = await authenticateUser(validation.value);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 401 });
  }

  const response = NextResponse.json({
    user: {
      id: result.user.id,
      email: result.user.email,
      name: result.user.name,
    },
  });

  const sessionCookie = createSessionCookie(result.user);
  response.cookies.set(sessionCookie.name, sessionCookie.value, sessionCookie.options);
  return response;
}
