import { mkdir, readFile, writeFile } from "node:fs/promises";
import { randomUUID, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import path from "node:path";

const scrypt = promisify(scryptCallback);
const DATA_DIR = path.join(process.cwd(), ".data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

async function ensureStore() {
  await mkdir(DATA_DIR, { recursive: true });
  try {
    await readFile(USERS_FILE, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      await writeFile(USERS_FILE, "[]\n", "utf8");
      return;
    }
    throw error;
  }
}

async function readUsers() {
  await ensureStore();
  const raw = await readFile(USERS_FILE, "utf8");
  const data = JSON.parse(raw);
  return Array.isArray(data) ? data : [];
}

async function writeUsers(users) {
  await ensureStore();
  await writeFile(USERS_FILE, `${JSON.stringify(users, null, 2)}\n`, "utf8");
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export async function hashPassword(password) {
  const salt = randomUUID();
  const derived = await scrypt(password, salt, 64);
  return `${salt}:${Buffer.from(derived).toString("hex")}`;
}

export async function verifyPassword(password, passwordHash) {
  const [salt, storedHash] = String(passwordHash || "").split(":");
  if (!salt || !storedHash) {
    return false;
  }

  const derived = await scrypt(password, salt, 64);
  const storedBuffer = Buffer.from(storedHash, "hex");
  if (storedBuffer.length !== derived.length) {
    return false;
  }

  return timingSafeEqual(storedBuffer, derived);
}

export function validateCredentials(payload) {
  const email = normalizeEmail(payload?.email);
  const password = String(payload?.password || "");
  const name = String(payload?.name || "").trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "valid_email_required" };
  }

  if (password.length < 10 || password.length > 128) {
    return { ok: false, error: "password_length_invalid" };
  }

  if (payload?.name !== undefined && (name.length < 2 || name.length > 80)) {
    return { ok: false, error: "name_length_invalid" };
  }

  return { ok: true, value: { email, password, name } };
}

export async function createUser({ email, password, name }) {
  const users = await readUsers();
  if (users.some((user) => user.email === email)) {
    return { ok: false, error: "email_already_exists" };
  }

  const user = {
    id: randomUUID(),
    email,
    name: name || email.split("@")[0],
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  await writeUsers(users);
  return { ok: true, user };
}

export async function authenticateUser({ email, password }) {
  const users = await readUsers();
  const user = users.find((candidate) => candidate.email === email);
  if (!user) {
    return { ok: false, error: "invalid_credentials" };
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return { ok: false, error: "invalid_credentials" };
  }

  return { ok: true, user };
}
