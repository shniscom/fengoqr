import Link from "next/link";
import { validateResetToken } from "@/lib/auth";
import { resetPasswordAction } from "../../actions";

const ERROR_MESSAGES: Record<string, string> = {
  invalid: "Bağlantının süresi dolmuş veya zaten kullanılmış.",
  short: "Şifre en az 6 karakter olmalı.",
  mismatch: "Şifreler eşleşmiyor.",
};

export default async function ResetPasswordPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { token } = await params;
  const sp = await searchParams;
  const valid = validateResetToken(token);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-xl font-bold text-gray-900 mb-1 text-center">Yeni Şifre Belirle</h1>

        {!valid ? (
          <>
            <p className="mt-4 mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-center">
              Bu bağlantı geçersiz veya süresi dolmuş.
            </p>
            <div className="text-center">
              <Link href="/admin/forgot-password" className="text-sm text-indigo-600 hover:underline">
                Yeni bağlantı iste
              </Link>
            </div>
          </>
        ) : (
          <>
            {sp.error && (
              <p className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {ERROR_MESSAGES[sp.error] || "Bir hata oluştu."}
              </p>
            )}
            <form action={resetPasswordAction} className="flex flex-col gap-4">
              <input type="hidden" name="token" value={token} />
              <input
                type="password"
                name="password"
                placeholder="Yeni şifre"
                required
                minLength={6}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="password"
                name="confirm"
                placeholder="Yeni şifre (tekrar)"
                required
                minLength={6}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors"
              >
                Şifreyi Güncelle
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
