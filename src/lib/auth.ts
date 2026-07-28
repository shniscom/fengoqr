import { db } from "./db";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";

const SESSION_DAYS = 30;
const RESET_TOKEN_MINUTES = 60;

export function verifyAdminPassword(username: string, password: string): boolean {
  const row = db
    .prepare("SELECT password_hash FROM admin_user WHERE username = ?")
    .get(username) as unknown as { password_hash: string } | undefined;
  if (!row) return false;
  return bcrypt.compareSync(password, row.password_hash);
}

export function changeAdminPassword(username: string, newPassword: string): void {
  const hash = bcrypt.hashSync(newPassword, 10);
  db.prepare("UPDATE admin_user SET password_hash = ? WHERE username = ?").run(
    hash,
    username
  );
}

export function createSession(): { token: string; expiresAt: Date } {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  db.prepare("INSERT INTO sessions (token, expires_at) VALUES (?, ?)").run(
    token,
    expiresAt.toISOString()
  );
  return { token, expiresAt };
}

export function isSessionValid(token: string | undefined | null): boolean {
  if (!token) return false;
  const row = db
    .prepare("SELECT expires_at FROM sessions WHERE token = ?")
    .get(token) as unknown as { expires_at: string } | undefined;
  if (!row) return false;
  return new Date(row.expires_at).getTime() > Date.now();
}

export function deleteSession(token: string): void {
  db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
}

export function createPasswordResetToken(): { token: string; expiresAt: Date } {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + RESET_TOKEN_MINUTES * 60 * 1000);
  db.prepare(
    "INSERT INTO password_reset_tokens (token, expires_at) VALUES (?, ?)"
  ).run(token, expiresAt.toISOString());
  return { token, expiresAt };
}

export function validateResetToken(token: string): boolean {
  const row = db
    .prepare(
      "SELECT expires_at, used FROM password_reset_tokens WHERE token = ?"
    )
    .get(token) as unknown as { expires_at: string; used: number } | undefined;
  if (!row) return false;
  if (row.used) return false;
  return new Date(row.expires_at).getTime() > Date.now();
}

export function consumeResetToken(token: string): void {
  db.prepare("UPDATE password_reset_tokens SET used = 1 WHERE token = ?").run(
    token
  );
}
