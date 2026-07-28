"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  verifyAdminPassword,
  createSession,
  deleteSession,
  createPasswordResetToken,
  validateResetToken,
  consumeResetToken,
  changeAdminPassword,
} from "@/lib/auth";
import { sendPasswordResetEmail } from "@/lib/mailer";
import {
  createCard,
  activateCard,
  deleteCard,
  type CardType,
} from "@/lib/cards";
import { getSessionToken, isAuthenticated, SESSION_COOKIE } from "@/lib/session";

const ADMIN_USERNAME = "admin";

export async function loginAction(formData: FormData) {
  const password = String(formData.get("password") || "");

  if (!verifyAdminPassword(ADMIN_USERNAME, password)) {
    redirect("/admin/login?error=1");
  }

  const { token, expiresAt } = createSession();
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
  redirect("/admin");
}

export async function logoutAction() {
  const token = await getSessionToken();
  if (token) deleteSession(token);
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/admin/login");
}

export async function forgotPasswordAction() {
  const { token } = createPasswordResetToken();
  try {
    await sendPasswordResetEmail(token);
  } catch (e) {
    console.error("Şifre sıfırlama e-postası gönderilemedi:", e);
    redirect("/admin/forgot-password?error=1");
  }
  redirect("/admin/forgot-password?sent=1");
}

export async function resetPasswordAction(formData: FormData) {
  const token = String(formData.get("token") || "");
  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");

  if (!validateResetToken(token)) {
    redirect(`/admin/reset-password/${token}?error=invalid`);
  }
  if (password.length < 6) {
    redirect(`/admin/reset-password/${token}?error=short`);
  }
  if (password !== confirm) {
    redirect(`/admin/reset-password/${token}?error=mismatch`);
  }

  changeAdminPassword(ADMIN_USERNAME, password);
  consumeResetToken(token);
  redirect("/admin/login?reset=1");
}

export async function createCardAction(formData: FormData) {
  if (!(await isAuthenticated())) redirect("/admin/login");

  const type = String(formData.get("type") || "") as CardType;
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim() || null;
  const link_url = String(formData.get("link_url") || "").trim() || null;
  const code = String(formData.get("code") || "").trim() || null;
  const valid_from = String(formData.get("valid_from") || "").trim() || null;
  const valid_until = String(formData.get("valid_until") || "").trim() || null;

  if (!title) redirect("/admin?error=title");

  createCard({ type, title, description, link_url, code, valid_from, valid_until });
  redirect("/admin?created=1");
}

export async function activateCardAction(formData: FormData) {
  if (!(await isAuthenticated())) redirect("/admin/login");
  const id = Number(formData.get("id"));
  activateCard(id);
  redirect("/admin?activated=1");
}

export async function deleteCardAction(formData: FormData) {
  if (!(await isAuthenticated())) redirect("/admin/login");
  const id = Number(formData.get("id"));
  deleteCard(id);
  redirect("/admin?deleted=1");
}
