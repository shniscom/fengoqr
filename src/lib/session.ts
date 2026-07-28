import { cookies } from "next/headers";
import { isSessionValid } from "./auth";

export const SESSION_COOKIE = "fengoqr_session";

export async function getSessionToken(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(SESSION_COOKIE)?.value;
}

export async function isAuthenticated(): Promise<boolean> {
  const token = await getSessionToken();
  return isSessionValid(token);
}
