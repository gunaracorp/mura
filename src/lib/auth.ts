import { cookies } from "next/headers";
import { db } from "./db";

const COOKIE_NAME = "mura_admin_session";

// Very lightweight session token (base64 of username + timestamp + secret).
// Adequate for a single-admin CMS in this context.
const SECRET = "mura-nusantara-secret-2024";

function makeToken(username: string): string {
  const payload = `${username}:${Date.now()}`;
  return Buffer.from(`${payload}.${SECRET}`).toString("base64");
}

export async function login(username: string, password: string): Promise<boolean> {
  const user = await db.adminUser.findUnique({ where: { username } });
  if (!user) return false;
  if (user.password !== password) return false;
  const token = makeToken(username);
  const c = await cookies();
  c.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
  return true;
}

export async function logout(): Promise<void> {
  const c = await cookies();
  c.delete(COOKIE_NAME);
}

export async function isAuthenticated(): Promise<boolean> {
  const c = await cookies();
  const token = c.get(COOKIE_NAME)?.value;
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    return decoded.endsWith(`.${SECRET}`);
  } catch {
    return false;
  }
}
