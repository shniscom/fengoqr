import Link from "next/link";
import { loginAction } from "../actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; reset?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-xl font-bold text-gray-900 mb-1 text-center">FengoQR Admin</h1>
        <p className="text-sm text-gray-500 mb-6 text-center">Devam etmek için şifrenizi girin</p>

        {params.reset === "1" && (
          <p className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            Şifreniz güncellendi, yeni şifrenizle giriş yapabilirsiniz.
          </p>
        )}
        {params.error === "1" && (
          <p className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            Şifre hatalı, tekrar deneyin.
          </p>
        )}

        <form action={loginAction} className="flex flex-col gap-4">
          <input
            type="password"
            name="password"
            placeholder="Şifre"
            required
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Giriş Yap
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link href="/admin/forgot-password" className="text-sm text-indigo-600 hover:underline">
            Şifremi unuttum
          </Link>
        </div>
      </div>
    </main>
  );
}
