// Minimal auth stubs to be replaced by a real provider later
import { cookies } from "next/headers";
import crypto from "node:crypto";

export type Session = {
  userId: string | null;
};

export async function getSession(): Promise<Session> {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value ?? null;
  return { userId };
}

export async function signInMock(userId: string) {
  // In a real app use an auth provider
  (await cookies()).set("userId", userId, { httpOnly: true });
}

export async function signOutMock() {
  (await cookies()).delete("userId");
}

type UserRecord = { id: string; email: string; passwordHash: string; salt: string };
const users: UserRecord[] = [];

function hashPassword(password: string, salt: string) {
  return crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");
}

export function registerUser(email: string, password: string): UserRecord {
  const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) throw new Error("Email already registered");
  const salt = crypto.randomBytes(16).toString("hex");
  const passwordHash = hashPassword(password, salt);
  const record: UserRecord = { id: String(users.length + 1), email, passwordHash, salt };
  users.push(record);
  return record;
}

export function verifyUser(email: string, password: string): UserRecord | null {
  const record = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!record) return null;
  const hash = hashPassword(password, record.salt);
  return hash === record.passwordHash ? record : null;
}


 
